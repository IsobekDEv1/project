import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Tests from './pages/Tests';
import Books from './pages/Books';
import Posts from './pages/Posts';
import AIHelper from './pages/AIHelper';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} />;
      case 'tests':
        return <Tests />;
      case 'books':
        return <Books />;
      case 'posts':
        return <Posts />;
      case 'ai-helper':
        return <AIHelper />;
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;