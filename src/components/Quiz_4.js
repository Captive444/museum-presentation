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
import exampleImage from '../assets/img/giff/per2.PNG';

const Quiz_4 = () => {

  
  const leftFooterLinks = [
    { href: "/Quiz", img: unit4, className: 'hand_left' },
    { href: "Quiz_2", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

  return (
    <div className="container">
      <Header title="Викторина «вы помните, Когда возник Лицей…»"/> 
      <main className="main" style={{
        gridTemplateColumns: '1fr'
      }}>
        <ImageWithCaption
          src={exampleImage}
          caption={
            <div className="caption-container">
              <a href="Quiz_2" className="caption-link" style={{
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                padding: '10px 20px',
                borderRadius: '25px',
                textDecoration: 'none',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.5)'
              }}>Да, верно.</a>
             
              <a href="Quiz_3" className="caption-link" style={{
                marginLeft: '900px',
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                padding: '10px 20px',
                borderRadius: '25px',
                textDecoration: 'none',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.5)'
              }}>Нет, неверно</a>
            </div>
          }
        />
      </main>
    <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} />
     <style>
        {`
          .caption-link:hover {
            transform: scale(1.05);
            box-shadow: 0 6px 12px rgba(0,0,0,0.3);
            background-color: rgba(255, 255, 255, 0.4) !important;
          }
          
          @media (max-width: 768px) {
            .caption-container {
              flex-direction: column;
              gap: 20px;
            }
            
            .caption-link {
              margin-left: 0 !important;
              margin-top: 10px;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Quiz_4;
