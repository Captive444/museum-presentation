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

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage from '../assets/img/tit/unit6.png';


const Quiz_6 = () => {
  // const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // const images = [
  //   { src: exampleImage1, caption: 'Картинка 1' },
  //   { src: exampleImage2, caption: 'Картинка 2' },
  // ];

  const leftFooterLinks = [
    { href: "/Quiz_2", img: unit4, className: 'hand_left' }
    
  ];

  const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

  // const handlePrevImage = () => {
  //   setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length);
  // };

  // const handleNextImage = () => {
  //   setCurrentImageIndex((currentImageIndex + 1) % images.length);
  // };

  return (
    <div className="container">
      <Header title="Викторина «Детства милые виденья»"/> 
      <main className="main" style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px',
        padding: '20px',
        boxSizing: 'border-box'
      }}>
        <div>
         <ImageWithCaption
          src={exampleImage}
          caption={
            <div className="caption-container" style={{textAlign: 'center' }}>
             ВИКТОРИНА ПРОЙДЕНА! ТАК ДЕРЖАТЬ!<br></br>
Ответы составлены по мемуарам О.С. Пушкиной, Л.С. Пушкина, 
М.Н. Макарова 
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

export default Quiz_6;

