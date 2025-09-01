// src/components/ImageWithCaption.js
import React from 'react';
import '../../assets/styles/ImageWithCaption.css'; // Импортируем стили

const ImageWithCaption = ({ src, caption }) => {
  return (
    <div className="image-caption">
      <img src={src} alt={caption} className="image" />
      <p className="caption">{caption}</p>
    </div>
  );
};

export default ImageWithCaption;
