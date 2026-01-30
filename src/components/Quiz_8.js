import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer2 from './Footer2';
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
import exampleImage2 from '../assets/img/tit/fon444.jpg';

// Импортируем изображения для книги
import bookCover from '../assets/img/books/book_page.webp';
import bookPage from '../assets/img/books/book_page.webp'; // единый фон страницы

const Quiz_8 = () => {
  // ========== СОСТОЯНИЯ КОМПОНЕНТА ==========
  const [selectedLink, setSelectedLink] = useState(null);
  const [currentRiddle, setCurrentRiddle] = useState(0);
  const [score, setScore] = useState(0);
  const [showOptions, setShowOptions] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [isBookFlipping, setIsBookFlipping] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false); // Защита от двойного клика

  // ========== ДАННЫЕ ДЛЯ ФУТЕРА ==========
  const leftFooterLinks = [
    { href: "/Games", img: unit4, className: 'hand_left' }
  ];
  const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

  // ========== МАССИВ ЗАГАДОК РАЗНЫХ ТИПОВ ==========
  const riddles = [
    { 
      type: "Шарада",
      question: "В Латинской азбуке вы первое найдете; Печальной птицы то однообразный крик; Та птица не сова, не филин, не кулик. Второе же везде, в какой лишь дом войдете; А целое мое… взгляните вы на храм – И голову ломать не нужно будет вам",
      explanation: "Шарада – загадка, в которой загаданное слово делится на несколько составных частей",
      correctAnswerIndex: 0 // "Купол"
    },
    { 
      type: "Омоним",
      question: "Бываю у плаща, бываю у руки, Бываю костяная, Серебряная, золотая, Щетинная простая. Я штучка небольшая, Но без меня нельзя сжать кулаки.",
      explanation: "Омоним – загадка про многозначные слова",
      correctAnswerIndex: 1 // "Кисть"
    },
    { 
      type: "Логогриф",
      question: "До облаков челом едва не досягая, И тень широкую в долинах расстилая, Красуюсь я в садах, в лесах. Отрежь мне голову – и я из исполина Свернусь я карликом ‒ не выше и аршина, И то взлелеянный на вспаханных браздах.",
      explanation: "Логогриф – загадка, в которой новое слово образуется в результате прибавления или убавления одной буквы",
      correctAnswerIndex: 2 // "клён"
    },
    { 
      type: "Шарада-омоним",
      question: "Ищите первое в предлогах вы, читатель! Последнее мое есть английский писатель; А целое в числе сухих плодов И между русских городов.",
      explanation: "Комбинированная загадка, сочетающая особенности шарады и омонима",
      correctAnswerIndex: 3 // "Изюм"
    },
    { 
      type: "Шарада",
      question: "Слог первый мы в домах встречаем. Второй же любит волк давить. А в целом мы народ встречаем; России он любил вредить; Он от татар имел происхожденье, губил граждан и грабил их именье, Был лют, как дикий печенег, любил войну и буйный свой набег.",
      explanation: "Шарада – загадка, в которой загаданное слово делится на несколько составных частей",
      correctAnswerIndex: 4 // "Половцы"
    },
    { 
      type: "Шарада",
      question: "В предлогах первое ищите; второе можете пропеть, или сыграть; А целое, хотя не кресло, не кровать, однако же на нем удобно отдыхать. Теперь порядок мой перемените и стихотворицу лет древних назовите. Несчастная в любви, счастливая в стихах, Она жизнь бурную окончила в волнах.",
      explanation: "Шарада – загадка, в которой загаданное слово делится на несколько составных частей",
      correctAnswerIndex: 5 // "Софа"
    },
    { 
      type: "Шарада",
      question: "Начало в букваре; Конец – река, в стране угрюмой и холодной, Не многолюдной, малоплодной; А целое в календаре.",
      explanation: "Шарада – загадка, в которой загаданное слово делится на несколько составных частей",
      correctAnswerIndex: 6 // "Елена"
    },
    { 
      type: "Шарада",
      question: "На первом корабли товаром нагружают, Когда их морем плыть далеко отправляют. Второе – плаватель, который сохранен Небесной благостью для будущих племен; А целое в себе особу представляет, Которая людей бумагой измеряет.",
      explanation: "Шарада – загадка, в которой загаданное слово делится на несколько составных частей",
      correctAnswerIndex: 7 // "Портной"
    },
    { 
      type: "Анаграмма",
      question: "Я возвышение земное, Отлогое, с кривизной, иль прямое; Но переставь меня – и дай Бог не носить: Затем, что головы тогда нельзя покрыть.",
      explanation: "Анаграмма – загадка, в которой при перестановке слогов слово приобретает новое значение",
      correctAnswerIndex: 8 // "Гора-рога"
    }
  ];

  // ========== МАССИВ С ВАРИАНТАМИ ОТВЕТОВ ==========
  const [links, setLinks] = useState([
    { text: "Купол", isCorrect: false, row: 1, col: 7, span: 2 },
    { text: "Кисть", isCorrect: false, row: 7, col: 0, span: 1 },
    { text: "Клён", isCorrect: false, row: 0, col: 0, span: 1 },
    { text: "Изюм", isCorrect: false, row: 6, col: 3, span: 1 },
    { text: "Половцы", isCorrect: false, row: 7, col: 6, span: 2 },
    { text: "Софа", isCorrect: false, row: 3, col: 5, span: 3 },
    { text: "Елена", isCorrect: false, row: 0, col: 4, span: 2 },
     { text: "Портной", isCorrect: false, row: 4, col: 1, span: 2 },
    { text: "Гора-рога", isCorrect: false, row: 2, col: 2, span: 2 }
  ]);

  // ========== ОБНОВЛЕНИЕ ПРАВИЛЬНЫХ ОТВЕТОВ ПРИ СМЕНЕ ЗАГАДКИ ==========
  useEffect(() => {
    if (gameStarted && !gameFinished && currentRiddle < riddles.length) {
      const updatedLinks = links.map((link, index) => ({
        ...link,
        isCorrect: index === riddles[currentRiddle].correctAnswerIndex
      }));
      setLinks(updatedLinks);
      setShowOptions(true);
      setIsProcessing(false); // Сбрасываем флаг обработки
    }
  }, [currentRiddle, gameStarted, gameFinished]);

  // ========== АНИМАЦИЯ ПЕРЕЛИСТЫВАНИЯ КНИГИ ==========
  const flipBookPage = () => {
    setIsBookFlipping(true);
    setTimeout(() => {
      setIsBookFlipping(false);
    }, 600);
  };

  // ========== ОБРАБОТЧИК ВЫБОРА ОТВЕТА ==========
  const handleLinkClick = (index, isCorrect) => {
    // Защита от двойного клика
    if (!showOptions || gameFinished || isProcessing) return;
    
    setIsProcessing(true); // Блокируем дальнейшие клики
    setSelectedLink(index);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    // Запускаем анимацию перелистывания книги
    flipBookPage();
    
    setTimeout(() => {
      if (currentRiddle < riddles.length - 1) {
        setCurrentRiddle(prev => prev + 1);
        setSelectedLink(null);
      } else {
        setGameFinished(true);
        setIsProcessing(false); // Сбрасываем флаг при завершении
      }
    }, 1000);
  };

  // ========== ЗАПУСК ИГРЫ ==========
  const startGame = () => {
    setGameStarted(true);
    setGameFinished(false);
    setCurrentRiddle(0);
    setScore(0);
    setSelectedLink(null);
    setShowOptions(true);
    setIsProcessing(false);
  };

  // ========== СОЗДАНИЕ ТАБЛИЦЫ ==========
  const rows = 15;
  const cols = 8;
  const tableGrid = Array(rows).fill().map(() => Array(cols).fill(null));

  links.forEach((link, index) => {
    if (link.row < rows && link.col < cols) {
      tableGrid[link.row][link.col] = { ...link, index };
      
      for (let i = 1; i < link.span; i++) {
        if (link.col + i < cols) {
          tableGrid[link.row][link.col + i] = 'occupied';
        }
      }
    }
  });

  // ========== РЕНДЕРИНГ КОМПОНЕНТА ==========
  return (
    <div className="container">
      <Header title={gameStarted && !gameFinished ? riddles[currentRiddle]?.type || "ШАРАДЫ" : "ШАРАДЫ"} style={{marginBottom: '0px'}}/>
      
      {!gameStarted ? (
        // ========== ЭКРАН НАЧАЛА ИГРЫ ==========
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          height: '60vh',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '3.5em', marginBottom: '30px' }}>Отгадай шарады!</h1>
          <p style={{ fontSize: '2.5em', maxWidth: '800px', marginBottom: '50px' }}>
            В этой игре тебя ждут различные виды словесных головоломок: шарады, логогрифы и другие. 
            Читай внимательно условия и выбирай правильный ответ!
          </p>
          <button 
            onClick={startGame}
            style={{
              borderRadius: '12px',
              border: '3px outset #888',
              padding: '15px 30px',
              color: '#eee',
              textTransform: 'uppercase',
              letterSpacing: '4px',
              boxShadow: '0 0 10px rgba(0, 0, 0, 1)',
              fontFamily: 'verdana',
              fontSize: '28px',
              fontWeight: 'bolder',
              textDecoration: 'none',
              background: 'linear-gradient(160deg, #750a0a, #380303)',
              textShadow: '0px 0px 2px rgba(0, 0, 0, .5)',
              transition: '0.2s',
              cursor: 'pointer'
            }}
          >
            НАЧАТЬ ИГРУ
          </button>
        </div>
      ) : gameFinished ? (
        // ========== ЭКРАН ЗАВЕРШЕНИЯ ИГРЫ ==========
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          height: '60vh',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '3.5em', marginBottom: '30px' }}>Игра завершена!</h1>
          <h2 style={{ fontSize: '2.5em', marginBottom: '50px' }}>
            Правильных ответов: {score} из {riddles.length}
          </h2>
          <button 
            onClick={startGame}
            style={{
              borderRadius: '12px',
              border: '3px outset #888',
              padding: '15px 30px',
              color: '#eee',
              textTransform: 'uppercase',
              letterSpacing: '4px',
              boxShadow: '0 0 10px rgba(0, 0, 0, 1)',
              fontFamily: 'verdana',
              fontSize: '28px',
              fontWeight: 'bolder',
              textDecoration: 'none',
              background: 'linear-gradient(160deg, #750a0a, #380303)',
              textShadow: '0px 0px 2px rgba(0, 0, 0, .5)',
              transition: '0.2s',
              cursor: 'pointer'
            }}
          >
            Играть снова
          </button>
        </div>
      ) : (
        // ========== ИГРОВОЙ ЭКРАН ==========
        <>
          <main className="main" style={{
            display: 'grid',
            gridTemplateColumns: '700px 1fr', // Большая книга слева, таблица справа
            gap: '40px',
            padding: '20px',
            boxSizing: 'border-box',
            alignItems: 'start',
            minHeight: '70vh'
          }}>
            {/* БОЛЬШАЯ КНИГА СЛЕВА С ТЕКСТОМ ЗАГАДКИ */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              <div 
                className={`book-container ${isBookFlipping ? 'flipping' : ''}`}
                style={{
                  width: '650px', // Увеличенный размер книги
                  height: '750px', // Увеличенный размер книги
                  position: 'relative',
                  perspective: '1200px'
                }}
              >
                <div 
                  className="book"
                  style={{
                    width: '100%',
                    height: '100%',
                    position: 'relative',
                    transformStyle: 'preserve-3d',
                    transition: isBookFlipping ? 'transform 0.6s ease-in-out' : 'none',
                    transform: isBookFlipping ? 'rotateY(-180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* ТЕКУЩАЯ СТРАНИЦА С ЗАГАДКОЙ */}
                  <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    borderRadius: '15px 30px 30px 15px',
                    boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
                    background: `url(${bookPage}) center/cover no-repeat`,
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}>
                    {/* Заголовок типа загадки */}
                    <div style={{
                      textAlign: 'center',
                      marginBottom: '40px'
                    }}>
               
                    </div>

                    {/* Текст загадки */}
                    <div style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      padding: '30px 0'
                    }}>
                      <p style={{
                        margin: '20px',
                        fontSize: '2em', // Увеличенный шрифт
                        lineHeight: '1.8',
                        color: '#080808',
                        fontFamily: 'Georgia, serif',
                        fontWeight: '500',
                        textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
                      }}>
                        {riddles[currentRiddle]?.question || "Загадка не найдена"}
                      </p>
                    </div>

                    {/* Объяснение типа загадки */}
                    <div style={{
                      marginTop: '40px',
                      padding: '25px',
                      backgroundColor: 'rgba(245, 245, 220, 0.9)',
                      borderRadius: '10px',
                      border: '3px solid #DEB887'
                    }}>
                      <p style={{
                        margin: 0,
                        fontSize: '1.5em', // Увеличенный шрифт
                        color: '#551717',
                        fontStyle: 'italic',
                        textAlign: 'center',
                        lineHeight: '1.5'
                      }}>
                        {riddles[currentRiddle]?.explanation || ""}
                      </p>
                    </div>
                  </div>
                  
                  {/* СЛЕДУЮЩАЯ СТРАНИЦА (видна при перелистывании) */}
                  <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderRadius: '30px 15px 15px 30px',
                    boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
                    background: `url(${bookPage}) center/cover no-repeat`,
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '80px 60px'
                  }}>
                    <div style={{
                      textAlign: 'center'
                    }}>
                      <p style={{
                        fontSize: '2.2em', // Увеличенный шрифт
                        color: '#2F4F4F',
                        fontFamily: 'Georgia, serif',
                        fontStyle: 'italic',
                        textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
                      }}>
                        Переходим к следующей загадке...
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
            
            </div>

            {/* ТАБЛИЦА ОТВЕТОВ СПРАВА - растянута на всю высоту */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              height: '100%',
              minHeight: '800px'
            }}>
              <div style={{
                marginBottom: '30px',
                textAlign: 'center'
              }}>
      
              </div>

              <div style={{ 
                fontSize: '1.8em',
                flex: 1,
                display: 'flex',
                flexDirection: 'column'
              }}>
                <table style={{ 
                  borderCollapse: 'collapse', 
                  width: '100%', 
                  tableLayout: 'fixed',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                  flex: 1
                }}>
                  <tbody>
                    {tableGrid.map((row, rowIndex) => (
                      <tr key={rowIndex} style={{ height: '55px' }}>
                        {row.map((cell, colIndex) => {
                          if (cell === 'occupied') {
                            return null;
                          } else if (cell) {
                            return (
                              <td
                                key={`${rowIndex}-${colIndex}`}
                                colSpan={cell.span || 1}
                                style={{
                                  padding: '10px',
                                  position: 'relative',
                                  textAlign: 'center',
                                  width: `${100 / cols}%`
                               
                                }}
                              >
                                <a
                                  href="#"
                                  className={`table-link ${selectedLink === cell.index ? (cell.isCorrect ? 'correct' : 'incorrect') : ''}`}
                                  onClick={() => handleLinkClick(cell.index, cell.isCorrect)}
                                  style={{
                                    display: 'block',
                                    padding: '15px 10px',
                                    textDecoration: 'none',
                                    fontWeight: 'bold',
                                    borderRadius: '10px',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    pointerEvents: showOptions && !isProcessing ? 'auto' : 'none',
                                    opacity: showOptions && !isProcessing ? 1 : 0.6,
                                    backgroundColor: selectedLink === cell.index 
                                      ? (cell.isCorrect ? '#4CAF50' : '#f44336') 
                                      : '#f8f9fa',
                                    border: selectedLink === cell.index 
                                      ? (cell.isCorrect ? '4px solid #2E7D32' : '4px solid #C62828') 
                                      : '3px solid #8B4513',
                                    color: selectedLink === cell.index 
                                      ? 'white' 
                                      : '#2F4F4F',
                                    transition: 'all 0.3s ease',
                                    fontSize: '1.2em',
                                    cursor: showOptions && !isProcessing ? 'pointer' : 'default'
                                  }}
                                >
                                  {cell.text}
                                </a>
                              </td>
                            );
                          } else {
                            return (
                              <td
                                key={`${rowIndex}-${colIndex}`}
                                style={{
                                  padding: '10px',
                                  width: `${100 / cols}%`
                             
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

              {/* Счетчик очков внизу таблицы */}
             
            </div>
          </main>
        </>
      )}
      
      <Footer2 />
      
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
          
          @keyframes flip {
            0% {
              transform: rotateY(0deg);
            }
            100% {
              transform: rotateY(-180deg);
            }
          }
          
          .table-link {
            animation: fall 0.5s ease-in-out;
          }
          
          .book-container.flipping .book {
            animation: flip 0.6s ease-in-out;
          }
          
          .table-link:hover {
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
            background-color: #e9d8b9 !important;
            color: #8B0000 !important;
          }
        `}
      </style>
    </div>
  );
};

export default Quiz_8;
// import React, { useState, useEffect } from 'react';
// import Header from './Header';
// import Footer2 from './Footer2';
// import ImageWithCaption from './text/ImageWithCaption';
// import '../assets/styles/ImageStack.css';
// import '../assets/styles/Games.css'; 
// import '../assets/styles/size_img.css'; 
// import '../assets/styles/font.css'; 

// import unit1 from '../assets/img/icons_1/elem1.png';
// import unit2 from '../assets/img/icons_1/elem.png';
// import unit4 from '../assets/img/icons_1/elem5_left.png'; 
// import unit5 from '../assets/img/icons_1/elem5_right.png'; 
// import exampleImage from '../assets/img/tit/draw1.png';
// import exampleImage2 from '../assets/img/tit/fon444.jpg';

// // Импортируем изображения для книги
// import bookCover from '../assets/img/books/book_page.webp';
// import bookPage from '../assets/img/books/book_page.webp'; // единый фон страницы

// const Quiz_8 = () => {
//   // ========== СОСТОЯНИЯ КОМПОНЕНТА ==========
//   const [selectedLink, setSelectedLink] = useState(null);
//   const [currentRiddle, setCurrentRiddle] = useState(0);
//   const [score, setScore] = useState(0);
//   const [showOptions, setShowOptions] = useState(false);
//   const [gameStarted, setGameStarted] = useState(false);
//   const [gameFinished, setGameFinished] = useState(false);
//   const [isBookFlipping, setIsBookFlipping] = useState(false);

//   // ========== ДАННЫЕ ДЛЯ ФУТЕРА ==========
//   const leftFooterLinks = [
//     { href: "/Games", img: unit4, className: 'hand_left' }
//   ];
//   const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
//   const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

//   // ========== МАССИВ ЗАГАДОК РАЗНЫХ ТИПОВ ==========
//   const riddles = [
//     { 
//       type: "Шарада",
//       question: "В Латинской азбуке вы первое найдете; Печальной птицы то однообразный крик; Та птица не сова, не филин, не кулик. Второе же везде, в какой лишь дом войдете; А целое мое… взгляните вы на храм – И голову ломать не нужно будет вам",
//       explanation: "Шарада - это загадка, в которой загаданное слово делится на части, и каждая часть представляет собой отдельное слово.",
//       correctAnswerIndex: 0 // "Купол"
//     },
//     { 
//       type: "Омоним",
//       question: "Бываю у плаща, бываю у руки, Бываю костяная, Серебряная, золотая, Щетинная простая. Я штучка небольшая, Но без меня нельзя сжать кулаки.",
//       explanation: "Омоним – загадка про многозначные слова",
//       correctAnswerIndex: 1 // "Кисть"
//     },
//     { 
//       type: "Логогриф",
//       question: "До облаков челом едва не досягая, И тень широкую в долинах расстилая, Красуюсь я в садах, в лесах. Отрежь мне голову – и я из исполина Свернусь я карликом ‒ не выше и аршина, И то взлелеянный на вспаханных браздах.",
//       explanation: "Логогриф – загадка, в которой новое слово образуется в результате прибавления или убавления одной буквы",
//       correctAnswerIndex: 2 // "клён"
//     },
//     { 
//       type: "Шарада-омоним",
//       question: "Ищите первое в предлогах вы, читатель! Последнее мое есть английский писатель; А целое в числе сухих плодов И между русских городов.",
//       explanation: "Комбинированная загадка, сочетающая особенности шарады и омонима",
//       correctAnswerIndex: 3 // "Изюм"
//     },
//     { 
//       type: "Шарада",
//       question: "Слог первый мы в домах встречаем. Второй же любит волк давить. А в целом мы народ встречаем; России он любил вредить; Он от татар имел происхожденье, губил граждан и грабил их именье, Был лют, как дикий печенег, любил войну и буйный свой набег.",
//       explanation: "Историческая шарада про кочевой народ",
//       correctAnswerIndex: 4 // "Половцы"
//     },
//     { 
//       type: "Шарада",
//       question: "В предлогах первое ищите; второе можете пропеть, или сыграть; А целое, хотя не кресло, не кровать, однако же на нем удобно отдыхать. Теперь порядок мой перемените и стихотворицу лет древних назовите. Несчастная в любви, счастливая в стихах, Она жизнь бурную окончила в волнах.",
//       explanation: "Шарада с дополнительным заданием на анаграмму",
//       correctAnswerIndex: 5 // "Софа"
//     },
//     { 
//       type: "Шарада",
//       question: "Начало в букваре; Конец – река, в стране угрюмой и холодной, Не многолюдной, малоплодной; А целое в календаре.",
//       explanation: "Географическая шарада",
//       correctAnswerIndex: 6 // "Елена"
//     },
//     { 
//       type: "Шарада",
//       question: "На первом корабли товаром нагружают, Когда их морем плыть далеко отправляют. Второе – плаватель, который сохранен Небесной благостью для будущих племен; А целое в себе особу представляет, Которая людей бумагой измеряет.",
//       explanation: "Профессиональная шарада",
//       correctAnswerIndex: 7 // "Портной"
//     },
//     { 
//       type: "Анаграмма",
//       question: "Я возвышение земное, Отлогое, с кривизной, иль прямое; Но переставь меня – и дай Бог не носить: Затем, что головы тогда нельзя покрыть.",
//       explanation: "Анаграмма – загадка, в которой при перестановке слогов слово приобретает новое значение",
//       correctAnswerIndex: 8 // "Гора-рога"
//     }
//   ];

//   // ========== МАССИВ С ВАРИАНТАМИ ОТВЕТОВ ==========
//   const [links, setLinks] = useState([
//     { text: "Купол", isCorrect: false, row: 1, col: 7, span: 2 },
//     { text: "Кисть", isCorrect: false, row: 7, col: 0, span: 1 },
//     { text: "Клён", isCorrect: false, row: 0, col: 0, span: 1 },
//     { text: "Изюм", isCorrect: false, row: 6, col: 3, span: 1 },
//     { text: "Половцы", isCorrect: false, row: 7, col: 6, span: 2 },
//     { text: "Софа", isCorrect: false, row: 3, col: 5, span: 3 },
//     { text: "Елена", isCorrect: false, row: 0, col: 4, span: 2 },
//      { text: "Портной", isCorrect: false, row: 4, col: 1, span: 2 },
//     { text: "Гора-рога", isCorrect: false, row: 2, col: 2, span: 2 }
//   ]);

//   // ========== ОБНОВЛЕНИЕ ПРАВИЛЬНЫХ ОТВЕТОВ ПРИ СМЕНЕ ЗАГАДКИ ==========
//   useEffect(() => {
//     if (gameStarted && !gameFinished) {
//       const updatedLinks = links.map((link, index) => ({
//         ...link,
//         isCorrect: index === riddles[currentRiddle].correctAnswerIndex
//       }));
//       setLinks(updatedLinks);
//       setShowOptions(true);
//     }
//   }, [currentRiddle, gameStarted, gameFinished]);

//   // ========== АНИМАЦИЯ ПЕРЕЛИСТЫВАНИЯ КНИГИ ==========
//   const flipBookPage = () => {
//     setIsBookFlipping(true);
//     setTimeout(() => {
//       setIsBookFlipping(false);
//     }, 600);
//   };

//   // ========== ОБРАБОТЧИК ВЫБОРА ОТВЕТА ==========
//   const handleLinkClick = (index, isCorrect) => {
//     if (!showOptions || gameFinished) return;
    
//     setSelectedLink(index);
    
//     if (isCorrect) {
//       setScore(prev => prev + 1);
//     }
    
//     // Запускаем анимацию перелистывания книги
//     flipBookPage();
    
//     setTimeout(() => {
//       if (currentRiddle < riddles.length - 1) {
//         setCurrentRiddle(prev => prev + 1);
//         setSelectedLink(null);
//       } else {
//         setGameFinished(true);
//       }
//     }, 1000);
//   };

//   // ========== ЗАПУСК ИГРЫ ==========
//   const startGame = () => {
//     setGameStarted(true);
//     setGameFinished(false);
//     setCurrentRiddle(0);
//     setScore(0);
//     setSelectedLink(null);
//     setShowOptions(true);
//   };

//   // ========== СОЗДАНИЕ ТАБЛИЦЫ ==========
//   const rows = 15;
//   const cols = 8;
//   const tableGrid = Array(rows).fill().map(() => Array(cols).fill(null));

//   links.forEach((link, index) => {
//     if (link.row < rows && link.col < cols) {
//       tableGrid[link.row][link.col] = { ...link, index };
      
//       for (let i = 1; i < link.span; i++) {
//         if (link.col + i < cols) {
//           tableGrid[link.row][link.col + i] = 'occupied';
//         }
//       }
//     }
//   });

//   // ========== РЕНДЕРИНГ КОМПОНЕНТА ==========
//   return (
//     <div className="container">
//       <Header title={gameStarted && !gameFinished ? riddles[currentRiddle].type : "ШАРАДЫ"}/>
      
//       {!gameStarted ? (
//         // ========== ЭКРАН НАЧАЛА ИГРЫ ==========
//         <div style={{ 
//           display: 'flex', 
//           flexDirection: 'column', 
//           alignItems: 'center', 
//           justifyContent: 'center',
//           height: '60vh',
//           textAlign: 'center'
//         }}>
//           <h1 style={{ fontSize: '3.5em', marginBottom: '30px' }}>Отгадай шарады!</h1>
//           <p style={{ fontSize: '1.5em', maxWidth: '800px', marginBottom: '50px' }}>
//             В этой игре тебя ждут различные виды словесных головоломок: шарады, логогрифы и другие. 
//             Читай внимательно условия и выбирай правильный ответ из таблицы!
//           </p>
//           <button 
//             onClick={startGame}
//             style={{
//               borderRadius: '12px',
//               border: '3px outset #888',
//               padding: '15px 30px',
//               color: '#eee',
//               textTransform: 'uppercase',
//               letterSpacing: '4px',
//               boxShadow: '0 0 10px rgba(0, 0, 0, 1)',
//               fontFamily: 'verdana',
//               fontSize: '28px',
//               fontWeight: 'bolder',
//               textDecoration: 'none',
//               background: 'linear-gradient(160deg, #750a0a, #380303)',
//               textShadow: '0px 0px 2px rgba(0, 0, 0, .5)',
//               transition: '0.2s',
//               cursor: 'pointer'
//             }}
//           >
//             НАЧАТЬ ИГРУ
//           </button>
//         </div>
//       ) : gameFinished ? (
//         // ========== ЭКРАН ЗАВЕРШЕНИЯ ИГРЫ ==========
//         <div style={{ 
//           display: 'flex', 
//           flexDirection: 'column', 
//           alignItems: 'center', 
//           justifyContent: 'center',
//           height: '60vh',
//           textAlign: 'center'
//         }}>
//           <h1 style={{ fontSize: '3.5em', marginBottom: '30px' }}>Игра завершена!</h1>
//           <h2 style={{ fontSize: '2.5em', marginBottom: '50px' }}>
//             Правильных ответов: {score} из {riddles.length}
//           </h2>
//           <button 
//             onClick={startGame}
//             style={{
//               borderRadius: '12px',
//               border: '3px outset #888',
//               padding: '15px 30px',
//               color: '#eee',
//               textTransform: 'uppercase',
//               letterSpacing: '4px',
//               boxShadow: '0 0 10px rgba(0, 0, 0, 1)',
//               fontFamily: 'verdana',
//               fontSize: '28px',
//               fontWeight: 'bolder',
//               textDecoration: 'none',
//               background: 'linear-gradient(160deg, #750a0a, #380303)',
//               textShadow: '0px 0px 2px rgba(0, 0, 0, .5)',
//               transition: '0.2s',
//               cursor: 'pointer'
//             }}
//           >
//             Играть снова
//           </button>
//         </div>
//       ) : (
//         // ========== ИГРОВОЙ ЭКРАН ==========
//         <>
//           <main className="main" style={{
//             display: 'grid',
//             gridTemplateColumns: '700px 1fr', // Большая книга слева, таблица справа
//             gap: '40px',
//             padding: '20px',
//             boxSizing: 'border-box',
//             alignItems: 'start',
//             minHeight: '70vh'
//           }}>
//             {/* БОЛЬШАЯ КНИГА СЛЕВА С ТЕКСТОМ ЗАГАДКИ */}
//             <div style={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               justifyContent: 'center',
//               position: 'relative'
//             }}>
//               <div 
//                 className={`book-container ${isBookFlipping ? 'flipping' : ''}`}
//                 style={{
//                   width: '650px', // Увеличенный размер книги
//                   height: '750px', // Увеличенный размер книги
//                   position: 'relative',
//                   perspective: '1200px'
//                 }}
//               >
//                 <div 
//                   className="book"
//                   style={{
//                     width: '100%',
//                     height: '100%',
//                     position: 'relative',
//                     transformStyle: 'preserve-3d',
//                     transition: isBookFlipping ? 'transform 0.6s ease-in-out' : 'none',
//                     transform: isBookFlipping ? 'rotateY(-180deg)' : 'rotateY(0deg)'
//                   }}
//                 >
//                   {/* ТЕКУЩАЯ СТРАНИЦА С ЗАГАДКОЙ */}
//                   <div style={{
//                     position: 'absolute',
//                     width: '100%',
//                     height: '100%',
//                     backfaceVisibility: 'hidden',
//                     borderRadius: '15px 30px 30px 15px',
//                     boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
//                     background: `url(${bookPage}) center/cover no-repeat`,
//                     // border: '15px solid #8B4513',
//                     boxSizing: 'border-box',
//                     // padding: '80px 60px', // Увеличенные отступы
//                     display: 'flex',
//                     flexDirection: 'column',
//                     justifyContent: 'space-between'
//                   }}>
//                     {/* Заголовок типа загадки */}
//                     <div style={{
//                       textAlign: 'center',
//                       marginBottom: '40px'
//                     }}>
               
//                     </div>

//                     {/* Текст загадки */}
//                     <div style={{
//                       flex: 1,
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       textAlign: 'center',
//                       padding: '30px 0'
//                     }}>
//                       <p style={{
//                         margin: '20px',
//                         fontSize: '2em', // Увеличенный шрифт
//                         lineHeight: '1.8',
//                         color: '#080808',
//                         fontFamily: 'Georgia, serif',
//                         fontWeight: '500',
//                         textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
//                       }}>
//                         {riddles[currentRiddle].question}
//                       </p>
//                     </div>

//                     {/* Объяснение типа загадки */}
//                     <div style={{
//                       marginTop: '40px',
//                       padding: '25px',
//                       backgroundColor: 'rgba(245, 245, 220, 0.9)',
//                       borderRadius: '10px',
//                       border: '3px solid #DEB887'
//                     }}>
//                       <p style={{
//                         margin: 0,
//                         fontSize: '1.5em', // Увеличенный шрифт
//                         color: '#556B2F',
//                         fontStyle: 'italic',
//                         textAlign: 'center',
//                         lineHeight: '1.5'
//                       }}>
//                         {riddles[currentRiddle].explanation}
//                       </p>
//                     </div>
//                   </div>
                  
//                   {/* СЛЕДУЮЩАЯ СТРАНИЦА (видна при перелистывании) */}
//                   <div style={{
//                     position: 'absolute',
//                     width: '100%',
//                     height: '100%',
//                     backfaceVisibility: 'hidden',
//                     transform: 'rotateY(180deg)',
//                     borderRadius: '30px 15px 15px 30px',
//                     boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
//                     background: `url(${bookPage}) center/cover no-repeat`,
//                     // border: '15px solid #8B4513',
//                     boxSizing: 'border-box',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     padding: '80px 60px'
//                   }}>
//                     <div style={{
//                       textAlign: 'center'
//                     }}>
//                       <p style={{
//                         fontSize: '2.2em', // Увеличенный шрифт
//                         color: '#2F4F4F',
//                         fontFamily: 'Georgia, serif',
//                         fontStyle: 'italic',
//                         textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
//                       }}>
//                         Переходим к следующей загадке...
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
              
            
//             </div>

//             {/* ТАБЛИЦА ОТВЕТОВ СПРАВА - растянута на всю высоту */}
//             <div style={{ 
//               display: 'flex', 
//               flexDirection: 'column',
//               height: '100%',
//               minHeight: '800px'
//             }}>
//               <div style={{
//                 marginBottom: '30px',
//                 textAlign: 'center'
//               }}>
      
//               </div>

//               <div style={{ 
//                 fontSize: '1.8em',
//                 flex: 1,
//                 display: 'flex',
//                 flexDirection: 'column'
//               }}>
//                 <table style={{ 
//                   borderCollapse: 'collapse', 
//                   width: '100%', 
//                   tableLayout: 'fixed',
//                   borderRadius: '15px',
//                   overflow: 'hidden',
//                   boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
//                   flex: 1
//                 }}>
//                   <tbody>
//                     {tableGrid.map((row, rowIndex) => (
//                       <tr key={rowIndex} style={{ height: '55px' }}>
//                         {row.map((cell, colIndex) => {
//                           if (cell === 'occupied') {
//                             return null;
//                           } else if (cell) {
//                             return (
//                               <td
//                                 key={`${rowIndex}-${colIndex}`}
//                                 colSpan={cell.span || 1}
//                                 style={{
//                                   padding: '10px',
//                                   position: 'relative',
//                                   textAlign: 'center',
//                                   width: `${100 / cols}%`
                               
//                                 }}
//                               >
//                                 <a
//                                   href="#"
//                                   className={`table-link ${selectedLink === cell.index ? (cell.isCorrect ? 'correct' : 'incorrect') : ''}`}
//                                   onClick={() => handleLinkClick(cell.index, cell.isCorrect)}
//                                   style={{
//                                     display: 'block',
//                                     padding: '15px 10px',
//                                     textDecoration: 'none',
//                                     fontWeight: 'bold',
//                                     borderRadius: '10px',
//                                     whiteSpace: 'nowrap',
//                                     overflow: 'hidden',
//                                     textOverflow: 'ellipsis',
//                                     pointerEvents: showOptions ? 'auto' : 'none',
//                                     opacity: showOptions ? 1 : 0.6,
//                                     backgroundColor: selectedLink === cell.index 
//                                       ? (cell.isCorrect ? '#4CAF50' : '#f44336') 
//                                       : '#f8f9fa',
//                                     border: selectedLink === cell.index 
//                                       ? (cell.isCorrect ? '4px solid #2E7D32' : '4px solid #C62828') 
//                                       : '3px solid #8B4513',
//                                     color: selectedLink === cell.index 
//                                       ? 'white' 
//                                       : '#2F4F4F',
//                                     transition: 'all 0.3s ease',
//                                     fontSize: '1.2em'
//                                   }}
//                                 >
//                                   {cell.text}
//                                 </a>
//                               </td>
//                             );
//                           } else {
//                             return (
//                               <td
//                                 key={`${rowIndex}-${colIndex}`}
//                                 style={{
//                                   padding: '10px',
//                                   width: `${100 / cols}%`
                             
//                                 }}
//                               ></td>
//                             );
//                           }
//                         })}
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Счетчик очков внизу таблицы */}
//               <div style={{
//                 marginTop: '30px',
//                 textAlign: 'center',
//                 fontSize: '1.8em',
//                 fontWeight: 'bold',
//                 color: '#8B0000',
//                 backgroundColor: '#FFEBCD',
//                 padding: '20px 35px',
//                 borderRadius: '15px',
//                 border: '4px solid #8B4513'
//               }}>
//                 Правильных ответов: {score} из {currentRiddle}
//               </div>
//             </div>
//           </main>
//         </>
//       )}
      
//       <Footer2 />
      
//       <style>
//         {`
//           @keyframes fall {
//             0% {
//               transform: translateY(-100px) rotate(-45deg);
//               opacity: 0;
//             }
//             100% {
//               transform: translateY(0) rotate(0deg);
//               opacity: 1;
//             }
//           }
          
//           @keyframes flip {
//             0% {
//               transform: rotateY(0deg);
//             }
//             100% {
//               transform: rotateY(-180deg);
//             }
//           }
          
//           .table-link {
//             animation: fall 0.5s ease-in-out;
//           }
          
//           .book-container.flipping .book {
//             animation: flip 0.6s ease-in-out;
//           }
          
//           .table-link:hover {
//             transform: translateY(-3px) scale(1.05);
//             box-shadow: 0 8px 20px rgba(0,0,0,0.3);
//             background-color: #e9d8b9 !important;
//             color: #8B0000 !important;
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default Quiz_8;
// import React, { useState, useEffect } from 'react';
// import Header from './Header';
// // import Footer from './footers/Footer1';
// import Footer2 from './Footer2';
// import ImageWithCaption from './text/ImageWithCaption';
// import '../assets/styles/ImageStack.css';
// import '../assets/styles/Games.css'; 
// import '../assets/styles/size_img.css'; 
// import '../assets/styles/font.css'; 

// import unit1 from '../assets/img/icons_1/elem1.png';
// import unit2 from '../assets/img/icons_1/elem.png';
// import unit4 from '../assets/img/icons_1/elem5_left.png'; 
// import unit5 from '../assets/img/icons_1/elem5_right.png'; 
// import exampleImage from '../assets/img/tit/draw1.png';
// import exampleImage2 from '../assets/img/tit/fon444.jpg';
// const Quiz_8 = () => {
//   // ========== СОСТОЯНИЯ КОМПОНЕНТА ==========
//   const [selectedLink, setSelectedLink] = useState(null);
//   const [currentRiddle, setCurrentRiddle] = useState(0);
//   const [score, setScore] = useState(0);
//   const [displayedRiddle, setDisplayedRiddle] = useState('');
//   const [displayedExplanation, setDisplayedExplanation] = useState('');
//   const [showOptions, setShowOptions] = useState(false);
//   const [gameStarted, setGameStarted] = useState(false);
//   const [gameFinished, setGameFinished] = useState(false);

//   // ========== ДАННЫЕ ДЛЯ ФУТЕРА ==========
//   const leftFooterLinks = [
//     { href: "/Games", img: unit4, className: 'hand_left' }
//   ];
//   const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
//   const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

//   // ========== МАССИВ ЗАГАДОК РАЗНЫХ ТИПОВ ==========
//   const riddles = [
//     { 
//       type: "Шарада",
//       question: "   В Латинской азбуке вы первое найдете; Печальной птицы то однообразный крик; Та птица не сова, не филин, не кулик. Второе же везде, в какой лишь дом войдете; А целое мое… взгляните вы на храм – И голову ломать не нужно будет вам                                              ",
//       explanation: "     Шарада - это загадка, в которой загаданное слово делится на части, и каждая часть представляет собой отдельное слово.                                ",
//       correctAnswerIndex: 5 // "Купол"
//     },
//     { 
//       type: "Омоним",
//       question: "  Бываю у плаща, бываю у руки, Бываю костяная, Серебряная, золотая, Щетинная простая. Я штучка небольшая, Но без меня нельзя сжать кулаки.                      ",
//       explanation: "    Омоним – загадка про многозначные слова                         ",
//       correctAnswerIndex: 6 // "Капля"
//     },
//     { 
//       type: "   Логогриф",
//       question: "     До облаков челом едва не досягая, И тень широкую в долинах расстилая, Красуюсь я в садах, в лесах. Отрежь мне голову – и я из исполина Свернусь я карликом ‒ не выше и аршина, И то взлелеянный на вспаханных браздах.                      ",
//       explanation: "Логогриф – загадка, в которой новое слово образуется в результате прибавления или убавления одной буквы                         ",
//       correctAnswerIndex: 0 // "Капля"
//     },
//     { 
//       type: "Шарада-омоним",
//       question: "    Ищите первое в предлогах вы, читатель!Последнее мое есть английский писатель; А целое в числе сухих плодов И между русских городов.                      ",
//       explanation: "",
//       correctAnswerIndex: 3 // "Капля"
//     },
//     { 
//       type: "Шарада",
//       question: "     Слог первый мы в домах встречаем. Второй же любит волк давить. А в целом мы народ встречаем; России он любил вредить;Он от татар имел происхожденье, губил граждан и грабил их именье, Был лют, как дикий печенег, любил войну и буйный свой набег.                      ",
//       explanation: "",
//       correctAnswerIndex: 9// "Капля"
//     },
//     { 
//       type: "Шарада",
//       question: "    В предлогах первое ищите; второе можете пропеть, или сыграть; А целое, хотя не кресло, не кровать, однако же на нем удобно отдыхать. Теперь порядок мой перемените и стихотворицу лет древних назовите. Несчастная в любви, счастливая в стихах, Она жизнь бурную окончила в волнах.                      ",
//       explanation: "",
//       correctAnswerIndex: 8 // "Капля"
//     },
//     { 
//       type: "Шарада",
//       question: "    Начало в букваре; Конец – река, в стране угрюмой и холодной, Не многолюдной, малоплодной; А целое в календаре.                      ",
//       explanation: "",
//       correctAnswerIndex: 4 // "Капля"
//     },
//     { 
//       type: "Шарада",
//       question: "     На первом корабли товаром нагружают, Когда их морем плыть далеко отправляют. Второе – плаватель, который сохранен Небесной благостью для будущих племен; А целое в себе особу представляет, Которая людей бумагой измеряет.                      ",
//       explanation: "",
//       correctAnswerIndex: 7 // "Капля"
//     },
//     { 
//       type: "Анаграмма",
//       question: "     Я возвышение земное, Отлогое, с кривизной, иль прямое; Но переставь меня – и дай Бог не носить: Затем, что головы тогда нельзя покрыть.                      ",
//       explanation: "   Анаграмма – загадка, в которой при перестановке слогов слово приобретает новое значение",
//       correctAnswerIndex: 11 // "Капля"
//     }
//     // Добавьте другие загадки по аналогии
//   ];

//   // ========== МАССИВ С ВАРИАНТАМИ ОТВЕТОВ ==========
//   const [links, setLinks] = useState([
//     { text: "Клён", isCorrect: false, row: 0, col: 0, span: 1 },
//     { text: "", isCorrect: false, row: 2, col: 2, span: 2 },
//     { text: "", isCorrect: false, row: 4, col: 1, span: 2 },
//     { text: "Изюм", isCorrect: false, row: 6, col: 3, span: 1 },
//     { text: "Елена", isCorrect: false, row: 0, col: 4, span: 2 },
//     { text: "Купол", isCorrect: false, row: 1, col: 7, span: 2 },
//     { text: "Кисть", isCorrect: false, row: 9, col: 1, span: 2 },
//     { text: "Портной", isCorrect: false, row: 11, col: 3, span: 2 },
//     { text: "Софа", isCorrect: false, row: 3, col: 5, span: 3 },
//     { text: "Половцы", isCorrect: false, row: 7, col: 6, span: 2 },
//     { text: "", isCorrect: false, row: 7, col: 0, span: 1 },
//     { text: "Гора-рога", isCorrect: false, row: 12, col: 0, span: 3 },
//     { text: "", isCorrect: false, row: 14, col: 2, span: 3 },
//     { text: "", isCorrect: false, row: 13, col: 4, span: 4 },
//   ]);

//   // ========== ОБНОВЛЕНИЕ ПРАВИЛЬНЫХ ОТВЕТОВ ПРИ СМЕНЕ ЗАГАДКИ ==========
//   useEffect(() => {
//     if (gameStarted && !gameFinished) {
//       const updatedLinks = links.map((link, index) => ({
//         ...link,
//         isCorrect: index === riddles[currentRiddle].correctAnswerIndex
//       }));
//       setLinks(updatedLinks);
//     }
//   }, [currentRiddle, gameStarted, gameFinished]);

//   // ========== АНИМАЦИЯ ПОЯВЛЕНИЯ ТЕКСТА ЗАГАДКИ ==========
//   useEffect(() => {
//     if (gameStarted && currentRiddle < riddles.length && !gameFinished) {
//       setDisplayedRiddle('');
//       setDisplayedExplanation('');
//       setShowOptions(false);
//       setSelectedLink(null);
      
//       const text = riddles[currentRiddle].question;
//       let i = 0;
      
//       const interval = setInterval(() => {
//         if (i < text.length) {
//           setDisplayedRiddle(prev => prev + text.charAt(i));
//           i++;
//         } else {
//           clearInterval(interval);
          
//           // После показа загадки показываем объяснение типа
//           const explanation = riddles[currentRiddle].explanation;
//           let j = 0;
          
//           const explanationInterval = setInterval(() => {
//             if (j < explanation.length) {
//               setDisplayedExplanation(prev => prev + explanation.charAt(j));
//               j++;
//             } else {
//               clearInterval(explanationInterval);
//               setShowOptions(true);
//             }
//           }, 30);
//         }
//       }, 50);
      
//       return () => clearInterval(interval);
//     }
//   }, [currentRiddle, gameStarted, gameFinished]);

//   // ========== ОБРАБОТЧИК ВЫБОРА ОТВЕТА ==========
//   const handleLinkClick = (index, isCorrect) => {
//     if (!showOptions || gameFinished) return;
    
//     setSelectedLink(index);
    
//     if (isCorrect) {
//       setScore(prev => prev + 1);
//     }
    
//     setTimeout(() => {
//       if (currentRiddle < riddles.length - 1) {
//         setCurrentRiddle(prev => prev + 1);
//       } else {
//         setGameFinished(true);
//       }
//     }, 1000);
//   };

//   // ========== ЗАПУСК ИГРЫ ==========
//   const startGame = () => {
//     setGameStarted(true);
//     setGameFinished(false);
//     setCurrentRiddle(0);
//     setScore(0);
//     setSelectedLink(null);
//   };

//   // ========== СОЗДАНИЕ ТАБЛИЦЫ ==========
//   const rows = 15;
//   const cols = 8;
//   const tableGrid = Array(rows).fill().map(() => Array(cols).fill(null));

//   links.forEach((link, index) => {
//     if (link.row < rows && link.col < cols) {
//       tableGrid[link.row][link.col] = { ...link, index };
      
//       for (let i = 1; i < link.span; i++) {
//         if (link.col + i < cols) {
//           tableGrid[link.row][link.col + i] = 'occupied';
//         }
//       }
//     }
//   });

//   // ========== РЕНДЕРИНГ КОМПОНЕНТА ==========
//   return (
//     <div className="container">
//       <Header title={gameStarted && !gameFinished ? riddles[currentRiddle].type : "ШАРАДЫ"}/>
      
//       {!gameStarted ? (
//         // ========== ЭКРАН НАЧАЛА ИГРЫ ==========
//         <div style={{ 
//           display: 'flex', 
//           flexDirection: 'column', 
//           alignItems: 'center', 
//           justifyContent: 'center',
//           height: '60vh',
//           textAlign: 'center'
//         }}>
//           <h1 style={{ fontSize: '3.5em', marginBottom: '30px' }}>Отгадай шарады!</h1>
//           <p style={{ fontSize: '1.5em', maxWidth: '800px', marginBottom: '50px' }}>
//             В этой игре тебя ждут различные виды словесных головоломок: шарады, логогрифы и другие. 
//             Читай внимательно условия и выбирай правильный ответ из таблицы!
//           </p>
//           <button 
//             onClick={startGame}
//             style={{
//               borderRadius: '12px',
//               border: '3px outset #888',
//               padding: '15px 30px',
//               color: '#eee',
//               textTransform: 'uppercase',
//               letterSpacing: '4px',
//               boxShadow: '0 0 10px rgba(0, 0, 0, 1)',
//               fontFamily: 'verdana',
//               fontSize: '28px',
//               fontWeight: 'bolder',
//               textDecoration: 'none',
//               background: 'linear-gradient(160deg, #750a0a, #380303)',
//               textShadow: '0px 0px 2px rgba(0, 0, 0, .5)',
//               transition: '0.2s',
//               cursor: 'pointer'
//             }}
//           >
//             НАЧАТЬ ИГРУ
//           </button>
//         </div>
//       ) : gameFinished ? (
//         // ========== ЭКРАН ЗАВЕРШЕНИЯ ИГРЫ ==========
//         <div style={{ 
//           display: 'flex', 
//           flexDirection: 'column', 
//           alignItems: 'center', 
//           justifyContent: 'center',
//           height: '60vh',
//           textAlign: 'center'
//         }}>
//           <h1 style={{ fontSize: '3.5em', marginBottom: '30px' }}>Игра завершена!</h1>
//           <h2 style={{ fontSize: '2.5em', marginBottom: '50px' }}>
//             Ваш счет: {score} / {riddles.length}
//           </h2>
//           <button 
//             onClick={startGame}
//             style={{
//               borderRadius: '12px',
//               border: '3px outset #888',
//               padding: '15px 30px',
//               color: '#eee',
//               textTransform: 'uppercase',
//               letterSpacing: '4px',
//               boxShadow: '0 0 10px rgba(0, 0, 0, 1)',
//               fontFamily: 'verdana',
//               fontSize: '28px',
//               fontWeight: 'bolder',
//               textDecoration: 'none',
//               background: 'linear-gradient(160deg, #750a0a, #380303)',
//               textShadow: '0px 0px 2px rgba(0, 0, 0, .5)',
//               transition: '0.2s',
//               cursor: 'pointer'
//             }}
//           >
//             Играть снова
//           </button>
//         </div>
//       ) : (
//         // ========== ИГРОВОЙ ЭКРАН ==========
//         <>
//           <main className="main" style={{
//             display: 'grid',
//             gridTemplateColumns: '1fr 1fr 2fr',
//             gap: '20px',
//             padding: '20px',
//             boxSizing: 'border-box'
//           }}>
//             <div>
//               <ImageWithCaption
//                 src={exampleImage}
//                 caption={null}
//               />
//             </div>
//             <div>
//               <div style={{ 
//               backgroundImage: `url(${exampleImage2})`,
//               height: '100%',
//               textAlign: 'center',
//               backgroundSize: 'cover', // растягиваем изображение на весь div
//               backgroundPosition: 'center', // центрируем изображение
//               backgroundRepeat: 'no-repeat', // запрещаем повторение
//                 padding: '15px', 
//                 borderRadius: '8px',
//                 marginBottom: '15px'
//               }}>
             
//                 <p style={{fontSize: '1.6em', minHeight: '120px', width: '280px', marginLeft: '40px', color: 'black' }}>{displayedRiddle}</p>
//               </div>
//               <div style={{ 
               
//                 padding: '15px', 
//                 borderRadius: '8px',
//                 fontSize: '1em'
//               }}>
//                 <p>{displayedExplanation}</p>
//               </div>
//             </div>
//             <div style={{ 
//               display: 'flex', 
//               fontSize: '1.6em',
//               flexDirection: 'column', 
//               alignItems: 'center',
//               maxHeight: '700px'
//               // overflow: 'auto'
//             }}>
//               <table style={{ 
//                 borderCollapse: 'collapse', 
//                 width: '100%', 
//                 tableLayout: 'fixed'
//               }}>
//                 <tbody>
//                   {tableGrid.map((row, rowIndex) => (
//                     <tr key={rowIndex} style={{ height: '40px' }}>
//                       {row.map((cell, colIndex) => {
//                         if (cell === 'occupied') {
//                           return null;
//                         } else if (cell) {
//                           return (
//                             <td
//                               key={`${rowIndex}-${colIndex}`}
//                               colSpan={cell.span || 1}
//                               style={{
//                                 padding: '5px',
//                                 position: 'relative',
                                  
//                                 textAlign: 'center',
//                                 width: `${100 / cols}%`,
//                               }}
//                             >
//                               <a
//                                 href="#"
//                                 className={`table-link ${selectedLink === cell.index ? (cell.isCorrect ? 'correct' : 'incorrect') : ''}`}
//                                 onClick={() => handleLinkClick(cell.index, cell.isCorrect)}
//                                 style={{
//                                   display: 'block',
//                                   padding: '8px',
//                                   textDecoration: 'none',
                              
//                                   fontWeight: 'bold',
//                                   borderRadius: '5px',
                                
//                                   whiteSpace: 'nowrap',
//                                   overflow: 'hidden',
//                                   textOverflow: 'ellipsis',
//                                   pointerEvents: showOptions ? 'auto' : 'none',
//                                   opacity: showOptions ? 1 : 0.6,
//                                   backgroundColor: selectedLink === cell.index 
//                                     ? (cell.isCorrect ? '#17db76' : '') 
//                                     : '',
//                                   border: selectedLink === cell.index 
//                                     ? (cell.isCorrect ? '2px solid #267c32' : '2px solid #ee0909') 
//                                     : ''
//                                 }}
//                               >
//                                 {cell.text}
//                               </a>
//                             </td>
//                           );
//                         } else {
//                           return (
//                             <td
//                               key={`${rowIndex}-${colIndex}`}
//                               style={{
//                                 padding: '5px',
                                
//                                 width: `${100 / cols}%`,
//                               }}
//                             ></td>
//                           );
//                         }
//                       })}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </main>
//         </>
//       )}
      
//       {/* <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> */}
//         <Footer2 />
//       <style>
//         {`
//           @keyframes fall {
//             0% {
//               transform: translateY(-100px) rotate(-45deg);
//               opacity: 0;
//             }
//             100% {
//               transform: translateY(0) rotate(0deg);
//               opacity: 1;
//             }
//           }
//           .table-link {
//             animation: fall 0.5s ease-in-out;
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default Quiz_8;