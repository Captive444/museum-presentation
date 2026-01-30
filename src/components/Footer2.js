// src/components/footers/Footer2.js
import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../assets/styles/Footer2.css'; 
import elem1 from '../assets/img/icons_1/elem1.png';
import elem2 from '../assets/img/icons_1/elem2.png';
import elem3 from '../assets/img/icons_1/elem3.png';
import elem4 from '../assets/img/icons_1/elem4.png';
import elem5 from '../assets/img/icons_1/elem5.png';
import elem6 from '../assets/img/icons_1/elem6.png';
import elem7 from '../assets/img/icons_1/elem.png';

const Footer2 = ({ leftLinks, rightLink }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Добавим отладку
  console.log('📍 Current pathname:', location.pathname);
  
  // Функция автоматического перехода на главную каждые 5 минут
  useEffect(() => {
    const fiveMinutes =30 * 60 * 9000; // 5 минут в миллисекундах5 * 60 * 
    
    const autoRedirectTimer = setTimeout(() => {
      console.log('🕐 15 минут прошло - автоматический переход на главную');
      
      // Переходим на главную только если мы не уже на главной
      if (location.pathname !== '/') {
        navigate('/');
      }
    }, fiveMinutes);

    // Очистка таймера при размонтировании компонента или смене страницы
    return () => {
      clearTimeout(autoRedirectTimer);
    };
  }, [location.pathname, navigate]); // Зависимости: путь и navigate

  // Определяем все возможные страницы и их пути
  const sideLinks = [
    { src: elem1,
      text: 'ИГРЫ', 
      to: '/Games', 
      activePages: ['Games', 'Games_2', 'Games_3', 'Quiz', 'Quiz_1', 'Quiz_2', 'Quiz_3', 'Quiz_4', 'Quiz_5', 'Quiz_6', 'Quiz_7', 'Quiz_8','Quiz_1_2', 'Quiz_2_1_1','Quiz_1_3','Quiz_2_1_2','Quiz_1_4','Quiz_2_1_4','Quiz_1_5','Quiz_2_1_5','Quiz_1_6','Quiz_2_1_6','Quiz_1_7','Quiz_2_1_7','Quiz_1_8','Quiz_2_1_8','Quiz_1_9','Quiz_2_1_9','Quiz_1_10','Quiz_2_2','Quiz_2_3','Quiz_2_4','Quiz_2_5','Quiz_2_6','Quiz_2_7','Quiz_2_8','Quiz_2_9','Quiz_2_10','Quiz_2_11','Quiz_3_2','Quiz_2_2_1','Quiz_2_2_2','Quiz_2_2_3','Quiz_2_2_4','Quiz_2_2_5','Quiz_2_2_6','Quiz_2_2_7','Quiz_2_2_8','Quiz_2_2_9','Quiz_2_2_10'] 
    },
    { 
      src: elem3, 
      text: 'ИСТОРИЯ', 
      to: '/History_Name', 
      activePages: ['History_Name','History', 'History_2', 'History_3', 'History_createVL'] 
    },
    { 
      src: elem2, 
      text: 'АДРЕСА', 
      to: '/Address', 
      activePages: ['Address', 'Address_2', 'Address_3', 'Address_4'] 
    },
    { 
      src: elem7, 
      text: 'ГЛАВНАЯ', 
      to: '/', 
      activePages: ['Home'] 
    },
    { 
      src: elem4, 
      text: 'ГОСТИ', 
      to: 'Guests_2', 
      activePages: ['Guests', 'Guests_2'] 
    },
    { 
      src: elem6, 
      text: 'СОБЫТИЯ', 
      to: '/History_dev', 
      activePages: ['Events', 'History_dev'] 
    },
    { 
      src: elem5, 
      text: 'ИНФОРМАЦИЯ', 
      to: '/PushkinHouse_test', 
      activePages: ['PushkinHouse', 'PushkinHouse_test', 'PushkinHouse_1', 'PushkinHouse_2', 'PushkinHouse_3', 'PushkinHouse_4'] 
    }
  ];

  // Функция для определения текущей страницы на основе пути
  const getCurrentPage = () => {
    const path = location.pathname;
    
    // Убираем начальный слеш и приводим к нижнему регистру
    const cleanPath = path.replace(/^\//, '').toLowerCase();
    
    console.log('🔍 Clean path (lowercase):', cleanPath);
    
    // Создаем маппинг путей к именам страниц (все ключи в нижнем регистре)
    const pathToPageMap = {
      '': 'Home',
      'games': 'Games',
      'games/2': 'Games_2',
      'games/3': 'Games_3',
      'history': 'History',
      'history/2': 'History_2',
      'history/3': 'History_3',
      'address': 'Address',
      'address_2': 'Address_2',
      'address_3': 'Address_3',
      'address_4': 'Address_4',
      'guests': 'Guests',
      'guests_2': 'Guests_2',
      'events': 'Events',
      'history_dev': 'History_dev',
      'pushkinhouse': 'PushkinHouse',
      'pushkinhouse_test': 'PushkinHouse_test',
      'pushkinhouse_1': 'PushkinHouse_1',
      'pushkinhouse_2': 'PushkinHouse_2',
      'pushkinhouse_3': 'PushkinHouse_3',
      'pushkinhouse_4': 'PushkinHouse_4',
      'quiz': 'Quiz',
      'quiz_1': 'Quiz_1',
      'quiz_2': 'Quiz_2',
      'quiz_3': 'Quiz_3',
      'quiz_4': 'Quiz_4',
      'quiz_5': 'Quiz_5',
      'quiz_6': 'Quiz_6',
      'quiz_7': 'Quiz_7',
      'quiz_8': 'Quiz_8',
      'quiz_1_2': 'Quiz_1_2',
      'quiz_1_3': 'Quiz_1_3',
      'quiz_1_4': 'Quiz_1_4',
      'quiz_1_5': 'Quiz_1_5',
      'quiz_1_6': 'Quiz_1_6',
      'quiz_1_7': 'Quiz_1_7',
      'quiz_1_8': 'Quiz_1_8',
      'quiz_1_9': 'Quiz_1_9',
      'quiz_1_10': 'Quiz_1_10',
      'quiz_2_1': 'Quiz_2_1',
      'quiz_2_2': 'Quiz_2_2',
      'quiz_2_3': 'Quiz_2_3',
      'quiz_2_4': 'Quiz_2_4',
      'quiz_2_5': 'Quiz_2_5',
      'quiz_2_6': 'Quiz_2_6',
      'quiz_2_7': 'Quiz_2_7',
      'quiz_2_8': 'Quiz_2_8',
      'quiz_2_9': 'Quiz_2_9',
      'quiz_2_10': 'Quiz_2_10',
      'quiz_2_11': 'Quiz_2_11',
      'quiz_2_1_1': 'Quiz_2_1_1',
      'quiz_2_1_2': 'Quiz_2_1_2',
      'quiz_2_1_3': 'Quiz_2_1_3',
      'quiz_2_1_4': 'Quiz_2_1_4',
      'quiz_2_1_5': 'Quiz_2_1_5',
      'quiz_2_1_6': 'Quiz_2_1_6',
      'quiz_2_1_7': 'Quiz_2_1_7',
      'quiz_2_1_8': 'Quiz_2_1_8',
      'quiz_2_1_9': 'Quiz_2_1_9',
      'quiz_2_2_1': 'Quiz_2_2_1',
      'quiz_2_2_2': 'Quiz_2_2_2',
      'quiz_2_2_3': 'Quiz_2_2_3',
      'quiz_2_2_4': 'Quiz_2_2_4',
      'quiz_2_2_5': 'Quiz_2_2_5',
      'quiz_2_2_6': 'Quiz_2_2_6',
      'quiz_2_2_7': 'Quiz_2_2_7',
      'quiz_2_2_8': 'Quiz_2_2_8',
      'quiz_2_2_9': 'Quiz_2_2_9',
      'quiz_2_2_10': 'Quiz_2_2_10',
      'quiz_3_2': 'Quiz_3_2',
      'slide_1': 'Slide_1',
      'slide_2': 'Slide_2',
      'tabs3d': 'Tabs3D',
      'history_name': 'History_Name',
      'history_createvl': 'History_createVL'
    };

    const currentPage = pathToPageMap[cleanPath] || '';
    console.log('🎯 Current page:', currentPage);
    
    return currentPage;
  };

  // Функция для проверки активной страницы
  const isActiveLink = (activePages) => {
    const currentPage = getCurrentPage();
    
    console.log('🔎 Checking for pages:', activePages);
    console.log('📄 Current page to check:', currentPage);
    
    // Если текущая страница пустая (не найдена в маппинге), не подсвечиваем ничего
    if (!currentPage) {
      console.log('❌ No current page found');
      return false;
    }
    
    const isActive = activePages.includes(currentPage);
    console.log('✅ Is active:', isActive);
    
    return isActive;
  };

  // Add safe access with default values
  const safeLeftLinks = leftLinks || [];
  const safeRightLink = rightLink || { href: '#', img: '', className: '' };

  console.log('=== RENDERING FOOTER ===');

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="left-grid">
          {safeLeftLinks.map((link, index) => (
            <a key={index} href={link.href} className="footer-link">
              <img src={link.img} alt={`Ссылка ${index + 1}`} className={link.className} />
            </a>
          ))}
        </div>
        <div className="middle-grid">
          {sideLinks.map((link, index) => {
            const active = isActiveLink(link.activePages);
            console.log(`🔗 "${link.text}" active:`, active);
            
            return (
              <a 
                key={index} 
                href={link.to} 
                className={`footer-link ${active ? 'active' : ''}`}
              >
                <img src={link.src} alt={link.text} />
                <p>{link.text}</p>
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer2;
// // src/components/footers/Footer2.js
// import React from 'react';
// import { useLocation } from 'react-router-dom';
// import '../assets/styles/Footer2.css'; 
// import elem1 from '../assets/img/icons_1/elem1.png';
// import elem2 from '../assets/img/icons_1/elem2.png';
// import elem3 from '../assets/img/icons_1/elem3.png';
// import elem4 from '../assets/img/icons_1/elem4.png';
// import elem5 from '../assets/img/icons_1/elem5.png';
// import elem6 from '../assets/img/icons_1/elem6.png';
// import elem7 from '../assets/img/icons_1/elem.png';

// const Footer2 = ({ leftLinks, rightLink }) => {
//   const location = useLocation();
  
//   // Добавим отладку
//   console.log('📍 Current pathname:', location.pathname);
  
//   // Определяем все возможные страницы и их пути
//   const sideLinks = [
//     { 
//       text: 'ИГРЫ', 
//       to: '/Games', 
//       activePages: ['Games', 'Games_2', 'Games_3', 'Quiz', 'Quiz_1', 'Quiz_2', 'Quiz_3', 'Quiz_4', 'Quiz_5', 'Quiz_6', 'Quiz_7', 'Quiz_8','Quiz_1_2', 'Quiz_2_1_1','Quiz_1_3','Quiz_2_1_2','Quiz_1_4','Quiz_1_5','Quiz_2_1_4','Quiz_1_6','Quiz_2_1_5','Quiz_1_7','Quiz_2_1_6','Quiz_1_8','Quiz_2_1_7','Quiz_1_9','Quiz_2_1_8','Quiz_1_10','Quiz_2_2','Quiz_2_3','Quiz_2_4','Quiz_2_5','Quiz_2_6','Quiz_2_7','Quiz_2_8','Quiz_2_9','Quiz_2_10','Quiz_2_11','Quiz_3_2','Quiz_2_2_1','Quiz_2_2_2','Quiz_2_2_3','Quiz_2_2_4','Quiz_2_2_5','Quiz_2_2_6','Quiz_2_2_7','Quiz_2_2_8','Quiz_2_2_9','Quiz_2_2_10'] 
//     },
//     { 
//       src: elem3, 
//       text: 'ИСТОРИЯ', 
//       to: '/History', 
//       activePages: ['History', 'History_2', 'History_3'] 
//     },
//     { 
//       src: elem2, 
//       text: 'АДРЕСА', 
//       to: '/Address', 
//       activePages: ['Address', 'Address_2', 'Address_3', 'Address_4'] 
//     },
//     { 
//       src: elem7, 
//       text: 'ГЛАВНАЯ', 
//       to: '/', 
//       activePages: ['Home'] 
//     },
//     { 
//       src: elem4, 
//       text: 'ГОСТИ', 
//       to: 'Guests_2', 
//       activePages: ['Guests', 'Guests_2'] 
//     },
//     { 
//       src: elem6, 
//       text: 'СОБЫТИЯ', 
//       to: '/History_dev', 
//       activePages: ['Events', 'History_dev'] 
//     },
//     { 
//       src: elem5, 
//       text: 'ИНФОРМАЦИЯ', 
//       to: '/PushkinHouse_test', 
//       activePages: ['PushkinHouse', 'PushkinHouse_test', 'PushkinHouse_1', 'PushkinHouse_2', 'PushkinHouse_3', 'PushkinHouse_4'] 
//     }
//   ];

//   // Функция для определения текущей страницы на основе пути
//   const getCurrentPage = () => {
//     const path = location.pathname;
    
//     // Убираем начальный слеш и приводим к нижнему регистру
//     const cleanPath = path.replace(/^\//, '').toLowerCase();
    
//     console.log('🔍 Clean path (lowercase):', cleanPath);
    
//     // Создаем маппинг путей к именам страниц (все ключи в нижнем регистре)
//     const pathToPageMap = {
//       '': 'Home',
//       'games': 'Games',
//       'games/2': 'Games_2',
//       'games/3': 'Games_3',
//       'history': 'History',
//       'history/2': 'History_2',
//       'history/3': 'History_3',
//       'address': 'Address',
//       'address_2': 'Address_2',
//       'address_3': 'Address_3',
//       'address_4': 'Address_4',
//       'guests': 'Guests',
//       'guests_2': 'Guests_2',
//       'events': 'Events',
//       'history_dev': 'History_dev',
//       'pushkinhouse': 'PushkinHouse',
//       'pushkinhouse_test': 'PushkinHouse_test',
//       'pushkinhouse_1': 'PushkinHouse_1',
//       'pushkinhouse_2': 'PushkinHouse_2',
//       'pushkinhouse_3': 'PushkinHouse_3',
//       'pushkinhouse_4': 'PushkinHouse_4',
//       'quiz': 'Quiz',
//       'quiz_1': 'Quiz_1',
//       'quiz_2': 'Quiz_2',
//       'quiz_3': 'Quiz_3',
//       'quiz_4': 'Quiz_4',
//       'quiz_5': 'Quiz_5',
//       'quiz_6': 'Quiz_6',
//       'quiz_7': 'Quiz_7',
//       'quiz_8': 'Quiz_8',
//       'quiz_1_2': 'Quiz_1_2',
//       'quiz_1_3': 'Quiz_1_3',
//       'quiz_1_4': 'Quiz_1_4',
//       'quiz_1_5': 'Quiz_1_5',
//       'quiz_1_6': 'Quiz_1_6',
//       'quiz_1_7': 'Quiz_1_7',
//       'quiz_1_8': 'Quiz_1_8',
//       'quiz_1_9': 'Quiz_1_9',
//       'quiz_1_10': 'Quiz_1_10',
//       'quiz_2_1': 'Quiz_2_1',
//       'quiz_2_2': 'Quiz_2_2',
//       'quiz_2_3': 'Quiz_2_3',
//       'quiz_2_4': 'Quiz_2_4',
//       'quiz_2_5': 'Quiz_2_5',
//       'quiz_2_6': 'Quiz_2_6',
//       'quiz_2_7': 'Quiz_2_7',
//       'quiz_2_8': 'Quiz_2_8',
//       'quiz_2_9': 'Quiz_2_9',
//       'quiz_2_10': 'Quiz_2_10',
//       'quiz_2_11': 'Quiz_2_11',
//       'quiz_2_1_1': 'Quiz_2_1_1',
//       'quiz_2_1_2': 'Quiz_2_1_2',
//       'quiz_2_1_3': 'Quiz_2_1_3',
//       'quiz_2_1_4': 'Quiz_2_1_4',
//       'quiz_2_1_5': 'Quiz_2_1_5',
//       'quiz_2_1_6': 'Quiz_2_1_6',
//       'quiz_2_1_7': 'Quiz_2_1_7',
//       'quiz_2_1_8': 'Quiz_2_1_8',
//       'quiz_2_1_9': 'Quiz_2_1_9',
//       'quiz_2_2_1': 'Quiz_2_2_1',
//       'quiz_2_2_2': 'Quiz_2_2_2',
//       'quiz_2_2_3': 'Quiz_2_2_3',
//       'quiz_2_2_4': 'Quiz_2_2_4',
//       'quiz_2_2_5': 'Quiz_2_2_5',
//       'quiz_2_2_6': 'Quiz_2_2_6',
//       'quiz_2_2_7': 'Quiz_2_2_7',
//       'quiz_2_2_8': 'Quiz_2_2_8',
//       'quiz_2_2_9': 'Quiz_2_2_9',
//       'quiz_2_2_10': 'Quiz_2_2_10',
//       'quiz_3_2': 'Quiz_3_2',
//       'slide_1': 'Slide_1',
//       'slide_2': 'Slide_2',
//       'tabs3d': 'Tabs3D'
//     };

//     const currentPage = pathToPageMap[cleanPath] || '';
//     console.log('🎯 Current page:', currentPage);
    
//     return currentPage;
//   };

//   // Функция для проверки активной страницы
//   const isActiveLink = (activePages) => {
//     const currentPage = getCurrentPage();
    
//     console.log('🔎 Checking for pages:', activePages);
//     console.log('📄 Current page to check:', currentPage);
    
//     // Если текущая страница пустая (не найдена в маппинге), не подсвечиваем ничего
//     if (!currentPage) {
//       console.log('❌ No current page found');
//       return false;
//     }
    
//     const isActive = activePages.includes(currentPage);
//     console.log('✅ Is active:', isActive);
    
//     return isActive;
//   };

//   // Add safe access with default values
//   const safeLeftLinks = leftLinks || [];
//   const safeRightLink = rightLink || { href: '#', img: '', className: '' };

//   console.log('=== RENDERING FOOTER ===');

//   return (
//     <footer className="footer">
//       <div className="footer-grid">
//         <div className="left-grid">
//           {safeLeftLinks.map((link, index) => (
//             <a key={index} href={link.href} className="footer-link">
//               <img src={link.img} alt={`Ссылка ${index + 1}`} className={link.className} />
//             </a>
//           ))}
//         </div>
//         <div className="middle-grid">
//           {sideLinks.map((link, index) => {
//             const active = isActiveLink(link.activePages);
//             console.log(`🔗 "${link.text}" active:`, active);
            
//             return (
//               <a 
//                 key={index} 
//                 href={link.to} 
//                 className={`footer-link ${active ? 'active' : ''}`}
//               >
//                 <img src={link.src} alt={link.text} />
//                 <p>{link.text}</p>
//               </a>
//             );
//           })}
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer2;