import React, { useState } from 'react';
import Header from './Header';
// import Footer from './footers/Footer1';
import Footer2 from './Footer2';
import ImageWithCaption from './text/ImageWithCaption';
import TextWithScroll from './text/TextWithScroll';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage1 from '../assets/img/tit/viktorina8.jpg';
import exampleImage2 from '../assets/img/tit/Рисунок2.jpg';

const Quiz_2 = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    { src: exampleImage1, caption: 'Франсуа Мари Вольтер' },
    { src: exampleImage2, caption: 'Картинка 2' },
  ];

  // 
  const handleNextQuestion = () => {
    window.location.href = "/Quiz_1_9";
  };

  const handlePrevQuestion = () => {
    window.location.href = "/";
  };

  const leftFooterLinks = [
    { 
      href: "#", 
      img: unit4, 
      className: 'hand_left',
      onClick: handlePrevQuestion
    },
    { 
      href: "/Quiz_1_2", 
      img: unit5, 
      className: 'hand_rigth text1',
      onClick: handleNextQuestion
    },
  ];


  // 111

  const handlePrevImage = () => {
    setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((currentImageIndex + 1) % images.length);
  };

  return (
    <div className="container">
      <Header title="Викторина «Детства милые виденья»"/> 
      <main className="main" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr minmax(0, 100px)',
        gap: '20px',
        padding: '20px',
        boxSizing: 'border-box'
      }}>
        <div>
          <TextWithScroll text="<span><h3>Да, верно</h3>По воспоминаниям старшей сестры, юный поэт сочинял не только пьесы, но и басни, а лет с десяти, «начитавшись порядочно», особенно «Генриады» Вольтера, написал герои-комическую поэму о храбром рыцаре Толи в шести песнях – «Толиада». Главным героем поэмы был карлик-слуга царя Дагоберта. В поэме рассказывалось о войне между карлами и карлицами. Тетрадь с произведением была найдена у поэта гувернерами, которые, прочитав первые стихи, расхохотались. Тогда Александр расплакался и бросил в печь свое творение.

</span>"/>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '80px'}}>
          <ImageWithCaption
            src={images[currentImageIndex].src}
           caption={images[currentImageIndex].caption}
          />

     
      
        </div>
        
              <button 
          className="quiz-nav-arrow quiz-right-arrow"
          onClick={handleNextQuestion}
        >
          <div className="quiz-arrow-icon quiz-right-arrow-icon" />
        </button>
      </main>
      {/* <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> */}
      <Footer2 />
    </div>
  );
};

export default Quiz_2;

