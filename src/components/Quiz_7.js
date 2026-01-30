import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer2 from './Footer2';
import '../assets/styles/ImageStack.css';
import '../assets/styles/Games.css'; 
import '../assets/styles/size_img.css'; 
import '../assets/styles/font.css'; 

import unit1 from '../assets/img/icons_1/elem1.png';
import unit2 from '../assets/img/icons_1/elem.png';
import unit4 from '../assets/img/icons_1/elem5_left.png'; 
import unit5 from '../assets/img/icons_1/elem5_right.png'; 

// Импортируем изображения для книги
import bookPage from '../assets/img/books/book_page.webp';

const Quiz_7 = () => {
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
    { href: "/Quiz_6", img: unit4, className: 'hand_left' }
  ];
  const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
  const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

  // ========== МАССИВ ЗАГАДОК ==========
  const riddles = [
    { 
      question: "Стучит, гремит, вертится, Никого не боится; Ходит весь век, Но не человек.", 
      explanation: "Эта загадка описывает механизм, который отсчитывает время",
      correctAnswerIndex: 2 // "Время"
    },
    { 
      question: "Ввечеру умирает, а поутру оживает.", 
      explanation: "Это происходит каждый день в природе",
      correctAnswerIndex: 1 // "День"
    },
    { 
      question: "Хотя без меня весьма мало едят, но одну меня никогда.", 
      explanation: "Это приправа, которую всегда используют с другими продуктами",
      correctAnswerIndex: 12 // "Соль"
    },
    { 
      question: "Кто бы меня не увидел, всякой от меня прячется, хотя, впрочем, часто меня и видеть желают.", 
      explanation: "Это природное явление, которое может быть опасным",
      correctAnswerIndex: 4 // "дождь"
    },
    { 
      question: "Кого никто не видит, а всякой слышит?", 
      explanation: "Это можно услышать, но нельзя увидеть",
      correctAnswerIndex: 7 // "Гром"
    },
    { 
      question: "Я происхожу от животного, часто ты мною питаешься. Но, когда я себя пожираю: в то время свечу тебе.", 
      explanation: "Этот предмет используется для освещения",
      correctAnswerIndex: 9// "Свеча"
    },
    { 
      question: "От огня я происхожу, от огня и пропадаю.", 
      explanation: "Это полезное ископаемое, связанное с огнем",
      correctAnswerIndex: 0 // "Уголь"
    },
    { 
      question: "Хотя я ни зверь, ни птица, ни человек, но имею ноги, которые двигаются руками, и нет собрания, где бы я не занимал первого места.", 
      explanation: "Этот предмет мебели всегда важен",
      correctAnswerIndex: 10 // "стул"
    },
    { 
      question: "Бываю то мала, то велика и различного цвета; иногда кормят меня хорошо, а иногда весь день живу без пищи; иногда весьма любят меня, а иногда и смотреть не хотят. Ни крестьянин, ни царь без меня не может пробыть.", 
      explanation: "Печь",
      correctAnswerIndex: 3 // ""
    },
    { 
      question: "Ты низлагаешь нас с радостью, но мы притом страдаем не много; ибо вскоре опять поднимаешь. Наше падение составляет для тебя игру.", 
      explanation: "Это игра с падающими предметами",
      correctAnswerIndex: 14 // "Кегли"
    },
    { 
      question: "Происходит от живого; но не имеет жизни, однако, каждому может дать ответ.", 
      explanation: "Этот предмет используется для письма",
      correctAnswerIndex: 8 // "Перо"
    },
    { 
      question: "Что горит для правительства, торговли и общественной жизни?", 
      explanation: "Это материал для печатей",
      correctAnswerIndex: 13 // "Сургуч"
    },
    { 
      question: "Ни тело, ни дух, но крылья имею. Меня находят на небе и на земле. Разумному я делаю удовольствие, а глупому – скуку. Облегчаю и исцеляю всякую боль и утешаю печальное сердце. В скорости нет ничего подобного мне на свете. Скорее отгадывай меня, иначе, любезной мой, удалюсь.", 
      explanation: "Это духовная практика",
      correctAnswerIndex: 6 // "время"
    },
    { 
      question: "Снаружи я гладок, а внутри наполнен волосами; ни мускулов, ни костей не имею; но прыгаю высоко. Многие радуются и восхищаются, когда я проворно стремлюсь в воздух; при всем том, если меня подкрепит удар, то еще стремления пребудет.", 
      explanation: "Это спортивный инвентарь",
      correctAnswerIndex: 5 // "Мяч"
    },
    { 
      question: "Восхожу на небо без лестницы и провожатого, и служу больным лекарством, а бедным утешителем.", 
      explanation: "Это обращение к высшим силам",
      correctAnswerIndex: 11 // "Молитва"
    }
  ];

  // ========== МАССИВ С ВАРИАНТАМИ ОТВЕТОВ ==========
  const [links, setLinks] = useState([
    { text: "Уголь", isCorrect: false, row: 0, col: 0, span: 1 },
    { text: "День", isCorrect: false, row: 2, col: 1, span: 1 },
    { text: "Часы", isCorrect: false, row: 4, col: 1, span: 1 },
    { text: "Печь", isCorrect: false, row: 6, col: 3, span: 1 },
    { text: "Дождь", isCorrect: false, row: 6, col: 7, span: 1 },
    { text: "Мяч", isCorrect: false, row: 0, col: 4, span: 1 },
    { text: "Время", isCorrect: false, row: 3, col: 7, span: 2 },
    { text: "Гром", isCorrect: false, row: 5, col: 2, span: 1 },
    { text: "Перо, коим пишут", isCorrect: false, row: 3, col: 2, span: 3 },
    { text: "Свеча", isCorrect: false, row: 0, col: 2, span: 1 },
    { text: "Стул", isCorrect: false, row: 5, col: 6, span: 1 },
    { text: "Молитва", isCorrect: false, row: 6, col: 4, span: 2 },
    { text: "Соль", isCorrect: false, row: 6, col: 0, span: 1 },
    { text: "Сургуч", isCorrect: false, row: 4, col: 5, span: 2 },
    { text: "Кегли или столбики, в которые играют", isCorrect: false, row: 1, col: 3, span: 6 }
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
      setIsProcessing(false); // Сбрасываем флаг обработки при смене загадки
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
    
    setIsProcessing(true); // Устанавливаем флаг обработки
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
        setIsProcessing(false); // Сбрасываем флаг при завершении игры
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
      <Header title="ЗАГАДКИ"/>
      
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
          <h1 style={{ fontSize: '3.5em', marginBottom: '30px' }}>Отгадай загадки!</h1>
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
            gridTemplateColumns: '700px 1fr',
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
                  width: '650px',
                  height: '750px',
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
                    {/* Заголовок */}
                    <div style={{
                      textAlign: 'center',
                      marginBottom: '40px'
                    }}>
                      <h2 style={{
                        fontSize: '2.2em',
                        color: '#8B0000',
                        fontFamily: 'Georgia, serif',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                        marginTop: '50px'
                      }}>
                        ЗАГАДКА {currentRiddle + 1}
                      </h2>
                    </div>

                    {/* Текст загадки */}
                    <div style={{
                      flex: 1,
                      display: 'flex',
                      justifyContent: 'center',
                      textAlign: 'center',
                      padding: '30px 0'
                    }}>
                      <p style={{
                        margin: '20px',
                        fontSize: '2em',
                        lineHeight: '1.8',
                        color: '#080808',
                        fontFamily: 'Georgia, serif',
                        fontWeight: '500',
                        textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
                      }}>
                        {riddles[currentRiddle]?.question || "Загадка не найдена"}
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
                        fontSize: '2.2em',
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

            {/* ТАБЛИЦА ОТВЕТОВ СПРАВА */}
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

              {/* Счетчик очков */}
              <div style={{
                marginTop: '30px',
                textAlign: 'center',
                fontSize: '1.8em',
                fontWeight: 'bold',
                color: '#8B0000',
                backgroundColor: '#FFEBCD',
                padding: '20px 35px',
                borderRadius: '15px',
                border: '4px solid #8B4513'
              }}>
                Правильных ответов: {score} из {currentRiddle}
              </div>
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

export default Quiz_7;
// import React, { useState, useEffect } from 'react';
// import Header from './Header';
// import Footer2 from './Footer2';
// import '../assets/styles/ImageStack.css';
// import '../assets/styles/Games.css'; 
// import '../assets/styles/size_img.css'; 
// import '../assets/styles/font.css'; 

// import unit1 from '../assets/img/icons_1/elem1.png';
// import unit2 from '../assets/img/icons_1/elem.png';
// import unit4 from '../assets/img/icons_1/elem5_left.png'; 
// import unit5 from '../assets/img/icons_1/elem5_right.png'; 

// // Импортируем изображения для книги
// import bookPage from '../assets/img/books/book_page.webp';

// const Quiz_7 = () => {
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
//     { href: "/Quiz_6", img: unit4, className: 'hand_left' }
//   ];
//   const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
//   const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

//   // ========== МАССИВ ЗАГАДОК ==========
//   const riddles = [
//     { 
//       question: "Стучит, гремит, вертится, Никого не боится; Ходит весь век, Но не человек.", 
//       explanation: "Эта загадка описывает механизм, который отсчитывает время",
//       correctAnswerIndex: 2 // "Время"
//     },
//     { 
//       question: "Ввечеру умирает, а поутру оживает.", 
//       explanation: "Это происходит каждый день в природе",
//       correctAnswerIndex: 1 // "День"
//     },
//     { 
//       question: "Хотя без меня весьма мало едят, но одну меня никогда.", 
//       explanation: "Это приправа, которую всегда используют с другими продуктами",
//       correctAnswerIndex: 12 // "Соль"
//     },
//     { 
//       question: "Кто бы меня не увидел, всякой от меня прячется, хотя, впрочем, часто меня и видеть желают.", 
//       explanation: "Это природное явление, которое может быть опасным",
//       correctAnswerIndex: 4 // "дождь"
//     },
//     { 
//       question: "Кого никто не видит, а всякой слышит?", 
//       explanation: "Это можно услышать, но нельзя увидеть",
//       correctAnswerIndex: 7 // "Гром"
//     },
//     { 
//       question: "Я происхожу от животного, часто ты мною питаешься. Но, когда я себя пожираю: в то время свечу тебе.", 
//       explanation: "Этот предмет используется для освещения",
//       correctAnswerIndex: 9// "Свеча"
//     },
//     { 
//       question: "От огня я происхожу, от огня и пропадаю.", 
//       explanation: "Это полезное ископаемое, связанное с огнем",
//       correctAnswerIndex: 0 // "Уголь"
//     },
//     { 
//       question: "Хотя я ни зверь, ни птица, ни человек, но имею ноги, которые двигаются руками, и нет собрания, где бы я не занимал первого места.", 
//       explanation: "Этот предмет мебели всегда важен",
//       correctAnswerIndex: 10 // "стул"
//     },
//     { 
//       question: "Бываю то мала, то велика и различного цвета; иногда кормят меня хорошо, а иногда весь день живу без пищи; иногда весьма любят меня, а иногда и смотреть не хотят. Ни крестьянин, ни царь без меня не может пробыть.", 
//       explanation: "Печь",
//       correctAnswerIndex: 3 // ""
//     },
//     { 
//       question: "Ты низлагаешь нас с радостью, но мы притом страдаем не много; ибо вскоре опять поднимаешь. Наше падение составляет для тебя игру.", 
//       explanation: "Это игра с падающими предметами",
//       correctAnswerIndex: 14 // "Кегли"
//     },
//     { 
//       question: "Происходит от живого; но не имеет жизни, однако, каждому может дать ответ.", 
//       explanation: "Этот предмет используется для письма",
//       correctAnswerIndex: 8 // "Перо"
//     },
//     { 
//       question: "Что горит для правительства, торговли и общественной жизни?", 
//       explanation: "Это материал для печатей",
//       correctAnswerIndex: 13 // "Сургуч"
//     },
//     { 
//       question: "Ни тело, ни дух, но крылья имею. Меня находят на небе и на земле. Разумному я делаю удовольствие, а глупому – скуку. Облегчаю и исцеляю всякую боль и утешаю печальное сердце. В скорости нет ничего подобного мне на свете. Скорее отгадывай меня, иначе, любезной мой, удалюсь.", 
//       explanation: "Это духовная практика",
//       correctAnswerIndex: 6 // "время"
//     },
//     { 
//       question: "Снаружи я гладок, а внутри наполнен волосами; ни мускулов, ни костей не имею; но прыгаю высоко. Многие радуются и восхищаются, когда я проворно стремлюсь в воздух; при всем том, если меня подкрепит удар, то еще стремления пребудет.", 
//       explanation: "Это спортивный инвентарь",
//       correctAnswerIndex: 5 // "Мяч"
//     },
//     { 
//       question: "Восхожу на небо без лестницы и провожатого, и служу больным лекарством, а бедным утешителем.", 
//       explanation: "Это обращение к высшим силам",
//       correctAnswerIndex: 11 // "Молитва"
//     }
//   ];

//   // ========== МАССИВ С ВАРИАНТАМИ ОТВЕТОВ ==========
//   const [links, setLinks] = useState([
//     { text: "Уголь", isCorrect: false, row: 0, col: 0, span: 1 },
//     { text: "День", isCorrect: false, row: 2, col: 1, span: 1 },
//     { text: "Часы", isCorrect: false, row: 4, col: 1, span: 1 },
//     { text: "Печь", isCorrect: false, row: 6, col: 3, span: 1 },
//     { text: "Дождь", isCorrect: false, row: 6, col: 7, span: 1 },
//     { text: "Мяч", isCorrect: false, row: 0, col: 4, span: 1 },
//     { text: "Время", isCorrect: false, row: 3, col: 7, span: 2 },
//     { text: "Гром", isCorrect: false, row: 5, col: 2, span: 1 },
//     { text: "Перо, коим пишут", isCorrect: false, row: 3, col: 2, span: 3 },
//     { text: "Свеча", isCorrect: false, row: 0, col: 2, span: 1 },
//     { text: "Стул", isCorrect: false, row: 5, col: 6, span: 1 },
//     { text: "Молитва", isCorrect: false, row: 6, col: 4, span: 2 },
//     { text: "Соль", isCorrect: false, row: 6, col: 0, span: 1 },
//     { text: "Сургуч", isCorrect: false, row: 4, col: 5, span: 2 },
//     { text: "Кегли или столбики, в которые играют", isCorrect: false, row: 1, col: 3, span: 6 }
    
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
//       <Header title="ЗАГАДКИ"/>
      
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
//           <h1 style={{ fontSize: '3.5em', marginBottom: '30px' }}>Отгадай загадки!</h1>
//           <p style={{ fontSize: '1.5em', maxWidth: '800px', marginBottom: '50px' }}>
          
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
//                   width: '650px',
//                   height: '750px',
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
//                     boxSizing: 'border-box',
//                     display: 'flex',
//                     flexDirection: 'column',
//                     justifyContent: 'space-between'
//                   }}>
//                     {/* Заголовок */}
//                     <div style={{
//                       textAlign: 'center',
//                       marginBottom: '40px'
//                     }}>
//                       <h2 style={{
//                         fontSize: '2.2em',
//                         color: '#8B0000',
//                         fontFamily: 'Georgia, serif',
//                         textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
//                         marginTop: '50px'
//                       }}>
//                         ЗАГАДКА {currentRiddle + 1}
//                       </h2>
//                     </div>

//                     {/* Текст загадки */}
//                     <div style={{
//                       flex: 1,
//                       display: 'flex',
//                       // alignItems: 'center',
//                       justifyContent: 'center',
//                       textAlign: 'center',
//                       padding: '30px 0'
//                     }}>
//                       <p style={{
//                         margin: '20px',
//                         fontSize: '2em',
//                         lineHeight: '1.8',
//                         color: '#080808',
//                         fontFamily: 'Georgia, serif',
//                         fontWeight: '500',
//                         textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
//                       }}>
//                         {riddles[currentRiddle].question}
//                       </p>
//                     </div>

//                     {/* Подсказка */}
         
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
//                         fontSize: '2.2em',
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

//             {/* ТАБЛИЦА ОТВЕТОВ СПРАВА */}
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

//               {/* Счетчик очков */}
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

// export default Quiz_7;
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
// import exampleImage2 from '../assets/img/tit/fon222.png';

// const Quiz_7 = () => {
//   // ========== СОСТОЯНИЯ КОМПОНЕНТА ==========
//   const [selectedLink, setSelectedLink] = useState(null);
//   const [currentRiddle, setCurrentRiddle] = useState(0);
//   const [score, setScore] = useState(0);
//   const [displayedRiddle, setDisplayedRiddle] = useState('');
//   const [showOptions, setShowOptions] = useState(false);
//   const [gameStarted, setGameStarted] = useState(false);
//   const [gameFinished, setGameFinished] = useState(false); // Новое состояние для завершения игры

//   // ========== ДАННЫЕ ДЛЯ ФУТЕРА ==========
//   const leftFooterLinks = [
//     { href: "/Quiz_6", img: unit4, className: 'hand_left' }
//   ];
//   const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
//   const centerFooterLink = { href: "/Games", img: unit1, text: "Центральная ссылка" };

//   // ========== МАССИВ ЗАГАДОК ==========
//   const riddles = [
//     { 
//       question: " Стучит, гремит, вертится, Никого не боится; Ходит весь век, Но не человек.                  ", 
//       correctAnswerIndex: 5 // "Время"
//     },
//     { 
//       question: "  Ввечеру умирает, а поутру оживает.                       ", 
//       correctAnswerIndex: 1 // "День"
//     },
//     { 
//       question: "  Хотя без меня весьма мало едят, но одну меня никогда.                       ", 
//       correctAnswerIndex: 11 // "День"
//     },
//     { 
//       question: "   Кто бы меня не увидел, всякой от меня прячется, хотя, впрочем, часто меня и видеть желают..                       ", 
//       correctAnswerIndex: 6 // "День"
//     },
//     { 
//       question: "   Кого никто не видит, а всякой слышит?                      ", 
//       correctAnswerIndex: 6 // "День"
//     },
//     { 
//       question: "   Я происхожу от животного, часто ты мною питаешься. Но, когда я себя пожираю: в то время свечу тебе.                       ", 
//       correctAnswerIndex: 8 // "День"
//     },
//     { 
//       question: "   От огня я происхожу, от огня и пропадаю.                       ", 
//       correctAnswerIndex: 0 // "День"
//     },
//     { 
//       question: "   Хотя я ни зверь, ни птица, ни человек,но имею ноги, которые двигаются руками, и нет собрания, где бы я не занимал первого места.                       ", 
//       correctAnswerIndex: 2 // "День"
//     },
//     { 
//       question: "   Бываю то мала, то велика и различного цвета; иногда кормят меня хорошо, а иногда весь день живу без пищи; иногда весьма любят меня, а иногда и смотреть не хотят.Ни крестьянин, ни царь без меня не может пробыть..                       ", 
//       correctAnswerIndex: 2 // "День"
//     },
//     { 
//       question: "   Ты низлагаешь нас с радостью, но мы притом страдаем не много; ибо вскоре опять поднимаешь. Наше падение составляет для тебя игру.                       ", 
//       correctAnswerIndex: 13 // "День"
//     },
//     { 
//       question: "   Происходит от живого; но не имеет жизни, однако, каждому может дать ответ.                        ", 
//       correctAnswerIndex: 7 // "День"
//     },
//     { 
//       question: "   Что горит для правительства, торговли и общественной жизни?                        ", 
//       correctAnswerIndex: 12 // "День"
//     },
//     { 
//       question: "   Ни тело, ни дух, но крылья имею. Меня находят на небе и на земле. Разумному я делаю удовольствие, а глупому – скуку. Облегчаю и исцеляю всякую боль и утешаю печальное сердце.В скорости нет ничего подобного мне на свете.Скорее отгадывай меня, иначе, любезной мой, удалюсь.                         ", 
//       correctAnswerIndex: 10 // "День"
//     },
//     { 
//       question: "   Снаружи я гладок, а внутри наполнен волосами; ни мускулов, ни костей не имею; но прыгаю высоко. Многие радуются и восхищаются, когда я проворно стремлюсь в воздух; при всем том, если меня подкрепит удар, то еще стремления пребудет.                         ", 
//       correctAnswerIndex: 4 // "День"
//     },
//     { 
//       question: "   Восхожу на небо без лестницы и провожатого, и служу больным лекарством, а бедным утешителем.                         ", 
//       correctAnswerIndex: 10 // "День"
//     }
//     // Добавьте другие загадки по аналогии
//   ];

//   // ========== МАССИВ С ВАРИАНТАМИ ОТВЕТОВ ==========
//   const [links, setLinks] = useState([
//     { text: "Уголь", isCorrect: false, row: 0, col: 0, span: 1 },
//     { text: "День", isCorrect: false, row: 2, col: 2, span: 1 },
//     { text: "Часы", isCorrect: false, row: 4, col: 1, span: 1 },
//     { text: "Печь", isCorrect: false, row: 6, col: 3, span: 1 },
//     { text: "Мяч", isCorrect: false, row: 0, col: 4, span: 1 },
//     { text: "Время", isCorrect: false, row: 1, col: 6, span: 2 },
//     { text: "Гром", isCorrect: false, row: 9, col: 1, span: 1 },
//     { text: "Перо, коим пишут", isCorrect: false, row: 11, col: 3, span: 3},
//     { text: "Свеча", isCorrect: false, row: 3, col: 5, span: 1 },
//     { text: "Стул", isCorrect: false, row: 7, col: 6, span: 1 },
//     { text: "Молитва", isCorrect: false, row: 7, col: 0, span: 3 },
//     { text: "Соль", isCorrect: false, row: 12, col: 0, span: 1 },
//     { text: "Сургуч", isCorrect: false, row: 11, col: 6, span: 2 },
//     { text: "Кегли или столбики, в которые играют", isCorrect: false, row: 8, col: 2, span: 6 },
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
//           setShowOptions(true);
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
//       <Header title="ЗАГАДКИ"/> 
      
//       {!gameStarted ? (
//         // ========== ЭКРАН НАЧАЛА ИГРЫ ==========
//         <div style={{ 
//           display: 'flex', 
//           flexDirection: 'column', 
//           alignItems: 'center', 
//           justifyContent: 'center',
//           height: '60vh'
//         }}>
//           <h1 style={{ fontSize: '3.5em', marginBottom: '50px' }}>Отгадай загадки!</h1>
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
//             ПОЕХАЛИ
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
//             <div style={{
//               backgroundImage: `url(${exampleImage2})`,
//               backgroundSize: 'cover', // растягиваем изображение на весь div
//               backgroundPosition: 'center', // центрируем изображение
//               backgroundRepeat: 'no-repeat', // запрещаем повторение
//               padding: '20px',
//               minHeight: '200px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center'
//             }}>
//             <i><p style={{ fontSize: '1.6em', minHeight: '120px', width: '280px', marginLeft: '40px', color: 'black' }}>{displayedRiddle}</p></i>  
//             </div>
//             <div  style={{ 
//               display: 'flex', 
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
//                                 color: "#ec1111",
//                                 fontSize: '1.6em',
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
//                                   color: '#f0f0f0',
//                                   fontWeight: 'bold',
//                                   borderRadius: '5px',
//                                   whiteSpace: 'nowrap',
//                                   overflow: 'hidden',
//                                   textOverflow: 'ellipsis',
//                                   pointerEvents: showOptions ? 'auto' : 'none',
//                                   opacity: showOptions ? 1 : 0.6,
//                                   backgroundColor: selectedLink === cell.index 
//                                     ? (cell.isCorrect ? '#267c32' : '#ee0909') 
//                                     : '',
//                                   color: selectedLink === cell.index ? 'white' : 'white'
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
//           <Footer2 />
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

// export default Quiz_7;