// src/components/History.js
import React from 'react';
import Header from './Header';
import Footer from './footers/Footer1';
import TextWithScroll from './text/TextWithScroll'; // Импортируем новый компонент
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 

const History = () => {
  const leftFooterLinks = [
    { href: "#", img: unit4, className: 'hand_left' },
    { href: "#", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit3, className: 'house text1' };
  const centerFooterLink = { href: "#", text: "Центральная ссылка" }; // Центральная ссылка

  // Объект стилей
  const mainStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
  };

  const textStyle = {
    maxWidth: '800px',
    textAlign: 'justify',
  };

  return (
    <div className="container">
      <Header title="ИСТОРИЯ ДОМА" /> 
      <main style={mainStyle}> {/* Применяем стили */}
        <TextWithScroll text='<span style={textStyle}>После пожара 1812 года Москва отстраивалась заново.

В 1819 году Пелагея Васильевна Кетчер приобрела на Старой Басманной погоревший участок. В квартирной книге Басманной части 1822–1824 гг. в графе «чьи имянно домы выстроенные, которого месяца и числа» указано, что дом Кетчера отстроен 1820 года, ноября 16 дня. Деревянный на каменном фундаменте дом в небольшой городской усадьбе был построен по одному из «образцовых фасадов», одноэтажный с типичной планировкой, он имел вход со стороны двора и антресоли в задней половине здания. К дому прилегал участок с садом и надворными постройками.

В 1824 году В.Л. Пушкин нанял дом П.В. Кетчер на Старой Басманной. В Центральном историческом архиве Москвы хранится документ о найме дома В.Л. Пушкиным, в нем, в частности, сказано: «…я нижеподписавшийся коллежский асессор – Василий Львов Пушкин дал сие условие госпоже титулярной советнице Пелагее Васильевне Кетчеровой в том что нанял я у нея госпоже Кетчеровой… для жительства Пушкина деревянной на каменном фундаменте дом со всеми принадлежностями как то – большой с антресолями корпус, людской флигель с конюшнею, каретным сараем и погребом, Состоящей в Москве Басманной части 3мъ квартале по № 238мъ…»</span>' />
      </main>
      <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> {/* Передаем центральную ссылку */}
    </div>
  );
};

export default History;

