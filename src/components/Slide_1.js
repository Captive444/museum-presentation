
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
import exampleImage from '../assets/img/tit/pict.jpg'; // Пример изображения

const Slide_1 = () => {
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
      <Header title="Большое Болдино – родовое имение Пушкиных" /> 
      <main className="main">
        
        
          <TextWithScroll text="Большое Болдино – родовое имение Пушкиных с XVI века. В 1817 году Сергей Львович Пушкин, отец поэта, вместе с братом Василием Львовичем вступил во владение болдинской вотчиной. После раздела имения Сергею Львовичу досталась половина села, а позднее к нему перешло и село Кистенево.  Усадьба Сергея Львовича была расположена в центре села. Напротив дома высилась каменная церковь. Неподалеку находился пруд. От него вниз по отлогому холму тянулся Долгий порядок, называемый также Базарной улицей и застроенный низкими крестьянскими избами. Улица вела к Базарной площади. Село издавна славилось по округе большими базарами. Вблизи площади располагалась скромная усадьба Василия Львовича: «флигель для приезду господ» да несколько хозяйственных построек. Оба брата хозяйством не занимались, приезжая в Болдино лишь в случае крайней необходимости.
" />
          <ImageWithCaption src={exampleImage} caption="Это пример изображения с подписью." />

      </main>
       <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> {/* Передаем центральную ссылку */}
    </div>
  );

};

export default Slide_1;

