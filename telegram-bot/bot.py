import os
import time
from collections import defaultdict
import aiohttp
from telegram import (
    Update, ReplyKeyboardMarkup, ReplyKeyboardRemove,
    InlineKeyboardMarkup, InlineKeyboardButton
)
from telegram.ext import (
    ApplicationBuilder, CommandHandler, MessageHandler,
    ConversationHandler, CallbackQueryHandler, filters, ContextTypes
)
from openai import AsyncOpenAI
from dotenv import load_dotenv

load_dotenv()

TOKEN = os.getenv("TOKEN")
BACKEND_URL = os.getenv("BACKEND_URL")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
CHANNEL_ID = os.getenv("CHANNEL_ID", "@Math_Learn_1")
ADMIN_IDS = list(map(int, os.getenv("ADMIN_IDS", "").split(",")))
RATE_LIMIT_SECONDS = 1

if not TOKEN or not OPENAI_API_KEY or not BACKEND_URL:
    raise ValueError("TOKEN, OPENAI_API_KEY yoki BACKEND_URL .env faylida mavjud emas!")

client = AsyncOpenAI(api_key=OPENAI_API_KEY)

(ADMIN_MENU, CONTENT_TITLE, CONTENT_DESC, CONTENT_BODY) = range(4)

def admin_menu_kb():
    return ReplyKeyboardMarkup([
        ["📝 Test qo'shish", "📚 Kitob qo'shish"],
        ["📄 Maqola qo'shish", "📋 Mavjud kontent"],
        ["❌ Chiqish"]
    ], resize_keyboard=True)

def user_main_menu():
    return ReplyKeyboardMarkup([
        ["📚 Kitoblar", "📝 Testlar"],
        ["📄 Maqolalar", "ℹ️ Yordam"]
    ], resize_keyboard=True)

def content_list_kb(items, prefix):
    kb = [[InlineKeyboardButton(it.get("name", f"Item {i+1}"), callback_data=f"{prefix}:{i}")] for i, it in enumerate(items)]
    kb.append([InlineKeyboardButton("🔙 Ortga", callback_data="back")])
    return InlineKeyboardMarkup(kb)

def content_action_kb(index, prefix):
    return InlineKeyboardMarkup([
        [InlineKeyboardButton("📥 Yuklab olish", callback_data=f"download:{prefix}:{index}")],
        [InlineKeyboardButton("🔙 Ortga", callback_data="back")]
    ])

_last_request_time = defaultdict(float)
def is_rate_limited(user_id):
    now = time.time()
    if now - _last_request_time[user_id] < RATE_LIMIT_SECONDS:
        return True
    _last_request_time[user_id] = now
    return False

async def api_get(path):
    async with aiohttp.ClientSession() as session:
        async with session.get(f"{BACKEND_URL}{path}") as resp:
            if resp.status != 200:
                raise ValueError(f"API error: {resp.status} - {await resp.text()}")
            return await resp.json()

async def api_post(path, data):
    async with aiohttp.ClientSession() as session:
        async with session.post(f"{BACKEND_URL}{path}", data=data) as resp:
            if resp.status != 200:
                raise ValueError(f"API error: {resp.status} - {await resp.text()}")
            return await resp.json()

async def ai_generate(prompt):
    try:
        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=200
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return f"AI xatosi: {str(e)}"

async def send_to_channel(context, content_type, data):
    bot = context.bot
    format_map = {"test": "📝 Yangi test", "book": "📚 Yangi kitob", "article": "📄 Yangi maqola"}
    header = format_map.get(content_type, "📌 Yangi kontent")
    msg = f"{header}:\n🔹 Nomi: {data.get('name','-')}\n🔸 Tavsifi: {data.get('desc','-')}"
    try:
        await bot.send_message(chat_id=CHANNEL_ID, text=msg)
        if data.get("file_id"):
            await bot.send_document(chat_id=CHANNEL_ID, document=data["file_id"])
    except Exception as e:
        print(f"send_to_channel error: {e}")

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if update.effective_user.id in ADMIN_IDS:
        await update.message.reply_text("Admin menyusi:", reply_markup=admin_menu_kb())
        return ADMIN_MENU
    else:
        await update.message.reply_text("Salom! Men yordam beraman.", reply_markup=user_main_menu())
        return ConversationHandler.END

def start_content_wrapper(content_type: str):
    async def _start_content(update: Update, context: ContextTypes.DEFAULT_TYPE):
        if update.effective_user.id not in ADMIN_IDS:
            return ConversationHandler.END
        if is_rate_limited(update.effective_user.id):
            await update.message.reply_text(f"⏳ {RATE_LIMIT_SECONDS} sekund kuting.")
            return ADMIN_MENU
        context.user_data["content_type"] = content_type
        context.user_data["new_item"] = {}
        await update.message.reply_text(f"{content_type.capitalize()} nomini kiriting:", reply_markup=ReplyKeyboardRemove())
        return CONTENT_TITLE
    return _start_content

async def handle_title(update, context):
    context.user_data["new_item"]["name"] = update.message.text.strip()
    ai_desc = await ai_generate(f"Bu nom uchun qisqa tavsif yozing: {update.message.text.strip()}")
    await update.message.reply_text(f"Tavsifni kiriting (yoki AI generatsiya qildi):\n\n{ai_desc}")
    context.user_data["new_item"]["desc"] = ai_desc
    return CONTENT_DESC

async def handle_desc(update, context):
    txt = update.message.text.strip()
    if txt and txt != context.user_data["new_item"].get("desc"):
        context.user_data["new_item"]["desc"] = txt
    await update.message.reply_text("Fayl yuboring yoki matn kiriting:")
    return CONTENT_BODY

