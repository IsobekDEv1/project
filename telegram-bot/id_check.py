import logging
from telegram import Update
from telegram.ext import ApplicationBuilder, ContextTypes, CommandHandler

# Bot tokenni bu yerga joylang
TOKEN = "8224536024:AAGVn7K2KYtTvSVkcyCg7t7W7R3P5271bes"

logging.basicConfig(level=logging.INFO)

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat = update.effective_chat
    await update.message.reply_text(f"👤 Chat turi: {chat.type}\n🆔 Chat ID: {chat.id}")

if __name__ == '__main__':
    app = ApplicationBuilder().token(TOKEN).build()

    app.add_handler(CommandHandler("start", start))

    print("✅ Bot ishga tushdi. /start buyrug'ini yuboring.")
    app.run_polling()
