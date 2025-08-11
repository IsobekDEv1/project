import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, BookOpen, FileText, Bot, TrendingUp, Users, Award, Zap, Target, Star } from 'lucide-react';

interface HomeProps {
  onPageChange: (page: string) => void;
}

export default function Home({ onPageChange }: HomeProps) {
  const features = [
    {
      icon: Calculator,
      title: 'Interaktiv Testlar',
      description: 'AI yordamida yaratilgan testlar va vaqt chegarasi bilan',
      action: () => onPageChange('tests'),
      color: 'from-blue-500 to-blue-600',
      delay: 0.1
    },
    {
      icon: BookOpen,
      title: 'Matematik Kitoblar',
      description: 'AI tavsiyasi bilan eng yaxshi kitoblarni toping',
      action: () => onPageChange('books'),
      color: 'from-green-500 to-green-600',
      delay: 0.2
    },
    {
      icon: FileText,
      title: 'Kunlik Maqolalar',
      description: 'Har kuni yangi matematik mavzular va masalalar',
      action: () => onPageChange('posts'),
      color: 'from-purple-500 to-purple-600',
      delay: 0.3
    },
    {
      icon: Bot,
      title: 'AI Yordamchi',
      description: 'xAI API bilan matematik savollaringizga javob',
      action: () => onPageChange('ai-helper'),
      color: 'from-orange-500 to-orange-600',
      delay: 0.4
    }
  ];

  const stats = [
    { icon: Users, label: 'Foydalanuvchilar', value: '2,500+', color: 'text-blue-600' },
    { icon: Calculator, label: 'Testlar', value: '300+', color: 'text-green-600' },
    { icon: BookOpen, label: 'Kitoblar', value: '150+', color: 'text-purple-600' },
    { icon: Award, label: 'Muvaffaqiyat', value: '98%', color: 'text-orange-600' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <motion.div 
      className="space-y-16"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Section */}
      <motion.div className="text-center space-y-8" variants={itemVariants}>
        <motion.div 
          className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-100 to-green-100 px-6 py-3 rounded-full shadow-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </motion.div>
          <span className="text-blue-700 font-semibold">Flutter.com'dan ilhomlangan dizayn!</span>
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight"
          variants={itemVariants}
        >
          Matematik bilimingizni
          <motion.span 
            className="block bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent"
            animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            oshiring
          </motion.span>
        </motion.h1>
        
        <motion.p 
          className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          AI yordamchi, interaktiv testlar va zamonaviy dizayn bilan matematikani 
          yanada qiziqarli va oson o'rganing. Framer Motion animatsiyalari bilan!
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <motion.button 
            onClick={() => onPageChange('tests')}
            className="btn-primary text-lg px-8 py-4 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 shadow-xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Calculator className="w-5 h-5 mr-2" />
            Testlarni boshlash
          </motion.button>
          <motion.button 
            onClick={() => onPageChange('books')}
            className="btn-secondary text-lg px-8 py-4 bg-white hover:bg-gray-50 shadow-xl border-2 border-gray-200"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Kitoblarni ko'rish
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Animated Math Formulas */}
      <motion.div 
        className="flex justify-center space-x-8 text-4xl font-bold text-blue-200"
        variants={itemVariants}
      >
        {['∫', '∑', '√', 'π', '∞'].map((symbol, index) => (
          <motion.div
            key={symbol}
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 360, 0]
            }}
            transition={{ 
              duration: 2,
              delay: index * 0.2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            {symbol}
          </motion.div>
        ))}
      </motion.div>

      {/* Stats */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={index} 
              className="card text-center hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              >
                <Icon className={`w-10 h-10 ${stat.color} mx-auto mb-3`} />
              </motion.div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Features */}
      <motion.div 
        className="grid md:grid-cols-2 gap-8"
        variants={containerVariants}
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div 
              key={index} 
              className="card hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white/80 backdrop-blur-sm border-0 overflow-hidden relative"
              onClick={feature.action}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start space-x-4 relative z-10">
                <motion.div 
                  className={`bg-gradient-to-r ${feature.color} p-4 rounded-xl shadow-lg`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                  <motion.div 
                    className="mt-4 inline-flex items-center text-blue-600 font-medium"
                    whileHover={{ x: 5 }}
                  >
                    Ko'rish <span className="ml-2">→</span>
                  </motion.div>
                </div>
              </div>
              
              {/* Background gradient */}
              <motion.div 
                className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0`}
                whileHover={{ opacity: 0.05 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 rounded-3xl p-12 text-center text-white relative overflow-hidden"
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
      >
        <motion.div
          className="absolute inset-0 bg-white/10"
          animate={{ 
            background: [
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        
        <div className="relative z-10">
          <motion.h2 
            className="text-4xl font-bold mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Bugun o'rganishni boshlang!
          </motion.h2>
          <p className="text-blue-100 mb-8 max-w-3xl mx-auto text-lg">
            Minglab o'quvchi bizning AI-powered platformamiz orqali matematik bilimlarini oshirmoqda. 
            Framer Motion animatsiyalari va zamonaviy dizayn bilan!
          </p>
          <motion.button 
            onClick={() => onPageChange('tests')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 rounded-xl font-semibold transition-all shadow-xl text-lg"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-5 h-5 mr-2 inline" />
            Hoziroq boshlash
          </motion.button>
        </div>
      </motion.div>

      {/* Technology Stack */}
      <motion.div 
        className="text-center space-y-8"
        variants={itemVariants}
      >
        <h3 className="text-2xl font-bold text-gray-900">Zamonaviy Texnologiyalar</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {['React', 'Tailwind CSS', 'Framer Motion', 'xAI API', 'Node.js', 'MongoDB'].map((tech, index) => (
            <motion.span
              key={tech}
              className="px-4 py-2 bg-gradient-to-r from-blue-100 to-green-100 rounded-full text-sm font-medium text-gray-700"
              whileHover={{ scale: 1.1, y: -2 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}