// Animation.js
import React from 'react';

const Animation = ({ src, alt }) => {
  return (
    <div className="animation-wrapper">
      <img src={src} alt={alt} className='viktorina' />
    </div>
  );
};

export default Animation;
