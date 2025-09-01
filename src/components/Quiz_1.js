import React from 'react';
import Header from './Header';
import Footer from './footers/Footer1';
import ImageWithCaption from './text/ImageWithCaption';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage from '../assets/img/giff/per.PNG';

const Quiz_1 = () => {

  
  const leftFooterLinks = [
    { href: "/Quiz", img: unit4, className: 'hand_left' },
    { href: "Quiz_2", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

  return (
    <div className="container">
      <Header title="Викторина «детства милые виденья»"/> 
      <main className="main" style={{
        gridTemplateColumns: '1fr'
      }}>
        <ImageWithCaption
          src={exampleImage}
          caption={
            <div className="caption-container">
              <a href="Quiz_2" className="caption-link">Да, верно.</a>
              <a href="Quiz_3" className="caption-link">Нет, неверно</a>
            </div>
          }
        />
      </main>
    <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} />
    </div>
  );
};

export default Quiz_1;
