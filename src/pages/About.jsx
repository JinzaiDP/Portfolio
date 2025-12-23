import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="w-full max-w-5xl mx-auto px-6">

        {/* タイトル */}
        <div className="mb-12 border-l-4 border-blue-600 pl-6">
          <h2 className="text-3xl font-bold text-gray-900">About Me</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* 左側：プロフィール & 略歴 */}
          <div className="space-y-8">
            {/* 自己紹介：3文で簡潔に */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Kaito Jinzai</h3>
              <p className="text-gray-600 leading-relaxed">
                初めまして、陣在櫂斗（じんざい かいと）と申します。
              </p>
            </div>

            {/* 略歴：1行でサクサク読めるように */}
            <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-800 mb-3 text-sm border-b pb-2">Background</h4>
              <ol className="space-y-3 text-sm text-gray-600 list-decimal list-inside">
                <li>
                  <span className="font-bold text-gray-700">サッカー</span>
                  <span className="ml-2 text-xs text-gray-400">- 継続力とチームワーク</span>
                </li>
                <li>
                  <span className="font-bold text-gray-700">家計簿アプリ開発</span>
                  <span className="ml-2 text-xs text-gray-400">- PHPによるバックエンド開発</span>
                </li>
                <li>
                  <span className="font-bold text-gray-700">Webエンジニア</span>
                  <span className="ml-2 text-xs text-gray-400">- フロント/バックエンド開発</span>
                </li>
              </ol>
            </div>
          </div>

          {/* 右側：スキルセット（コンパクトに集約） */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Technical Skills</h3>

            <div className="space-y-4">
              {/* カテゴリごとの高さを抑える */}
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase block mb-1">Frontend</span>
                <div className="text-sm text-gray-600">
                  React / html5 / CSS3 / JavaScript
                </div>
              </div>

              <hr className="border-gray-100" />

              <div>
                <span className="text-xs font-bold text-green-600 uppercase block mb-1">Backend</span>
                <div className="text-sm text-gray-600">
                   SQL / PHP
                </div>
              </div>

              <hr className="border-gray-100" />

              <div>
                <span className="text-xs font-bold text-gray-500 uppercase block mb-1">Tools</span>
                <div className="text-sm text-gray-600">
                  Git / GitHub /  VS Code
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;