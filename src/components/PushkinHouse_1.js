
import React from 'react';
import Header from './Header';
import Animation from './Animation';
import List from './List';
import Footer from './footers/Footer1';
import TextWithScroll from './text/TextWithScroll'; // Импортируем новый компонент
import ImageWithCaption from './text/ImageWithCaption'; // Импортируем новый компонент
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit1 from '../assets/img/tit/unit1.png'; 
import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import unit6 from '../assets/img/giff/viktorina.gif'; 
import unit7 from '../assets/img/tit/mu2_2.jpg'; 
import exampleImage from '../assets/img/КП-24752. Ю. В. Иванов Пушкин В.Л..png'; // Пример изображения

const PushkinHouse = () => {

  const leftFooterLinks = [
    { href: "/PushkinHouse", img: unit4, className: 'hand_left' },
    { href: "/PushkinHouse_2", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit1, className: 'house_text2' };
  const centerFooterLink = { href: "#", text: "" }; // Центральная ссылка


  return (
    <div className="container">
      <Header title="информация" />
      <main className="main">
        <div className="info-section">
          <h2>Государственный музей А.С. Пушкина</h2>
          <p>г. Москва, ул. Пречистенка, д. 12/2.</p>
          <p> Телефон: +7 (495) 637-56-74</p>
          <p>Проезд: станция метро «Кропоткинская»</p>
          <p>вт., ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30);по четвергам – с 13.00 до 21.00 (касса – до 20.30)</p>
          <p>Выходные дни: понедельник</p>
          <p>Мемориальная квартира А.С. Пушкина открыта для свободного посещения в рамках Общегородской акции «Московская музейная неделя»</p>
        </div>
        <div className="image-section">
          <img src={unit7} />
        </div>
      </main>
      <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> {/* Передаем центральную ссылку */}
    </div>
  );
};

export default PushkinHouse;
