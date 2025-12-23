import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gray-50 relative overflow-hidden">
      
      {/* 背景装飾 */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      {/* メインコンテンツ */}
      <div className="relative z-10 max-w-3xl animate-fade-in-up">
        
        {/* 肩書き */}
        <p className="text-blue-600 font-bold tracking-[0.2em] text-sm mb-6 uppercase">
          Kaito Jinzai Portfolio
        </p>
        
        {/* Main Copy: 「アイデアを現実に」という短いフレーズ */}
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-gray-900 tracking-tight">
          Ideas into Reality.
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">
            
          </span>
        </h1>
        
        {/* Sub Copy: 「何を作るか」を1文で */}
        <p className="text-gray-500 text-lg mb-10 leading-relaxed mx-auto max-w-lg font-medium">
          簡単かつシンプルなポートフォリオサイト
        </p>
        
        {/* ボタン */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/works" 
            className="px-10 py-4 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-700 transition shadow-lg transform hover:-translate-y-1"
          >
            View Works
          </Link>
          <Link 
            to="/about" 
            className="px-10 py-4 bg-white text-gray-900 font-bold rounded-full border border-gray-200 hover:bg-gray-50 transition transform hover:-translate-y-1"
          >
            About Me
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Home;