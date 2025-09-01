import React, { useState } from 'react';
import Header from './Header';
import Footer from './footers/Footer1';
import ImageWithCaption from './text/ImageWithCaption';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 
import exampleImage from '../assets/img/tit/draw1.png';

const Quiz_8 = () => {
  const [selectedLink, setSelectedLink] = useState(null);

  const leftFooterLinks = [
    { href: "/Quiz_7", img: unit4, className: 'hand_left' }
  ];

  const rightFooterLink = { href: "#", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

  // Массив с координатами для каждого элемента
  const links = [
    { text: "Клён", isCorrect: true, row: 0, col: 0, span: 1 },
    { text: "Купол", isCorrect: false, row: 2, col: 2, span: 2 },
    { text: "Изюм", isCorrect: false, row: 4, col: 1, span: 2 },
    { text: "", isCorrect: false, row: 6, col: 3, span: 1 },
    { text: "Елена", isCorrect: false, row: 0, col: 4, span: 2 },
    { text: "Купол", isCorrect: false, row: 1, col: 7, span: 2 },
    { text: "Кисть", isCorrect: false, row: 9, col: 1, span: 2 },
    { text: "Портной", isCorrect: false, row: 11, col: 3, span: 2 },
    { text: "Софа", isCorrect: false, row: 3, col: 5, span: 3 },
    { text: "", isCorrect: false, row: 7, col: 6, span: 1 },
    { text: "", isCorrect: false, row: 7, col: 0, span: 1 },
    { text: "", isCorrect: false, row: 12, col: 0, span: 1 },
    { text: "Половцы", isCorrect: false, row: 14, col: 2, span: 2 },
    { text: "", isCorrect: false, row: 13, col: 4, span: 4 },
  ];

  const handleLinkClick = (index, isCorrect) => {
    setSelectedLink(index);
    if (isCorrect) {
      // Находим элемент по индексу и меняем его стиль
      const elements = document.querySelectorAll('.table-link');
      if (elements[index]) {
        elements[index].style.backgroundColor = '#d1fae5';
      }
    } 
  };

  // Создаем пустую таблицу 30x8
  const rows = 15;
  const cols = 8;
  const tableGrid = Array(rows).fill().map(() => Array(cols).fill(null));

  // Размещаем элементы в таблице согласно координатам
  links.forEach((link, index) => {
    if (link.row < rows && link.col < cols) {
      tableGrid[link.row][link.col] = { ...link, index };
      
      // Помечаем ячейки, которые занимает элемент с span > 1
      for (let i = 1; i < link.span; i++) {
        if (link.col + i < cols) {
          tableGrid[link.row][link.col + i] = 'occupied';
        }
      }
    }
  });

  return (
    <div className="container">
      <Header title="ШАРАДЫ"/> 
      <main className="main" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '20px',
        padding: '20px',
        boxSizing: 'border-box'
      }}>
        <div>
          <ImageWithCaption
            src={exampleImage}
            caption={null}
          />
        </div>
        <div>
          <p>В Латинской азбуке вы первое найдете; Печальной птицы то однообразный крик; Та птица не сова, не филин, не кулик. Второе же везде, в какой лишь дом войдете; А целое мое… взгляните вы на храм – И голову ломать не нужно будет вам
</p>
        </div>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          maxHeight: '700px',
          overflow: 'auto'
        }}>
          <table style={{ 
            borderCollapse: 'collapse', 
            width: '100%', 
            tableLayout: 'fixed'
          }}>
            <tbody>
              {tableGrid.map((row, rowIndex) => (
                <tr key={rowIndex} style={{ height: '40px' }}>
                  {row.map((cell, colIndex) => {
                    if (cell === 'occupied') {
                      // Пропускаем занятые ячейки
                      return null;
                    } else if (cell) {
                      // Ячейка с элементом
                      return (
                        <td
                          key={`${rowIndex}-${colIndex}`}
                          colSpan={cell.span || 1}
                          style={{
                            padding: '5px',
                            // border: '1px solid #ddd',
                            position: 'relative',
                            textAlign: 'center',
                            width: `${100 / cols}%`,
                          }}
                        >
                          <a
                            href="#"
                            className={`table-link ${selectedLink === cell.index ? (cell.isCorrect ? 'correct' : 'incorrect') : ''}`}
                            onClick={() => handleLinkClick(cell.index, cell.isCorrect)}
                            style={{
                              display: 'block',
                              padding: '8px',
                              textDecoration: 'none',
                              color: '#f0f0f0',
                              fontWeight: 'bold',
                              borderRadius: '5px',
                              // backgroundColor: '#f0f0f0',
                              // border: '1px solid #ccc',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {cell.text}
                          </a>
                        </td>
                      );
                    } else {
                      // Пустая ячейка
                      return (
                        <td
                          key={`${rowIndex}-${colIndex}`}
                          style={{
                            padding: '5px',
                            // border: '1px solid #ddd',
                            width: `${100 / cols}%`,
                          }}
                        ></td>
                      );
                    }
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} />
      <style>
        {`
          @keyframes fall {
            0% {
              transform: translateY(-100px) rotate(-45deg);
              opacity: 0;
            }
            100% {
              transform: translateY(0) rotate(0deg);
              opacity: 1;
            }
          }
          .correct {
            background-color: #267c32 !important;
          }
          .incorrect {
            background-color: #ee0909 !important;
          }
          .table-link {
            animation: fall 0.5s ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default Quiz_8;