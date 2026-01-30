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
import exampleImage1 from '../assets/img/tit/viktorina2_8.jpg';
import exampleImage2 from '../assets/img/tit/Рисунок2.jpg';

const Quiz_2_2_8 = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    { src: exampleImage1, caption: 'Мария Скокова «Царскосельская библиотека». Тушь, белила Детская художественная школа № 7 Педагог: Татьяна Ивановна Вишневская' },
    { src: exampleImage2, caption: 'Картинка 2' },
  ];

  // 
  const handleNextQuestion = () => {
    window.location.href = "/Quiz_2_10";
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
          <TextWithScroll text="<span><h3>Да, верно</h3>Преподаватель изящных искусств Сергей Гаврилович Чириков был настоящим другом для лицеистов, а они любили  его: «за ровный и приятный характер, за обходительность, за сочувствие к нашим литературным занятиям, в которых он находил вкус, потому что сам был поэт» (лицеист М.А. Корф). На его уроках ученики рисовали копии с гравюр, со слепков, с натуры друг друга или родных и друзей. Его уроки принесли достойные плоды: Матюшкин делал зарисовки во время путеществий, Вольховский для топографий, рукописи Пушкина хранят портреты героев его произведений, друзей, родных и современников. «Добрый Теппер» и «наш почтенный друг» – так отзывались о своем учителе музыки лицеисты. Он привлекал блеском своего музыкального дарования и всем своим обликом, благородным и вдохновенным. Воспитанники охотно заходили на огонек в домик Теппера, где пили чай, болтали, музицировали, сочиняли куплеты. «Эти простые вечера были нам чрезвычайно по вкусу», – вспоминал Корф. 
</span>"/>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '80px'}}>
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

export default Quiz_2_2_8;

