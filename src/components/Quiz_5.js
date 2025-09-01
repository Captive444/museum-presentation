import React, { useState } from 'react';
import Header from './Header';
import Footer from './footers/Footer1';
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
import exampleImage1 from '../assets/img/tit/Рисунок4.jpg';
import exampleImage2 from '../assets/img/tit/Рисунок2.jpg';

const Quiz_5 = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    { src: exampleImage1, caption: 'Картинка 1' },
    { src: exampleImage2, caption: 'Картинка 2' },
  ];

  const leftFooterLinks = [
    { href: "/Games", img: unit4, className: 'hand_left' },
    { href: "#", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "#", img: unit1, text: "Центральная ссылка" };

  const handlePrevImage = () => {
    setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((currentImageIndex + 1) % images.length);
  };

  return (
    <div className="container">
      <Header title="Викторина «вы помните, Когда возник Лицей…»
"/> 
      <main className="main" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        padding: '20px',
        boxSizing: 'border-box'
      }}>
        <div>
          <TextWithScroll text={<span><h5>Правильно</h5>Зимой 1811 года Надежда Осиповна и Сергей Львович Пушкины поехали в Петербург для определения старшего сына в столичный пансион иезуитов. Иезуитский пансион в Петербурге при церкви  Св. Екатерины, открытый в 1801 году на Екатерининском канале (канал Грибоедова), был в то время одним из самых престижных дворянских учебных заведений. Преподавание здесь велось на французском и латинском языках. Учителя были в основном иностранцы: просвещенные, внимательные и добросовестные наставники. Обращение наставников с воспитанниками было не строгое, а родительское, семейное. Литература, особенно русская, была в почете: Державин, Карамзин и Дмитриев были любимыми авторами учеников пансиона. Пушкину не суждено было здесь учиться, поскольку, по совету А.И. Тургенева, родители принимают решение хлопотать о помещении Александра в Царскосельский лицей. 
</span>} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <ImageWithCaption
            src={images[currentImageIndex].src}
            caption={images[currentImageIndex].caption}
          />
          <div style={{ marginTop: '10px' }}>
            <button onClick={handlePrevImage}>Предыдущая</button>
            <button onClick={handleNextImage}>Следующая</button>
          </div>
        </div>
      </main>
      <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} />
    </div>
  );
};

export default Quiz_5;

