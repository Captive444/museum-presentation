import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer2 from './Footer2';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 
import '../assets/styles/Quiz.css';

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage from '../assets/img/tit/fon111.png';

// Массив всех вопросов викторины
const quizData = [
  // Первая ветка вопросов
  {
    id: 1,
    question: "А правда ли, что Александр Пушкин родился в Москве?",
    correctAnswer: true,
    routes: {
      correct: "/Quiz_2_1_1",  // При правильном ответе
      incorrect: "/Quiz_3",     // При неправильном ответе
      // next будет вычисляться автоматически
    }
  },
  {
    id: 2,
    question: "А правда ли, что Василий Львович Пушкин был крестным Александра?",
    correctAnswer: true,
    routes: {
      correct: "/Quiz_2_1_1",
      incorrect: "/Quiz_3",
      // next будет вычисляться автоматически
    }
  },
  {
    id: 3,
    question: "Третий вопрос викторины?",
    correctAnswer: false,
    routes: {
      correct: "/Quiz_4",
      incorrect: "/Quiz_3_2",
      // next будет вычисляться автоматически
    }
  },
  // Добавьте остальные вопросы по аналогии...
];

const Quiz_111 = () => {
  // Получаем текущий путь для определения вопроса
  const currentPath = window.location.pathname;
  
  // Находим текущий вопрос по маршруту
  const getCurrentQuestion = () => {
    // Сопоставляем пути с вопросами
    const routeToIdMap = {
      '/Quiz_1': 1,
      '/Quiz_1_2': 2,
      '/Quiz_1_3': 3,
      '/Quiz_1_4': 4,
      '/Quiz_1_5': 5,
      '/Quiz_1_6': 6,
      '/Quiz_1_7': 7,
      '/Quiz_1_8': 8,
      '/Quiz_1_9': 9,
      '/Quiz_1_10': 10,
      '/Quiz_2': 2,
      '/Quiz_2_1': 4,
      '/Quiz_2_1_1': 7,
      '/Quiz_3': 3,
      '/Quiz_3_2': 6,
      '/Quiz_4': 4,
      // Добавьте все остальные маршруты...
    };
    
    const questionId = routeToIdMap[currentPath] || 1;
    return quizData.find(q => q.id === questionId) || quizData[0];
  };

  const currentQuestion = getCurrentQuestion();
  const currentQuestionIndex = quizData.findIndex(q => q.id === currentQuestion.id);
  const totalQuestions = quizData.length;

  // Автоматически вычисляем следующий вопрос в массиве
  const getNextQuestionRoute = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      const nextQuestion = quizData[currentQuestionIndex + 1];
      // Находим маршрут для следующего вопроса
      const idToRouteMap = {
        1: '/Quiz_1',
        2: '/Quiz_1_2',
        3: '/Quiz_1_3', 
        4: '/Quiz_1_4',
        5: '/Quiz_1_5',
        6: '/Quiz_1_6',
        7: '/Quiz_1_7',
        8: '/Quiz_1_8',
        9: '/Quiz_1_9',
        10: '/Quiz_1_10',
        // Добавьте соответствие для всех ID
      };
      return idToRouteMap[nextQuestion.id] || '/';
    }
    return '/'; // Если это последний вопрос - на главную
  };

  const handleAnswer = (isCorrect) => {
    // Используем существующие маршруты из quizData
    const route = isCorrect ? currentQuestion.routes.correct : currentQuestion.routes.incorrect;
    window.location.href = route;
  };

  const handleNextQuestion = () => {
    const nextRoute = getNextQuestionRoute();
    window.location.href = nextRoute;
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      const prevQuestion = quizData[currentQuestionIndex - 1];
      // Находим маршрут для предыдущего вопроса
      const idToRouteMap = {
        1: '/Quiz_1',
        2: '/Quiz_1_2', 
        3: '/Quiz_1_3',
        4: '/Quiz_1_4',
        5: '/Quiz_1_5',
        6: '/Quiz_1_6',
        7: '/Quiz_1_7',
        8: '/Quiz_1_8',
        9: '/Quiz_1_9',
        10: '/Quiz_1_10',
        // Добавьте все маршруты...
      };
      window.location.href = idToRouteMap[prevQuestion.id] || '/';
    } else {
      window.location.href = "/";
    }
  };

  const handleHome = () => {
    window.location.href = "/";
  };

  const handleGames = () => {
    window.location.href = "/Games";
  };

  // Подготовка данных для футера
  const leftFooterLinks = [
    { 
      href: "#", 
      img: unit4, 
      className: 'hand_left',
      onClick: handlePrevQuestion
    },
    { 
      href: getNextQuestionRoute(), 
      img: unit5, 
      className: 'hand_rigth text1',
      onClick: handleNextQuestion
    },
  ];

  const rightFooterLink = { 
    href: "/", 
    img: unit2, 
    className: 'house text1',
    onClick: handleHome
  };

  const centerFooterLink = { 
    href: "/Games", 
    img: unit1, 
    text: "Центральная ссылка",
    onClick: handleGames
  };

  return (
    <div className="quiz-container">
      <Header title="Викторина «Детства милые виденья»"/> 
      
      <main className="quiz-main">
        {/* Индикатор прогресса */}
        <div className="quiz-progress">
          Вопрос {currentQuestionIndex + 1} из {totalQuestions}
        </div>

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
              {currentQuestion.question}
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
      
      <Footer2 
        leftLinks={leftFooterLinks}
        rightLink={rightFooterLink}
        centerLink={centerFooterLink}
      />
    </div>
  );
};

export default Quiz_111;