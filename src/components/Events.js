
import React from 'react';
import Header from './Header';
import Animation from './Animation';
import List from './List';
import Footer from './footers/Footer1';
import TextWithScroll from './text/TextWithScroll'; // Импортируем новый компонент
import ImageWithCaption from './text/ImageWithCaption'; // Импортируем новый компонент
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import unit6 from '../assets/img/giff/viktorina.gif'; 
import exampleImage from '../assets/img/КП-24752. Ю. В. Иванов Пушкин В.Л..png'; // Пример изображения

const Events = () => {
  const listItems = [
    { link: "#quizzes", text: "Викторины" },
    { link: "#riddles", text: "Загадки" },
    { link: "#charades", text: "Шарады" },
  ];

  const leftFooterLinks = [
    { href: "#", img: unit4, className: 'hand_left' },
    { href: "#", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit3, className: 'house text1' };
  const centerFooterLink = { href: "#", text: "Центральная ссылка" }; // Центральная ссылка

  return (
    <div className="container">
      <Header title="КАБАН" /> 
      <main className="main">
        
        
        
          <ImageWithCaption src={exampleImage} caption="Это пример изображения с подписью." />
          <ImageWithCaption src={exampleImage} caption="Это пример изображения с подписью." />

      </main>
       <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> {/* Передаем центральную ссылку */}
    </div>
  );
};

export default Events;
