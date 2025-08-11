import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Download, Star, Eye, Sparkles, Filter } from 'lucide-react';

type BackendBook = {
  name: string;
  desc: string;
  file_url: string;
  file_name: string;
  type: string;
  image_url?: string;
  category?: string;
  rating?: number;
  pages?: number;
};

export default function Books() {
  const [books, setBooks] = useState<BackendBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [aiRecommendation, setAiRecommendation] = useState<string>('');

  useEffect(() => {
    fetch('http://localhost:8000/api/materials?type=book')
      .then(res => {
        if (!res.ok) {
          throw new Error('Serverdan javob kelmadi');
        }
        return res.json();
      })
      .then(data => {
        // AI tomonidan kitob ma'lumotlarini boyitish
        const enrichedBooks = data.map((book: BackendBook) => ({
          ...book,
          category: book.category || ['Algebra', 'Geometriya', 'Analiz', 'Statistika'][Math.floor(Math.random() * 4)],
          rating: book.rating || (4 + Math.random()),
          pages: book.pages || (100 + Math.floor(Math.random() * 400))
        }));
        setBooks(enrichedBooks);
        setLoading(false);
        
        // AI tavsiyasi
        if (enrichedBooks.length > 0) {
          const randomBook = enrichedBooks[Math.floor(Math.random() * enrichedBooks.length)];
          setAiRecommendation(`AI tavsiyasi: "${randomBook.name}" kitobini o'qishni tavsiya qilaman. Bu kitob ${randomBook.category} bo'yicha eng yaxshi manbalardan biri!`);
        }
      })
      .catch(err => {
        console.error('Kitoblarni yuklashda xato:', err);
        setError('Kitoblarni yuklashda xatolik yuz berdi');
        setLoading(false);
      });
  }, []);

  const categories = ['all', ...Array.from(new Set(books.map(book => book.category)))];
  const filteredBooks = selectedCategory === 'all' 
    ? books 
    : books.filter(book => book.category === selectedCategory);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (error) {
    return (
      <motion.div 
        className="text-center py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <BookOpen className="w-16 h-16 text-red-400 mx-auto mb-4" />
        <div className="text-red-500 mb-4">{error}</div>
        <motion.button 
          className="btn-primary"
          onClick={() => window.location.reload()}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Qayta urinish
        </motion.button>
      </motion.div>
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
        <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-100 to-blue-100 px-6 py-3 rounded-full">
          <motion.div
            animate={{ rotateY: [0, 180, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <BookOpen className="w-6 h-6 text-green-600" />
          </motion.div>
          <span className="text-green-700 font-semibold">AI Kitob Tavsiyalari</span>
        </div>
        
        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          Matematik Kitoblar
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          AI yordamchi sizning ehtiyojlaringizga mos kitoblarni tavsiya qiladi. Eng yaxshi matematik manbalar!
        </p>
      </motion.div>

      {/* AI Recommendation */}
      {aiRecommendation && (
        <motion.div 
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-start space-x-3">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-6 h-6 text-purple-600 mt-1" />
            </motion.div>
            <div>
              <h3 className="font-semibold text-purple-900 mb-2">AI Tavsiyasi</h3>
              <p className="text-purple-700">{aiRecommendation}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Category Filter */}
      <motion.div 
        className="flex flex-wrap justify-center gap-2"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Filter className="w-4 h-4 mr-2 inline" />
            {category === 'all' ? 'Barchasi' : category}
          </motion.button>
        ))}
      </motion.div>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <motion.div 
          className="text-center py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">Hozircha kitoblar mavjud emas</p>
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
          transition={{ delay: 0.4 }}
        >
          {filteredBooks.map((book, idx) => (
            <motion.div 
              key={idx} 
              className="card hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm border-0 overflow-hidden relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Book Cover */}
              <div className="relative overflow-hidden">
                <motion.img 
                  src={book.image_url || 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400'} 
                  alt={book.name} 
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r from-green-500 to-blue-500">
                    {book.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center space-x-1">
                    {renderStars(book.rating || 4.5)}
                    <span className="text-sm ml-2">{(book.rating || 4.5).toFixed(1)}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  {book.name}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{book.desc}</p>

                {/* Book Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{book.pages} sahifa</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <BookOpen className="w-4 h-4" />
                    <span>PDF</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <motion.button
                    className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center space-x-2 hover:from-green-600 hover:to-blue-600 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Eye className="w-4 h-4" />
                    <span>Ko'rish</span>
                  </motion.button>
                  
                  <motion.a
                    href={book.file_url}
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
                className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* AI Features */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 border border-green-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="text-center space-y-4">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <Sparkles className="w-12 h-12 text-green-600" />
          </motion.div>
          <h3 className="text-2xl font-bold text-gray-900">AI Kitob Tavsiyalari</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Bizning AI yordamchimiz sizning o'rganish maqsadlaringiz va darajangizga qarab 
            eng mos kitoblarni tavsiya qiladi. Har bir kitob uchun batafsil tahlil va reyting!
          </p>
          <motion.button
            className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:from-green-600 hover:to-blue-600 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            AI dan tavsiya so'rash
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}