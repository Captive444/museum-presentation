import React from 'react';
import Header from './Header';
import Animation from './Animation';
import List from './List';
import Footer from './footers/Footer';
// import Footer from './Footer';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css';


import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import unit6 from '../assets/img/giff/viktorina.gif'; 

const Games = () => {
  const listItems = [
    { link: "/Quiz", text: "Викторины" },
    { link: "/Quiz", text: "Загадки" },
    { link: "/Quiz", text: "Шарады" },
  ];

  const leftFooterLinks = [
    { href: "/", img: unit4, className: 'hand_left' },
    { href: "/Quiz", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit3, className: 'house text1' };
  const centerFooterLink = { href: "#", text: "Центральная ссылка" }; // Центральная ссылка

  return (
    <div className="container">
   
      <main className="main">
        <Animation src={unit6} alt="Анимация" />
        <List items={listItems} />
      </main>
       <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> {/* Передаем центральную ссылку */}
    </div>
  );
};

export default Games;
