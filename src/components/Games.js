import React from 'react';
import Header from './Header';
import Animation from './Animation';
import List from './List';
// import Footer from './footers/Footer';
// import Footer from './Footer';
import Footer2 from './Footer2';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css';
import styles from '../assets/styles/individual_Games.module.css'


import unit3 from '../assets/img/icons_1/elem.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import unit6 from '../assets/img/giff/viktorina.gif'; 


const Games = () => {
  const listItems = [
    { link: "/Quiz", text: "Викторины" },
    { link: "/Quiz_7", text: "Загадки" },
    { link: "/Quiz_8", text: "Шарады" },
  ];

  // const leftFooterLinks = [
  //   { href: "/", img: unit4, className: 'hand_left' },
  //   { href: "/History", img: unit5, className: 'hand_rigth text1' },
  // ];

  // const rightFooterLink = { href: "/", img: unit3, className: 'house text1' };
  // const centerFooterLink = { href: "#", text: "Центральная ссылка" };

  return (
    <div className="container">
    <Header title="ИГРЫ" /> 
      <main className="main" style={{ height: '40rem' }}>
        <Animation src={unit6} alt="Анимация" />

  <List items={listItems} />

      </main>
       {/* <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink}  />  */}
       <Footer2 /> 
    </div>
  );
};

export default Games;
