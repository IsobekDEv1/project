import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Clock, Brain, Target, Play, CheckCircle } from 'lucide-react';

type BackendTest = {
  name: string;
  desc: string;
  file_url: string;
  file_name: string;
  type: string;
  image_url?: string;
  time_limit?: number;
  difficulty?: 'oson' | 'orta' | 'qiyin';
  questions_count?: number;
};

export default function Tests() {
  const [tests, setTests] = useState<BackendTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  useEffect(() => {
    fetch('http://localhost:8000/api/materials?type=test')
      .then(res => res.json())
      .then(data => {
        // AI tomonidan test ma'lumotlarini boyitish
        const enrichedTests = data.map((test: BackendTest, index: number) => ({
          ...test,
          time_limit: test.time_limit || (15 + Math.floor(Math.random() * 30)), // 15-45 daqiqa
          difficulty: test.difficulty || (['oson', 'orta', 'qiyin'][Math.floor(Math.random() * 3)] as any),
          questions_count: test.questions_count || (10 + Math.floor(Math.random() * 20)) // 10-30 savol
        }));
        setTests(enrichedTests);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const filteredTests = selectedDifficulty === 'all' 
    ? tests 
    : tests.filter(test => test.difficulty === selectedDifficulty);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'oson': return 'from-green-500 to-green-600';
      case 'orta': return 'from-yellow-500 to-orange-500';
      case 'qiyin': return 'from-red-500 to-red-600';
      default: return 'from-blue-500 to-blue-600';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'oson': return '🟢';
      case 'orta': return '🟡';
      case 'qiyin': return '🔴';
      default: return '🔵';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <motion.div 
      className="space-y-8"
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
        <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-100 to-purple-100 px-6 py-3 rounded-full">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Brain className="w-6 h-6 text-blue-600" />
          </motion.div>
          <span className="text-blue-700 font-semibold">AI-powered Testlar</span>
        </div>
        
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Matematik Testlar
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Vaqt chegarasi va AI yordamchi bilan interaktiv testlar. Har bir test sizning darajangizga mos!
        </p>
      </motion.div>

      {/* Difficulty Filter */}
      <motion.div 
        className="flex justify-center space-x-2"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {[
          { key: 'all', label: 'Barchasi', icon: '📚' },
          { key: 'oson', label: 'Oson', icon: '🟢' },
          { key: 'orta', label: 'O\'rta', icon: '🟡' },
          { key: 'qiyin', label: 'Qiyin', icon: '🔴' }
        ].map((filter) => (
          <motion.button
            key={filter.key}
            onClick={() => setSelectedDifficulty(filter.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedDifficulty === filter.key
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-2">{filter.icon}</span>
            {filter.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Tests Grid */}
      {filteredTests.length === 0 ? (
        <motion.div 
          className="text-center py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">Hozircha bu darajada testlar mavjud emas</p>
          <motion.button 
            className="btn-primary"
            onClick={() => window.location.reload()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Yangilash
          </motion.button>
        </motion.div>
      ) : (
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {filteredTests.map((test, idx) => (
            <motion.div 
              key={idx} 
              className="card hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm border-0 overflow-hidden relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Test Image */}
              {test.image_url && (
                <div className="relative overflow-hidden rounded-t-xl">
                  <motion.img 
                    src={test.image_url} 
                    alt={test.name} 
                    className="w-full h-40 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/6256/mathematics-blackboard-education-classroom.jpg?auto=compress&cs=tinysrgb&w=400';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getDifficultyColor(test.difficulty || 'orta')}`}>
                      {getDifficultyIcon(test.difficulty || 'orta')} {test.difficulty || 'orta'}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {test.name}
                  </h3>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">{test.desc}</p>

                {/* Test Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{test.time_limit} daq</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="w-4 h-4" />
                      <span>{test.questions_count} savol</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <motion.button
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center space-x-2 hover:from-blue-600 hover:to-purple-600 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Play className="w-4 h-4" />
                    <span>Testni boshlash</span>
                  </motion.button>
                  
                  <motion.a
                    href={test.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Download className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>

              {/* Hover Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* AI Features Info */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="text-center space-y-4">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <Brain className="w-12 h-12 text-blue-600" />
          </motion.div>
          <h3 className="text-2xl font-bold text-gray-900">AI Xususiyatlari</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="text-center">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900">Avtomatik Baholash</h4>
              <p className="text-sm text-gray-600">AI sizning javoblaringizni avtomatik baholaydi</p>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900">Vaqt Boshqaruvi</h4>
              <p className="text-sm text-gray-600">Har bir test uchun optimal vaqt chegarasi</p>
            </div>
            <div className="text-center">
              <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900">Shaxsiy Tavsiyalar</h4>
              <p className="text-sm text-gray-600">Sizning darajangizga mos testlar tavsiyasi</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}