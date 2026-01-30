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
import exampleImage1 from '../assets/img/tit/Рисунок1.jpg';
import exampleImage2 from '../assets/img/tit/Рисунок2.jpg';

const Quiz_2 = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    { src: exampleImage1, caption: 'Картинка 1' },
    { src: exampleImage2, caption: 'Картинка 2' },
  ];

  // 
  const handleNextQuestion = () => {
    window.location.href = "/Quiz_1_2";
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


  // 111

  const handlePrevImage = () => {
    setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((currentImageIndex + 1) % images.length);
  };

  return (
    <div className="container">
      <Header title="Викторина «Детства милые виденья»"/> 
      <main className="main" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr minmax(0, 100px)',
        gap: '20px',
        padding: '20px',
        boxSizing: 'border-box'
      }}>
        <div>
          <TextWithScroll text="<span><h3>Правильно</h3>После пожара 1812 года Москва отстраивалась заново.

В 1819 году Пелагея Васильевна Кетчер приобрела на Старой Басманной погоревший участок. В квартирной книге Басманной части 1822–1824 гг. в графе «чьи имянно домы выстроенные, которого месяца и числа» указано, что дом Кетчера отстроен 1820 года, ноября 16 дня. Деревянный на каменном фундаменте дом в небольшой городской усадьбе был построен по одному из «образцовых фасадов», одноэтажный с типичной планировкой, он имел вход со стороны двора и антресоли в задней половине здания. К дому прилегал участок с садом и надворными постройками.

В 1824 году В.Л. Пушкин нанял дом П.В. Кетчер на Старой Басманной. В Центральном историческом архиве Москвы хранится документ о найме дома В.Л. Пушкиным, в нем, в частности, сказано: «…я нижеподписавшийся коллежский асессор – Василий Львов Пушкин дал сие условие госпоже титулярной советнице Пелагее Васильевне Кетчеровой в том что нанял я у нея госпоже Кетчеровой… для жительства Пушкина деревянной на каменном фундаменте дом со всеми принадлежностями как то – большой с антресолями корпус, людской флигель с конюшнею, каретным сараем и погребом, Состоящей в Москве Басманной части 3мъ квартале по № 238мъ…»</span>"/>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '80px'}}>
          <ImageWithCaption
            src={images[currentImageIndex].src}
         
          />

     
      
        </div>
        
              <button 
          className="quiz-nav-arrow quiz-right-arrow"
          onClick={handleNextQuestion}
        >
          <div className="quiz-arrow-icon quiz-right-arrow-icon" />
        </button>
      </main>
      {/* <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> */}
      <Footer2 />
    </div>
  );
};

export default Quiz_2;

