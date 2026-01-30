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
import '../assets/styles/Quiz.css'; // Подключаем наш новый файл стилей

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage from '../assets/img/tit/Рисунок3.png';


const Quiz_3 = () => {
  // const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // const images = [
  //   { src: exampleImage1, caption: 'Картинка 1' },
  //   { src: exampleImage2, caption: 'Картинка 2' },
  // ];

  const urlParams = new URLSearchParams(window.location.search);
  const fromPage = urlParams.get('from') || '/Quiz_1';
// const handleNextQuestion = () => {
//     window.location.href = "/Quiz_1_2";
//   };

//   const handlePrevQuestion = () => {
//     window.location.href = "/Quiz_1";
//   };

  const handleNextQuestion = () => {
    window.location.href = "/Quiz_1_2";
  };

  const handlePrevQuestion = () => {
    window.location.href = fromPage;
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

  // const handlePrevImage = () => {
  //   setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length);
  // };

  // const handleNextImage = () => {
  //   setCurrentImageIndex((currentImageIndex + 1) % images.length);
  // };

  return (
    <div className="container">
      <Header title="Викторина «детства милые виденья»"/> 
      <main className="main" style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px',
        padding: '20px',
        boxSizing: 'border-box'
      }}>

 <button 
          className="quiz-nav-arrow quiz-left-arrow"
          onClick={handlePrevQuestion}
        >
          <div className="quiz-arrow-icon quiz-left-arrow-icon" />
        </button>


        <div>
         <ImageWithCaption
          src={exampleImage}
          caption={
            <div className="caption-container" style={{textAlign: 'center' }}>
              Неправильно, попробуйте снова<br></br>
«Опыт – сын ошибок трудных…»

            </div>
          }
        />
        </div>
      </main>
      {/* <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> */}
       <Footer2 />
    </div>
  );
};

export default Quiz_3;

