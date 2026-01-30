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
import exampleImage1 from '../assets/img/tit/viktorina2_9.jpg';
import exampleImage2 from '../assets/img/tit/Рисунок2.jpg';

const Quiz_2_2_9 = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    { src: exampleImage1, caption: 'Александр Сучков «Собрание журнала «Лицейский Мудрец», 1814 г.» Тушь, белила Детская художественная школа № 7Педагог: Татьяна Ивановна Вишневская' },
    { src: exampleImage2, caption: 'Картинка 2' },
  ];

  // 
  const handleNextQuestion = () => {
    window.location.href = "/Quiz_2_11";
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
          <TextWithScroll text="<span><h3>Да, верно</h3>«Литературных собраний» у Чирикова лицеистам было мало. Лицей охватила эпидемия: все начали печататься, издавать журналы. Поэты и прозаики несли свои творения «издателям». Расторопные «издатели», распределив все полученное, переписывали «творения» набело красивым и четким почерком. Были здесь смешные описания различных происшествий из лицейской жизни, письма, статьи и стихи лицейских прозаиков и поэтов, рисунки, карикатуры на профессоров, гувернеров и воспитанников. Так, в единственном сохранившемся номере журнала «Императорского Сарско-сельского Лицея Вестник» от 3 декабря 1811 года в разделе хроники описывается ссора Горчакова с Ломоносовым и Масловым, «секретная експедиция», посланная Горчаковым для переговоров с «соперниками», а также примирение «сих трех знатных особ». Прежде всего Пушкин помещал в лицейских журналах свои стихи. В журнале карикатур, который выходил под руководством Чирикова, трудился вместе с Илличевским и Мартыновым как художник. Как «издатель» он выступал в журналах «Неопытное перо» и «Юные пловцы».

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

export default Quiz_2_2_9;

