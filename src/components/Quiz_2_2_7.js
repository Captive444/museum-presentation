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
import exampleImage1 from '../assets/img/tit/viktorina2_7.jpg';
import exampleImage2 from '../assets/img/tit/Рисунок2.jpg';

const Quiz_2_2_7 = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    { src: exampleImage1, caption: 'Михаил Саркисян «Урок словесности». Бумага, гуашь Детская художественная школа № 7 Педагог: Татьяна Ивановна Вишневская Варвара Аксенова «Игра в шахматы». Акварель Детская художественная школа № 7 Педагог: Татьяна Ивановна Вишневская' },
    { src: exampleImage2, caption: 'Картинка 2' },
  ];

  // 
  const handleNextQuestion = () => {
    window.location.href = "/Quiz_2_9";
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
          <TextWithScroll text="<span><h3>Нет, не верно</h3>«При самом начале – он наш поэт», ‒ вспоминал Иван Пущин. Самые первые лицейские творения Пушкина не сохранились: рыцарская баллада наподобие баллад Жуковского, роман в прозе «Цыган», комедия «Так водится в свете». На первом курсе он сочинил около тридцати стихотворений: стихи на французском «Мой портрет», «Стансы», послания поэту Батюшкову и лицеисту Ломоносову, эпиграммы на Кюхельбекера, многочисленные подражания древнегреческим поэтам. Романс «Казак» он подарил Пущину и надписал на листке посвящение: «Любезному Ивану Ивановичу Пущину. От автора». Апрельским вечером 1814 года им было написано длинное стихотворное послание «К сестре», где Александр рассказал о своей лицейской жизни. Иван Пущин вспоминал, что Александр опережал сокурсников широтою своих познаний. Он много прочел, обладал хорошей памятью, однако перед другими никогда не важничал своими знаниями. Воспитание в доме отца и у дяди в кругу литераторов ускорило его образование, но не сделало его заносчивым. 
 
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

export default Quiz_2_2_7;

