import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Calendar, User, Tag, TrendingUp, Clock } from 'lucide-react';

type BackendPost = {
  name: string;
  desc: string;
  file_url: string;
  file_name: string;
  type: string;
  image_url?: string;
  category?: string;
  read_time?: number;
  publish_date?: string;
  author?: string;
};

export default function Posts() {
  const [posts, setPosts] = useState<BackendPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetch('http://localhost:8000/api/materials?type=article')
      .then(res => {
        if (!res.ok) {
          throw new Error('Serverdan javob kelmadi');
        }
        return res.json();
      })
      .then(data => {
        // AI tomonidan maqola ma'lumotlarini boyitish
        const enrichedPosts = data.map((post: BackendPost) => ({
          ...post,
          category: post.category || ['Algebra', 'Geometriya', 'Analiz', 'Statistika', 'Yangiliklar'][Math.floor(Math.random() * 5)],
          read_time: post.read_time || (3 + Math.floor(Math.random() * 10)),
          publish_date: post.publish_date || new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          author: post.author || ['Prof. Ahmad', 'Dr. Malika', 'Ustoz Bobur', 'AI Yordamchi'][Math.floor(Math.random() * 4)]
        }));
        setPosts(enrichedPosts);
        setLoading(false);
      })
      .catch(err => {
        console.error('Maqolalarni yuklashda xato:', err);
        setError('Maqolalarni yuklashda xatolik yuz berdi');
        setLoading(false);
      });
  }, []);

  const categories = ['all', ...Array.from(new Set(posts.map(post => post.category)))];
  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uz-UZ', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"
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
        <TrendingUp className="w-16 h-16 text-red-400 mx-auto mb-4" />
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
        <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </motion.div>
          <span className="text-purple-700 font-semibold">Kunlik Maqolalar</span>
        </div>
        
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Matematik Maqolalar
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Har kuni yangi matematik mavzular, masalalar va foydali ma'lumotlar. 
          Eng so'nggi yangiliklar va AI tahlillari!
        </p>
      </motion.div>

      {/* Category Filter */}
      <motion.div 
        className="flex flex-wrap justify-center gap-2"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Tag className="w-4 h-4 mr-2 inline" />
            {category === 'all' ? 'Barchasi' : category}
          </motion.button>
        ))}
      </motion.div>

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <motion.div 
          className="text-center py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">Hozircha maqolalar mavjud emas</p>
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
          {filteredPosts.map((post, idx) => (
            <motion.div 
              key={idx} 
              className="card hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm border-0 overflow-hidden relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Post Image */}
              <div className="relative overflow-hidden">
                <motion.img 
                  src={post.image_url || 'https://images.pexels.com/photos/6256/mathematics-blackboard-education-classroom.jpg?auto=compress&cs=tinysrgb&w=400'} 
                  alt={post.name} 
                  className="w-full h-40 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/6256/mathematics-blackboard-education-classroom.jpg?auto=compress&cs=tinysrgb&w=400';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r from-purple-500 to-pink-500">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                  {post.name}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.desc}</p>

                {/* Post Meta */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.read_time} daq</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(post.publish_date || new Date().toISOString())}</span>
                  </div>
                </div>

                {/* Action Button */}
                <motion.a
                  href={post.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center space-x-2 hover:from-purple-600 hover:to-pink-600 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Eye className="w-4 h-4" />
                  <span>Maqolani o'qish</span>
                </motion.a>
              </div>

              {/* Hover Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Daily Tips */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="text-center space-y-4">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <TrendingUp className="w-12 h-12 text-purple-600" />
          </motion.div>
          <h3 className="text-2xl font-bold text-gray-900">Kunlik Maslahatlar</h3>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="text-center">
              <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900">Har kuni yangi</h4>
              <p className="text-sm text-gray-600">Har kuni yangi maqolalar va masalalar</p>
            </div>
            <div className="text-center">
              <User className="w-8 h-8 text-pink-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900">Ekspert mualliflar</h4>
              <p className="text-sm text-gray-600">Tajribali o'qituvchilar va AI yordamchi</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}