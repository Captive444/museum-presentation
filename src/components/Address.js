
import React from 'react';
import Header from './Header';
import Animation from './Animation';
import List from './List';
import Footer from './footers/Footer';

import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import unit6 from '../assets/img/giff/travel.gif'; 
import exampleImage from '../assets/img/КП-24752. Ю. В. Иванов Пушкин В.Л..png'; // Пример изображения

const Address = () => {
  const listItems = [
    { link: "#quizzes", text: "С Пушкиными по Басманной слободе" },
    { link: "#riddles", text: "Большое Болдино – родовое имение Пушкиных" },
    { link: "#charades", text: "Путешествие по усадьбам вместе с В. Л. Пушкиным" },
  ];

  const leftFooterLinks = [
    { href: "#", img: unit4, className: 'hand_left' },
    { href: "#", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit3, className: 'house text1' };
  const centerFooterLink = { href: "#", text: "Центральная ссылка" }; // Центральная ссылка

  return (
    <div className="container">
         <Header title="АДРЕСА" /> 
      <main className="main">
        
        <Animation src={unit6} alt="Анимация" />
        <List items={listItems} />
      </main>
       <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> {/* Передаем центральную ссылку */}
    </div>
  );

};

export default Address;
