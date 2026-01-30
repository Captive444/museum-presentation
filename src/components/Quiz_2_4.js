import React from 'react';
import Header from './Header';
// import Footer from './footers/Footer1';
import Footer2 from './Footer2';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 
import '../assets/styles/Quiz.css'; // Подключаем наш новый файл стилей

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage from '../assets/img/tit/fon111.png';

const Quiz_2_4 = () => {
  const question = "А правда ли, что родители Александра были против его поступления в Царскосельский Лицей, поэтому его отвозил дядюшка Василий Львович Пушкин? ";
  const totalQuestions = 5;
  const currentQuestion = 1;

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      window.location.href = "/Quiz_2_2_3";
    } else {
      // window.location.href = "/Quiz_2_2_3";
      window.location.href = `/Quiz_3?from=${encodeURIComponent(window.location.pathname)}`;
    }
  };

  const handleNextQuestion = () => {
    window.location.href = "/Quiz_2_5";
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

  const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

  return (
    <div className="quiz-container">
      <Header title="Викторина «Вы помните, когда возник Лицей…»"/> 
      
     
      <main className="quiz-main">
        {/* Стрелка назад */}
        {/* <button 
          className="quiz-nav-arrow quiz-left-arrow"
          onClick={handlePrevQuestion}
        >
          <div className="quiz-arrow-icon quiz-left-arrow-icon" />
        </button> */}

        {/* Стрелка вперед */}
        <button 
          className="quiz-nav-arrow quiz-right-arrow"
          onClick={handleNextQuestion}
        >
          <div className="quiz-arrow-icon quiz-right-arrow-icon" />
        </button>

        {/* Контейнер с изображением */}
        <div className="quiz-image-container">
          <img 
            src={exampleImage} 
            alt="Фон вопроса"
            className="quiz-question-image"
          />
          
          {/* Текст вопроса поверх изображения */}
          <div className="quiz-question-text-container">
            <div className="quiz-question-text">
              {question}
            </div>
          </div>

          {/* Кнопки ответов поверх изображения */}
          <div className="quiz-answers-container">
            <button
              className="quiz-answer-button" 
              onClick={() => handleAnswer(true)}
            >
              Да, верно.
            </button>
           
            <button
              className="quiz-answer-button"
              onClick={() => handleAnswer(false)}
            >
              Нет, неверно
            </button>
          </div>
        </div>
      </main>
      
      <Footer2 />
    </div>
  );
};

export default Quiz_2_4;