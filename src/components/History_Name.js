import React from 'react';
import Header from './Header';
import Animation from './Animation';
import List from './List';
// import Footer from './footers/Footer1';
import Footer2 from './Footer2';
import TextWithScroll from './text/TextWithScroll';
import ImageWithCaption from './text/ImageWithCaption';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit1 from '../assets/img/icons_1/elem1.png'; 
import unit2 from '../assets/img/icons_1/elem.png'; 
import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import unit6 from '../assets/img/giff/viktorina.gif'; 
import exampleImage from '../assets/img/tit/kp-28884op5296.jpg';
import exampleImage2 from '../assets/img/tit/kp19744.webp';

const Quiz = () => {
  const listItems = [
    { link: "#quizzes", text: "Викторины" },
    { link: "#riddles", text: "Загадки" },
    { link: "#charades", text: "Шарады" },
  ];

  const leftFooterLinks = [
    { href: "Games", img: unit4, className: 'hand_left' },
    { href: "/Quiz_1", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

  return (
    <div className="container">
      <Header title="История" /> 
      <main className="main">
          <a href="/History" className="image-wrapper-link">
        <ImageWithCaption
          src={exampleImage}
          caption={
            <a href="/History" className="caption-link">История дома</a>
          }
  
        />
        </a>
   <a href="/History_createVL" className="image-wrapper-link">
        <ImageWithCaption
          src={exampleImage2}
          caption={
            <a href="/History_createVL" className="caption-link" >Основные даты жизни и творчества<br></br> В.Л. Пушкина</a>
          }
        />
        </a>
      </main>
      {/* <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> */}
          <Footer2 />
    </div>
  );
};

export default Quiz;
