import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// ページコンポーネントのインポート（波括弧なし！）
import Header from './components/Header'; // ヘッダーがある場合
import Home from './pages/Home';
import About from './pages/About';
import Works from './pages/Works';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* HeaderはRoutesの外に置くと全ページ共通で表示されます */}
        <Header /> 

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/works" element={<Works />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;