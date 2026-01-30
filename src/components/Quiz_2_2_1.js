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
import exampleImage1 from '../assets/img/tit/viktorina2_1.jpg';
import exampleImage2 from '../assets/img/tit/Рисунок2.jpg';

const Quiz_2_2_1 = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    { src: exampleImage1, caption: 'Мария Морозова. «В классе». Тушь Детская художественная школа № 7 Педагог: Татьяна Ивановна Вишневская' },
    { src: exampleImage2, caption: 'Картинка 2' },
  ];

  // 
  const handleNextQuestion = () => {
    window.location.href = "/Quiz_2_3";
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
      <Header title="Викторина «Вы помните, когда возник Лицей…»"/> 
      <main className="main" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr minmax(0, 100px)',
        gap: '20px',
        padding: '20px',
        boxSizing: 'border-box'
      }}>
        <div>
          <TextWithScroll text="<span><h3>Да, верно</h3>Зимой 1811 года Надежда Осиповна и Сергей Львович Пушкины поехали в Петербург для определения старшего сына в столичный пансион иезуитов. Иезуитский пансион в Петербурге при церкви  Св. Екатерины, открытый в 1801 году на Екатерининском канале (канал Грибоедова), был в то время одним из самых престижных дворянских учебных заведений. Преподавание здесь велось на французском и латинском языках. Учителя были в основном иностранцы: просвещенные, внимательные и добросовестные наставники. Обращение наставников с воспитанниками было не строгое, а родительское, семейное. Литература, особенно русская, была в почете: Державин, Карамзин и Дмитриев были любимыми авторами учеников пансиона. Пушкину не суждено было здесь учиться, поскольку, по совету А.И. Тургенева, родители принимают решение хлопотать о помещении Александра в Царскосельский лицей. 

</span>"/>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '80px', textAlign: "justify"}}>
          <ImageWithCaption
            src={images[currentImageIndex].src}
          caption={images[currentImageIndex].caption}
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

export default Quiz_2_2_1;

