import React from 'react';
import Slide from './Slide';
import SideLinks from './SideLinks';
import ImageStack from './ImageStack';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css';

import unit3 from '../assets/img/icons_1/elem2.png'; 
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import unit6 from '../assets/img/giff/viktorina.gif'; 

const Games = () => {
  return (
    <div className="container">
      {/* <header className="header">
        <h2>Игры</h2>
      </header> */}

      <main className="main">
        <div className="animation-wrapper">
          <img src={unit6} alt="Анимация" className='viktorina' /> {/* Используем новое изображение */}
        </div>
        <div className="list-wrapper text1_list">
          <ul className="list">
            <li><a href="#quizzes">Викторины</a></li>
            <li><a href="#riddles">Загадки</a></li>
            <li><a href="#charades">Шарады</a></li>
          </ul>
        </div>
      </main>

      <footer className="footer">
        <a href="#" className="footer-link">
          <img src={unit4} alt="Ссылка 1" className='hand_left'/>
        </a>
        <a href="#" className="footer-link">
          <img src={unit3} alt="Ссылка 2" className='house text1'/>
        </a>
        <a href="#" className="footer-link">
          <img src={unit5} alt="Ссылка 3" className='hand_rigth text1'/>
        </a>
      </footer>
    </div>
  );
};

export default Games;