async def handle_body(update, context):
    ctype = context.user_data["content_type"]
    item = context.user_data["new_item"]
    item["type"] = ctype
    if update.message.document:
        doc = update.message.document
        item["file_id"] = doc.file_id
        item["file_name"] = doc.file_name
    else:
        item["file_id"] = None
        item["file_name"] = None

    form_data = {
        "name": item.get("name"),
        "desc": item.get("desc"),
        "type": item.get("type"),
        "file_name": item.get("file_name"),
        "file_id": item.get("file_id"),
    }

    async with aiohttp.ClientSession() as session:
        data = aiohttp.FormData()
        for k, v in form_data.items():
            if v is not None:
                data.add_field(k, v)
        async with session.post(f"{BACKEND_URL}/api/materials", data=data) as resp:
            if resp.status != 200:
                await update.message.reply_text("Materialni saqlashda xatolik yuz berdi.")
                return ADMIN_MENU

    await send_to_channel(context, ctype, item)
    await update.message.reply_text(f"✅ {ctype.capitalize()} saqlandi!", reply_markup=admin_menu_kb())
    return ADMIN_MENU

async def show_content(update, context):
    stats = await api_get("/api/materials/stats")
    msg = f"📊 Testlar: {stats.get('tests', 0)}\n📚 Kitoblar: {stats.get('books', 0)}\n📄 Maqolalar: {stats.get('articles', 0)}"
    await update.message.reply_text(msg, reply_markup=admin_menu_kb())
    return ADMIN_MENU

async def view_books(update, context):
    books = await api_get("/api/materials?type=book")
    if not books:
        await update.message.reply_text("Kitoblar mavjud emas.")
        return
    await update.message.reply_text("Kitoblar ro'yxati:", reply_markup=content_list_kb(books, "book"))

async def view_tests(update, context):
    tests = await api_get("/api/materials?type=test")
    if not tests:
        await update.message.reply_text("Testlar mavjud emas.")
        return
    await update.message.reply_text("Testlar ro'yxati:", reply_markup=content_list_kb(tests, "test"))

async def view_articles(update, context):
    articles = await api_get("/api/materials?type=article")
    if not articles:
        await update.message.reply_text("Maqolalar mavjud emas.")
        return
    await update.message.reply_text("Maqolalar ro'yxati:", reply_markup=content_list_kb(articles, "article"))

async def help_ai(update, context):
    user_q = update.message.text
    answer = await ai_generate(f"Foydalanuvchi so'radi: {user_q}")
    await update.message.reply_text(answer)

async def callback_query_handler(update, context):
    query = update.callback_query
    await query.answer()
    data = query.data or ""
    if data == "back":
        await query.message.reply_text("🔙 Asosiy menyu", reply_markup=user_main_menu())
        return
    parts = data.split(":")
    if len(parts) == 2:
        prefix, idx = parts[0], int(parts[1])
        items = await api_get(f"/api/materials?type={prefix}")
        if idx >= len(items):
            await query.message.reply_text("Noto'g'ri tanlov")
            return
        item = items[idx]
        desc = item.get("desc", "Tavsif yo'q")
        text = f"📌 {item.get('name')}\n\n{desc}"
        await query.message.reply_text(text, reply_markup=content_action_kb(idx, prefix))
    elif len(parts) == 3 and parts[0] == "download":
        _, prefix, idx = parts
        idx = int(idx)
        items = await api_get(f"/api/materials?type={prefix}")
        item = items[idx]
        if item.get("file_id"):
            await context.bot.send_document(chat_id=query.message.chat_id, document=item["file_id"])
        elif item.get("file_url"):
            await query.message.reply_text(f"Fayl manzili: {item['file_url']}")
        else:
            await query.message.reply_text("Fayl mavjud emas.")
    else:
        await query.message.reply_text("Noma'lum buyruq.")

def main():
    application = ApplicationBuilder().token(TOKEN).build()

    conv_handler = ConversationHandler(
        entry_points=[CommandHandler("start", start)],
        states={
            ADMIN_MENU: [
                MessageHandler(filters.Regex("📝 Test qo'shish"), start_content_wrapper("test")),
                MessageHandler(filters.Regex("📚 Kitob qo'shish"), start_content_wrapper("book")),
                MessageHandler(filters.Regex("📄 Maqola qo'shish"), start_content_wrapper("article")),
                MessageHandler(filters.Regex("📋 Mavjud kontent"), show_content),
                MessageHandler(filters.Regex("❌ Chiqish"), lambda u, c: (u.message.reply_text("Chiqildi."), ConversationHandler.END)[1]),
            ],
            CONTENT_TITLE: [MessageHandler(filters.TEXT & ~filters.COMMAND, handle_title)],
            CONTENT_DESC: [MessageHandler(filters.TEXT & ~filters.COMMAND, handle_desc)],
            CONTENT_BODY: [MessageHandler(filters.ALL & ~filters.COMMAND, handle_body)],
        },
        fallbacks=[CommandHandler("start", start)],
    )

    application.add_handler(conv_handler)
    application.add_handler(MessageHandler(filters.Regex("📚 Kitoblar"), view_books))
    application.add_handler(MessageHandler(filters.Regex("📝 Testlar"), view_tests))
    application.add_handler(MessageHandler(filters.Regex("📄 Maqolalar"), view_articles))
    application.add_handler(MessageHandler(filters.Regex("ℹ️ Yordam"), help_ai))
    application.add_handler(CallbackQueryHandler(callback_query_handler))

    print("Bot ishga tushdi...")
    application.run_polling()

if __name__ == "__main__":
    main()
