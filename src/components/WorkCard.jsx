import React from 'react';

const WorkCard = ({ work }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100">
      
      {/* ★ CSSクラスを適用：枠 */}
      <div className="card-image-container">
        {work.image ? (
          <img 
            src={work.image} 
            alt={work.title} 
            className="card-image" /* ★ CSSクラスを適用：画像 */
          />
        ) : (
          /* 画像がない場合の表示 */
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>
      
      <div className="p-6">
        <p className="text-xs font-bold text-blue-600 mb-2 uppercase">{work.category}</p>
        <h3 className="font-bold text-lg mb-2 text-gray-800">{work.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{work.description}</p>
        
        <div className="flex flex-wrap gap-2">
          {work.tech?.map((t, index) => (
            <span key={index} className="text-xs bg-gray-50 text-gray-500 px-2 py-1 rounded border border-gray-200">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkCard;