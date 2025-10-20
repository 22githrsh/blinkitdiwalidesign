import React from 'react';

const ProductCard = ({ title, icon, cardBg, text }) => (
  <div
    className={`p-3 sm:p-4 rounded-xl shadow-2xl transition-all duration-700 transform hover:scale-[1.03] cursor-pointer border border-white/10 ${cardBg} backdrop-blur-sm`}
  >
    <div className="text-2xl sm:text-3xl mb-1 flex justify-center">{icon}</div>
    <div className={`text-[10px] sm:text-xs font-semibold text-center ${text}`}>{title}</div>
  </div>
);

export default ProductCard;
