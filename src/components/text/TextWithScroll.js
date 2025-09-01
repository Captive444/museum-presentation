// src/components/TextWithScroll.js
import React from 'react';
import '../../assets/styles/TextWithScroll.css'; // Импортируем стили

const TextWithScroll = ({ text }) => {
  return (
    <div className="text-scroll" dangerouslySetInnerHTML={{ __html: text }} />
  );
};

export default TextWithScroll;
