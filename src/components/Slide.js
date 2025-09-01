import React from 'react';
import '../assets/styles/Slide.css'; // Было import './Slide.css';

const Slide = ({ children }) => {
    return (
        <div className="slide-grid">
            {children}
        </div>
    );
};

export default Slide;