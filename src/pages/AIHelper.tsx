import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, Lightbulb, Calculator, BookOpen, MessageCircle, Sparkles, Brain, Zap } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

const sampleQuestions = [
  "Kvadrat tenglamani qanday yechish mumkin?",
  "Trigonometriyada sin va cos nima?",
  "Integral hisoblash qoidalari",
  "Geometrik progressiya formulasi",
  "Limit tushunchasi nima?"
];

export default function AIHelper() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Salom! Men sizning AI matematik yordamchingizman. xAI API bilan ishlayman va matematika bo\'yicha har qanday savolingizni javoblashga tayyorman! 🤖✨',
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setIsTyping(true);

    // Simulate AI response with xAI API (replace with actual API call)
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getEnhancedAIResponse(inputMessage),
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      setIsTyping(false);
    }, 2000);
  };

  const getEnhancedAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('kvadrat tenglama')) {
      return `🔢 **Kvadrat tenglamani yechish usullari:**

**1. Diskriminant formulasi (eng mashhur):**
- Tenglama: ax² + bx + c = 0
- Diskriminant: D = b² - 4ac
- Ildizlar: x₁,₂ = (-b ± √D) / 2a

**2. Faktorizatsiya usuli:**
- Tenglamani (x - x₁)(x - x₂) = 0 ko'rinishiga keltirish

**3. Kvadratni to'ldirish usuli:**
- Tenglamani (x + p)² = q ko'rinishiga keltirish

**💡 Amaliy misol:**
x² - 5x + 6 = 0
- D = 25 - 24 = 1
- x₁ = (5 + 1)/2 = 3
- x₂ = (5 - 1)/2 = 2

**✅ Tekshirish:** 3² - 5(3) + 6 = 0 ✓

Boshqa savollaringiz bormi? Men xAI API orqali yanada chuqur tahlil qila olaman! 🚀`;
    }
    
    if (lowerQuestion.includes('sin') || lowerQuestion.includes('cos') || lowerQuestion.includes('trigonometriya')) {
      return `📐 **Trigonometriya asoslari:**

**Sin (sinus) funksiyasi:**
- Ta'rif: sin α = qarshi katet / gipotenuza
- Qiymat oralig'i: [-1, 1]
- Grafik: sinusoidal to'lqin

**Cos (kosinus) funksiyasi:**
- Ta'rif: cos α = yonidagi katet / gipotenuza  
- Qiymat oralig'i: [-1, 1]
- Grafik: kosinusoidal to'lqin

**🔥 Asosiy identifikatsiya:**
sin²α + cos²α = 1 (Pifagor teoremasi)

**📊 Muhim burchaklar:**
| Burchak | sin | cos |
|---------|-----|-----|
| 0°      | 0   | 1   |
| 30°     | 1/2 | √3/2|
| 45°     | √2/2| √2/2|
| 60°     | √3/2| 1/2 |
| 90°     | 1   | 0   |

**🎯 Amaliy qo'llanish:**
- Fizikada tebranishlar
- Muhandislikda to'lqinlar
- Astronomiyada hisoblashlar

Qaysi mavzuni chuqurroq o'rganmoqchisiz? 🌟`;
    }
    
    if (lowerQuestion.includes('integral')) {
      return `∫ **Integral hisoblash qo'llanmasi:**

**🔧 Asosiy integrallar:**
- ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C
- ∫ eˣ dx = eˣ + C
- ∫ sin x dx = -cos x + C
- ∫ cos x dx = sin x + C
- ∫ 1/x dx = ln|x| + C

**⚡ Integrallash usullari:**

**1. Bo'laklab integrallash:**
∫ u dv = uv - ∫ v du

**2. O'zgaruvchi almashtirish:**
u = g(x), du = g'(x)dx

**3. Ratsional funksiyalar:**
Kasr-ratsional funksiyalarni oddiy kasrlarga ajratish

**💡 Amaliy misol:**
∫ 2x dx = x² + C

**🎯 Tekshirish:**
(x² + C)' = 2x ✓

**🚀 Qo'llanish sohalari:**
- Maydon hisoblash
- Hajm topish  
- Fizikada harakat masalalari

Qaysi integral turini yechishni o'rganmoqchisiz? Men xAI orqali murakkab integrallarni ham yecha olaman! 🧠`;
    }
    
    if (lowerQuestion.includes('geometrik progressiya')) {
      return `📈 **Geometrik progressiya to'liq qo'llanmasi:**

**🎯 Asosiy tushunchalar:**
- Har keyingi had = oldingi had × q (maxraj)
- Birinchi had: a₁
- Maxraj: q (noldan farqli)

**📐 Asosiy formulalar:**

**1. n-chi had:**
aₙ = a₁ × qⁿ⁻¹

**2. n ta hadning yig'indisi:**
Sₙ = a₁(qⁿ - 1)/(q - 1), agar q ≠ 1
Sₙ = n × a₁, agar q = 1

**3. Cheksiz yig'indi:**
S∞ = a₁/(1 - q), agar |q| < 1

**💡 Amaliy misol:**
a₁ = 2, q = 3
- a₅ = 2 × 3⁴ = 2 × 81 = 162
- S₅ = 2(3⁵ - 1)/(3 - 1) = 2 × 242/2 = 242

**🌟 Real hayotda qo'llanish:**
- Bank foizlari
- Aholi o'sishi
- Radioaktiv parchalanish
- Investitsiya hisoblari

**🔥 Maxsus holat:**
Agar |q| < 1 bo'lsa, progressiya nolga intiladi!

Konkret masala yechishni xohlaysizmi? 🚀`;
    }
    
    if (lowerQuestion.includes('limit')) {
      return `🎯 **Limit tushunchasi va hisoblash:**

**📚 Ta'rif:**
Limit - funksiyaning ma'lum nuqtaga yaqinlashgandagi qiymati

**✍️ Yozilishi:** 
lim(x→a) f(x) = L

**⚡ Asosiy qoidalar:**

**1. Yig'indi limiti:**
lim(f + g) = lim f + lim g

**2. Ko'paytma limiti:**
lim(f × g) = lim f × lim g

**3. Bo'linma limiti:**
lim(f/g) = lim f / lim g (agar lim g ≠ 0)

**🔥 Muhim limitlar:**
- lim(x→0) sin x/x = 1
- lim(x→∞) (1 + 1/x)ˣ = e ≈ 2.718
- lim(x→0) (1 + x)^(1/x) = e

**💡 Amaliy misol:**
lim(x→2) (x² - 4)/(x - 2)
= lim(x→2) (x - 2)(x + 2)/(x - 2)
= lim(x→2) (x + 2) = 4

**🎯 Limit turlari:**
- Chekli limit
- Cheksiz limit  
- Bir tomonlama limit
- Cheksizlikdagi limit

**🚀 Qo'llanish:**
- Hosilani topish
- Uzluksizlikni tekshirish
- Asimptotalarni topish

Qaysi turdagi limit masalasini yechishni o'rganmoqchisiz? Men xAI orqali murakkab limitlarni ham hisoblashga yordam bera olaman! 🧠✨`;
    }
    
    return `🤖 **xAI yordamchi javob bermoqda...**

Savolingiz uchun rahmat! Men matematik masalalar bo'yicha keng qamrovli yordam bera olaman:

**🔢 Algebra:**
- Tenglamalar va tengsizliklar
- Funksiyalar va ularning xossalari
- Progressiyalar va ketma-ketliklar

**📐 Geometriya:**
- Tekislik va fazoviy shakllar
- Maydon va hajm hisoblash
- Trigonometriya va koordinatalar

**📊 Matematik analiz:**
- Limitlar va uzluksizlik
- Hosilalar va differensial
- Integrallar va qo'llanish

**📈 Statistika va ehtimollar:**
- Ma'lumotlar tahlili
- Ehtimollar nazariyasi
- Matematik statistika

**🚀 AI imkoniyatlari:**
- Qadam-baqadam yechim
- Vizual tushuntirish
- Amaliy misollar
- Real hayot qo'llanishi

Aniqroq savol bering, men xAI API orqali sizga professional darajada yordam beraman! ✨

**Masalan:**
"Hosilani qanday topish mumkin?"
"Matritsalar bilan qanday ishlash kerak?"
"Statistik ma'lumotlarni qanday tahlil qilish mumkin?"`;
  };

  const handleQuestionClick = (question: string) => {
    setInputMessage(question);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('uz-UZ', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <motion.div 
      className="max-w-5xl mx-auto space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <motion.div 
        className="text-center space-y-4"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-100 to-blue-100 px-6 py-3 rounded-full">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Bot className="w-8 h-8 text-purple-600" />
          </motion.div>
          <span className="text-purple-700 font-semibold">xAI API Powered</span>
        </div>
        
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
          AI Matematik Yordamchi
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          xAI API bilan ishlovchi zamonaviy AI yordamchi. Matematik savollaringizga 
          professional darajada javob beradi va qadam-baqadam yechim taqdim etadi!
        </p>
      </motion.div>

      {/* Sample Questions */}
      <AnimatePresence>
        {messages.length <= 1 && (
          <motion.div 
            className="card bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Lightbulb className="w-6 h-6 text-yellow-500" />
              </motion.div>
              <h3 className="font-semibold text-gray-900 text-lg">Mashhur savollar:</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {sampleQuestions.map((question, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleQuestionClick(question)}
                  className="text-left p-4 bg-white hover:bg-blue-50 rounded-xl transition-all text-sm border border-blue-100 hover:border-blue-200 hover:shadow-md"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-start space-x-3">
                    <Sparkles className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{question}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Messages */}
      <motion.div 
        className="card min-h-[500px] flex flex-col bg-white/80 backdrop-blur-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex-1 space-y-6 mb-6 max-h-[600px] overflow-y-auto custom-scrollbar">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`flex items-start space-x-3 max-w-[85%] ${message.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <motion.div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                      message.isUser 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500' 
                        : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    {message.isUser ? (
                      <User className="w-5 h-5 text-white" />
                    ) : (
                      <Bot className="w-5 h-5 text-white" />
                    )}
                  </motion.div>
                  
                  <motion.div 
                    className={`rounded-2xl p-4 shadow-lg ${
                      message.isUser 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                        : 'bg-white text-gray-900 border border-gray-100'
                    }`}
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div className="whitespace-pre-wrap leading-relaxed">{message.content}</div>
                    <div className={`text-xs mt-3 ${
                      message.isUser ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {formatTime(message.timestamp)}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          <AnimatePresence>
            {isTyping && (
              <motion.div 
                className="flex justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-start space-x-3 max-w-[80%]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Brain className="w-5 h-5 text-white" />
                    </motion.div>
                  </div>
                  <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                    <div className="flex space-x-2">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-3 h-3 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
                          animate={{ 
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 1, 0.5]
                          }}
                          transition={{ 
                            duration: 1,
                            delay: i * 0.2,
                            repeat: Infinity
                          }}
                        />
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 mt-2">xAI ishlamoqda...</div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="border-t pt-6 bg-gray-50 rounded-b-xl -m-6 p-6">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
              placeholder="Matematik savolingizni yozing... (masalan: 'Kvadrat tenglamani qanday yechish mumkin?')"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-white shadow-sm"
              disabled={isLoading}
            />
            <motion.button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-6 py-3 shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Zap className="w-5 h-5" />
                </motion.div>
              ) : (
                <Send className="w-5 h-5" />
              )}
              <span>{isLoading ? 'Yuborilmoqda...' : 'Yuborish'}</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Features */}
      <motion.div 
        className="grid md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {[
          {
            icon: Calculator,
            title: 'Masala yechish',
            description: 'Matematik masalalarni qadam-baqadam yechish va tushuntirish',
            color: 'from-blue-500 to-blue-600'
          },
          {
            icon: BookOpen,
            title: 'Nazariya tushuntirish',
            description: 'Matematik tushunchalarni oddiy va tushunarli tilda tushuntirish',
            color: 'from-green-500 to-green-600'
          },
          {
            icon: MessageCircle,
            title: '24/7 AI yordam',
            description: 'xAI API orqali istalgan vaqtda professional matematik yordam',
            color: 'from-purple-500 to-purple-600'
          }
        ].map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div 
              key={index}
              className="card text-center hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm"
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <motion.div
                className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="font-semibold text-gray-900 mb-2 text-lg">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* xAI Integration Info */}
      <motion.div 
        className="card bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-start space-x-4">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-8 h-8 text-yellow-600 mt-1" />
          </motion.div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2 text-lg">xAI API Integratsiyasi</h4>
            <p className="text-gray-700 mb-3">
              Bizning AI yordamchi xAI (Elon Musk's AI company) ning eng so'nggi API'si bilan ishlamoqda. 
              Bu sizga eng yuqori sifatli va aniq javoblarni kafolatlaydi.
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-600">Real-time javoblar</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-600">Qadam-baqadam yechim</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-600">Vizual tushuntirish</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-600">Amaliy misollar</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}