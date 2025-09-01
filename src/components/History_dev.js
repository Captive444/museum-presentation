// src/components/History.js
import React, { useState } from 'react';
import Header from './Header';
import Footer from './footers/Footer1';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 
import '../assets/styles/ImageSlider.css'; // Импортируем стили для слайдера

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit3 from '../assets/img/icons_1/elem6.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 

// Импортируем изображения (замените на ваши реальные изображения)
import image1 from '../assets/img/tit/pict3.jpg';
import image2 from '../assets/img/tit//pict4.jpg';


const History_dev = () => {
  const leftFooterLinks = [
    { href: "#", img: unit4, className: 'hand_left' },
    { href: "#", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "#", img: unit3, text: "Центральная ссылка" };

  // Массив изображений с подписями
  const slides = [
    {
      image: image1,
      caption: "Выставка «Люблю по моде одеваться…»Из истории моды в России"
    },
    {
      image: image2,
      caption: "Фортепьянный концерт «Из наслаждений жизни одной любви музыка уступает…»"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="container">
      <Header title="События музея" /> 
      <main style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px',
      }}>
        {/* Слайдер изображений */}
        <div className="slider-container">
          <div className="slider">
            {/* Стрелка назад */}
            <button className="slider-arrow slider-arrow-left" onClick={prevSlide}>
              &#10094;
            </button>
            
            {/* Изображение с подписью */}
            <div className="slide">
              <img 
                src={slides[currentSlide].image} 
                alt={`Slide ${currentSlide + 1}`} 
                className="slide-image"
              />
              <div className="slide-caption">
                {slides[currentSlide].caption}
              </div>
            </div>
            
            {/* Стрелка вперед */}
            <button className="slider-arrow slider-arrow-right" onClick={nextSlide}>
              &#10095;
            </button>
          </div>
          
          {/* Индикаторы (точки) */}
          <div className="slider-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} />
    </div>
  );
};

export default History_dev;