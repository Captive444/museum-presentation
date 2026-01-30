import React, { useState } from 'react';
import Header from './Header';
import Footer from './footers/Footer1';
import TextWithScroll from './text/TextWithScroll';
import ImageWithCaption from './text/ImageWithCaption';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 
import Footer2 from './Footer2';

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage from '../assets/img/tit/pict_1.jpg';
import exampleImage1 from '../assets/img/tit/Рисунок1.jpg';
import exampleImage2 from '../assets/img/tit/Рисунок2.jpg';

const Guests = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    { src: exampleImage1, caption: 'Картинка 1' },
    { src: exampleImage2, caption: 'Картинка 2' },
  ];

  const leftFooterLinks = [
    { href: "/", img: unit4, className: 'hand_left' },
    { href: "Guests_2", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "Guests", img: unit3, text: "Центральная ссылка" };

  const handlePrevImage = () => {
    setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((currentImageIndex + 1) % images.length);
  };

  return (
    <div className="container">
      <Header title="ГОСТИ ВАСИЛИЯ ЛЬВОВИЧА" /> 
      <main className="main">
        <TextWithScroll text="<p>Василий Львович Пушкин был своего рода достопримечательностью первопрестольной. 
Его знала вся Москва. Он знал и любил родной город, участвовал во всех событиях московской жизни… 
Судьба свела его со многими  замечательными людьми. Он был дружен с Николаем Михайловичем Карамзиным, Василием Андреевичем Жуковским, Константином Николаевичем Батюшковым, Петром Андреевичем Вяземским… В гостеприимном московском доме у Василия Львовича бывали поэты: Денис Давыдов, Адам Мицкевич, Антон Дельвиг, Иван Пущин, Николай Языков, Иван Иванович Дмитриев и его племянник, писатель Михаил Дмитриев, Дмитрий Веневитинов. Расскажем подробнее о некоторых из них.</p>
<ul>
<li>Александр Сергеевич Пушкин (1799 –1837)</li>
<li>Александр Яковлевич Булгаков(1781–1863)</li>
<li>Дмитрий Владимирович Веневитинов (1805–1827)</li>
<li>Пётр Андреевич Вяземский (1792–1878)</li>
<li>Антон Антонович Дельвиг (1798–1831)</li>
<li>Иван Иванович Дмитриев (1760–1837)</li>
<li>Михаил Николаевич Загоскин (1789–1852 )</li>
<li>Адам Мицкевич (1798–1855)</li>
<li>Сергей Дмитриевич Полторацкий</li>
<li>Иван Иванович Пущин (1798–1859)</li>
<li>Сергей Александрович Соболевский (1803–1870)</li>
<li>Петр Иванович Шаликов (1768–1852)</li>
</ul>

<div style='text-align: center; margin-top: 30px;'>
  <a href='/Guests_2' class='guest-button'>Перейти к списку гостей</a>
</div>" />

        
         
              <ImageWithCaption src={exampleImage} caption="" />
      </main>
      {/* <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> */}
       <Footer2 />
     
      <style>
        {`
          .guest-button {
            // display: inline-block;
            padding: 15px 30px;
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(10px);
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 25px;
            color: white;
            text-decoration: none;
            font-size: 18px;
            font-weight: 500;
            transition: all 0.3s ease;
            margin-top: 20px;
          }

          .guest-button:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.5);
          }

          .guest-button:active {
            transform: translateY(0);
          }
        `}
      </style>
    </div>
  );
};

export default Guests;