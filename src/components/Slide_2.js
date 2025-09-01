
// src/components/Guests.js
import React from 'react';
import Header from './Header';
import Footer from './footers/Footer1';
import TextWithScroll from './text/TextWithScroll'; // Импортируем новый компонент
import ImageWithCaption from './text/ImageWithCaption'; // Импортируем новый компонент
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage from '../assets/img/tit/pict_1.jpg'; // Пример изображения

const Slide_2 = () => {
  const listItems = [
    { link: "#quizzes", text: "Викторины" },
    { link: "#riddles", text: "Загадки" },
    { link: "#charades", text: "Шарады" },
  ];

  const leftFooterLinks = [
    { href: "#", img: unit4, className: 'hand_left' },
    { href: "#", img: unit5, className: 'hand_rigth text1' },
  ];

  const rightFooterLink = { href: "#", img: unit2, className: 'house text1' };
    const centerFooterLink = { href: "#", img: unit3, text: "Центральная ссылка" };

  return (
    <div className="container">
      <Header title="путешествие по усадьбам вместе с В. Л. Пушкиным" /> 
      <main className="main">
        
        
          <TextWithScroll text="Покровское-Валуево
Покровское-Валуево (бывшее Настасьино) – хорошо сохранившаяся усадьба в Новой Москве учёного вельможи А.И. Мусина-Пушкина. А.Я. Булгаков вспоминает, как на сцене домашнего театра в Валуево Василий Львович играл Лису в спектакле по басне Крылова: «Вдруг из-за них [ширм] является на четырех лапах чудовище, кто же это? Вас. Льв. в обыкновенном своем костюме, насилу дышит… изнемогший от своей неудобной позы, опасаясь приступа подагры, хватает свою добычу и изо всех сил пытается вернуться к двери. Филистри заметил, что роль лисицы подходит Вас. Львовичу как самому тонкому, самому остроумному в обществе…»
В настоящее время на территории усадьбы располагается санаторий «Валуево». Однако территория усадьбы и ландшафтный парк площадью 30 гектаров открыты для посещения по входным билетам с 9.00 до 21.00 (касса до 20.00). Можно посетить экскурсию или прослушать аудиогид.
Адрес: г. Москва, поселение Филимоновское, пос. Валуево
Контакты: https://valuevo.ru/
" />
          <ImageWithCaption src={exampleImage} caption="Это  подпись." />

      </main>
       <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> {/* Передаем центральную ссылку */}
    </div>
  );

};

export default Slide_2;

