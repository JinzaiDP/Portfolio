import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  // 現在のページかどうかを判定してクラスを出し分ける関数
  const getLinkClass = (path) => {
    // 完全一致で判定（TOPページ '/' の判定ズレ防止のため）
    const isActive = location.pathname === path;
    
    // ベースのクラス + 条件付きクラス
    return `text-sm font-bold tracking-widest transition-colors duration-300 ${
      isActive ? 'text-blue-600' : 'text-gray-500 hover:text-black'
    }`;
  };

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 h-16 flex items-center">
      {/* ★重要: 他のページと同じ max-w-5xl mx-auto を指定することで
        コンテンツとロゴ・メニューの左端・右端がピタリと揃います
      */}
      <div className="w-full max-w-5xl mx-auto px-6 flex justify-between items-center">
        
        {/* ロゴエリア */}
        <h1 className="text-xl font-black tracking-tighter text-gray-900">
          <Link to="/">PORTFOLIO</Link>
        </h1>

        {/* ナビゲーション */}
        <nav>
          <ul className="flex space-x-8">
            <li>
              <Link to="/" className={getLinkClass('/')}>TOP</Link>
            </li>
            <li>
              <Link to="/about" className={getLinkClass('/about')}>ABOUT</Link>
            </li>
            <li>
              <Link to="/works" className={getLinkClass('/works')}>WORKS</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;