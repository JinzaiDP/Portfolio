import React from 'react';
import worksData from '../data/works.json';
import WorkCard from '../components/WorkCard';

const Works = () => {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="w-full max-w-5xl mx-auto px-6">
        
        {/* タイトルエリア */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Selected Works</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            これまでに開発したアプリケーションやプロジェクトの一部をご紹介します。
          </p>
        </div>

        {/* グリッドレイアウト */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {worksData.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default Works;