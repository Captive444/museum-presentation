// src/components/History.js
import React from 'react';
import Header from './Header';
import Footer2 from './Footer2';
import Tabs3D from './Tabs3D';

import unit7 from '../assets/img/tit/mu2_2.jpg'; 
import unit8 from '../assets/img/tit/muz3_3.jpg'; 
import unit9 from '../assets/img/tit/muz5_5.jpg'; 
import unit10 from '../assets/img/tit/muz4_4_1.jpg'; 
import unit11 from '../assets/img/tit/muz4_4.jpg'; 
import unit12 from '../assets/img/tit/dom1111.jpg'; 

const PushkinHouse_test = () => {
  const imagesData = [
    {
      // imageUrl: unit12,
      imageUrl: unit12,
      bgColor: '#2b4356',
      menuTitle: 'ДОМ-МУЗЕЙ В.Л. ПУШКИНА',
      title: 'Дом-музей В.Л. Пушкина',
      subtitle: '',
      text: `Адрес: г. Москва, улица Старая Басманная, д. 36
<br>Телефон: +7 (495) 637-56-74
<br>Проезд: станция метро «Бауманская»
вт., ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)
Выходные дни: понедельник, вторник
<br>Дом-музей В.Л. Пушкина открыт для свободного посещения в рамках Общегородской акции «Московская музейная неделя»`,
      author: ""
    },
    {
      imageUrl: unit7,
      bgColor: '#353f49',
      menuTitle: 'МУЗЕЙ А.С. ПУШКИНА',
      title: 'Государственный музей А.С. Пушкина',
      subtitle: '',
      text: `г. Москва, ул. Пречистенка, д. 12/2.
<br>Телефон: +7 (495) 637-56-74
<br>Проезд: станция метро «Кропоткинская»
вт., ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)
Выходные дни: понедельник
<br>Государственный музей А.С. Пушкина открыт для свободного посещения в рамках Общегородской акции «Московская музейная неделя»`,
      author: ""
    },
    {
      imageUrl: unit8,
      bgColor: '#2b4356',
      menuTitle: 'МЕМОРИАЛЬНАЯ КВАРТИРА А.С. ПУШКИНА',
      title: 'Мемориальная квартира А.С. Пушкина на Арбате',
      subtitle: '',
      text: `г. Москва, ул. Арбат, д. 53, стр. 1.
<br>Телефон: +7 (495) 637-56-74
<br>Проезд: станция метро «Смоленская»
ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)
Выходные дни: понедельник, вторник
<br>Государственный музей А.С. Пушкина открыт для свободного посещения в рамках Общегородской акции «Московская музейная неделя»`,
      author: ""
    },
    {
      imageUrl: unit9,
      bgColor: '#353f49',
      menuTitle: 'ДОМ-МУЗЕЙ И.С. ТУРГЕНЕВА',
      title: 'Дом-музей И.С. Тургенева',
      subtitle: '',
      text: `г. Москва, ул. Остоженка, д. 37/7, стр. 1.
<br>Телефон: +7 (495) 637-56-74
<br>Проезд: станция метро «Парк культуры»
вт., ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)
Выходные дни: понедельник
<br>Дом-музей И.С. Тургенева открыт для свободного посещения в рамках Общегородской акции «Московская музейная неделя»`,
      author: ""
    },
    {
      imageUrl: unit10,
      bgColor: '#2b4356',
      menuTitle: 'МЕМОРИАЛЬНАЯ КВАРТИРА АНДРЕЯ БЕЛОГО',
      title: 'Мемориальная квартира А. Белого на Арбате',
      subtitle: '',
      text: `г. Москва, ул. Арбат, д. 55/32.
<br>Телефон: +7 (495) 637-56-74
<br>Проезд: станция метро «Смоленская»
ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)
Выходные дни: понедельник, вторник
<br>Мемориальная квартира А. Белого открыта для свободного посещения в рамках Общегородской акции «Московская музейная неделя»`,
      author: ""
    },
    {
      imageUrl: unit11,
      bgColor: '#353f49',
      menuTitle: 'ВЫСТАВОЧНЫЕ ЗАЛЫ НА АРБАТЕ',
      title: 'Выставочные залы на Арбате',
      subtitle: '',
      text: `г. Москва, ул. Арбат, д. 53 с6.
<br>Телефон: +7(499) 241-45-11 
<br>Проезд: станция метро «Смоленская»
ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)
Выходные дни: понедельник, вторник
<br>Выставочные залы на Арбате открыты для свободного посещения в рамках Общегородской акции «Московская музейная неделя»`,
      author: ""
    }
  ];

  return (
    <div className="container" style={{ overflow: 'hidden' }}>
      <Header title="ИНФОРМАЦИЯ" /> 
      <main style={{
        flexDirection: 'column',
        marginTop: '50px',
        alignItems: 'center',
        padding: '10px',
        width: '100%',
        minHeight: '500px'
      }}>
        <Tabs3D images={imagesData} />
      </main>
      <Footer2 />
    </div>
  );
};

export default PushkinHouse_test;

// // src/components/History.js
// import React, { useState, useRef, useCallback } from 'react';
// import Header from './Header';

// import Footer2 from './Footer2';

// import '../assets/styles/ImageStack.css';
// import '../assets/styles/Games.css'; 
// import '../assets/styles/size_img.css'; 
// import '../assets/styles/font.css'; 
// import '../assets/styles/ImageSlider.css';

// import unit1 from '../assets/img/icons_1/elem1.png';
// import unit2 from '../assets/img/icons_1/elem.png';
// import unit3 from '../assets/img/icons_1/elem2.png'; 
// import unit4 from '../assets/img/icons_1/elem5_left.png'; 
// import unit5 from '../assets/img/icons_1/elem5_right.png'; 



// import unit7 from '../assets/img/tit/mu2_2.jpg'; 
// import unit8 from '../assets/img/tit/muz3_3.jpg'; 
// import unit9 from '../assets/img/tit/muz5_5.jpg'; 
// import unit10 from '../assets/img/tit/muz4_4.jpg'; 
// import unit11 from '../assets/img/tit/muz4_4.jpg'; 
// import unit12 from '../assets/img/tit/dom1111.jpg'; 



// const PushkinHouse_test = () => {
//   const leftFooterLinks = [
//     { href: "Address", img: unit4, className: 'hand_left' },
//     { href: "/", img: unit5, className: 'hand_rigth text1' },
//   ];

//   const rightFooterLink = { href: "/", img: unit2, className: 'house text1' };
//   const centerFooterLink = { href: "/Address", img: unit3, text: "Центральная ссылка" };

//   const slides = [
//     {
//       image: unit12,
//       caption: "Дом-музей В.Л. Пушкина",
//       description: (
//       <>
//         <div>
//           <p>Адрес: г. Москва, улица Старая Басманная, д. 36</p>
//           <p> Телефон: +7 (495) 637-56-74</p>
//           <p>Проезд: станция метро «Бауманская»</p>
//           <p>вт., ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)</p>
//           <p>Выходные дни: понедельник, вторник</p>
//           <p>Каждую третью пятницу месяца Государственный музей А.С. Пушкина открыт для свободного посещения в рамках Общегородской акции «Московская музейная неделя»</p>
         
//         </div>
//       </>
//     ),
//     details: []
//     },
//     {
//       image: unit7,
//       caption: "Государственный музей А.С. Пушкина",
//       description: (
//       <>
//         <div>
//           <p>г. Москва, ул. Пречистенка, д. 12/2.</p>
//           <p> Телефон: +7 (495) 637-56-74</p>
//           <p>Проезд: станция метро «Кропоткинская»</p>
//           <p>вт., ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)</p>
//           <p>Выходные дни: понедельник</p>
//           <p>Каждую третью пятницу месяца Государственный музей А.С. Пушкина открыт для свободного посещения в рамках Общегородской акции «Московская музейная неделя»</p>
         
//         </div>
//       </>
//     ),
//     details: []
//     },
//     {
//       image: unit8,
//       caption: "Мемориальная квартира А.С. Пушкина на Арбате",
//       description: (
//       <>
//       <div>
          
//           <p>г. Москва, ул. Арбат, д. 53, стр. 1.</p>
//           <p>Телефон: +7 (495) 637-56-74</p>
//           <p>Проезд: станция метро «Смоленская»</p>
//           <p>ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)</p>
//           <p>Выходные дни: понедельник, вторник</p>
//           <p>Государственный музей А.С. Пушкина открыт для свободного посещения в рамках Общегородской акции «Московская музейная неделя»</p>
//         </div>
//       </>
//     ),
//     details: []
//     },
//     {
//       image: unit9,
//       caption: "Дом-музей И.С. Тургенева",
//       description: (
//       <>
//       <div>
//      <p>г. Москва, ул. Остоженка, д. 37/7, стр. 1.</p>
//           <p>Телефон: +7 (495) 637-56-74</p>
//           <p>Проезд: станция метро «Парк культуры»</p>
//           <p>вт., ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)</p>
//           <p>Выходные дни: понедельник</p>
//           <p>Дом-музей И.С. Тургенева открыт для свободного посещения в рамках Общегородской акции «Московская музейная неделя»</p>
//         </div>
//       </>
//     ),
//     details: []
//     },
//     {
//       image: unit10,
//       caption: "Мемориальная квартира А. Белого на Арбате",
//       description: (
//       <>
//      <div>
//           <p>г. Москва, ул. Арбат, д. 55/32.</p>
//           <p>Телефон: +7 (495) 637-56-74</p>
//           <p>Проезд: станция метро «Смоленская»</p>
//           <p>ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)</p>
//           <p>Выходные дни: понедельник, вторник</p>
//           <p>Мемориальная квартира А. Белого открыта для свободного посещения в рамках Общегородской акции «Московская музейная неделя»</p>
//         </div>
//       </>
//     ),
//     details: []
//     },
//     {
//       image: unit11,
//       caption: "Выставочные залы на Арбате",
//       description: (
//       <>
//      <div>
          
//           <p>г. Москва, ул. Арбат, д. 55/32 (вход со стороны Денежного пер.).</p>
//           <p>Телефон: +7 (495) 637-56-74</p>
//           <p>Проезд: станция метро «Смоленская»</p>
//           <p>ср., пт., сб., вс. с 10.00 до 18.00 (касса до 17.30); по четвергам – с 13.00 до 21.00 (касса – до 20.30)</p>
//           <p>Выходные дни: понедельник, вторник</p>
//           <p>Выставочные залы на Арбате открыты для свободного посещения в рамках Общегородской акции «Московская музейная неделя»</p>
//         </div>
       
//       </>
//     ),
//     details: []
//     }
//   ];

//   const [currentSlide, setCurrentSlide] = useState(0);
//   const touchStartX = useRef(0);
//   const touchEndX = useRef(0);
//   const sliderRef = useRef(null);

//   const nextSlide = useCallback(() => {
//     setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
//   }, [slides.length]);

//   const prevSlide = useCallback(() => {
//     setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
//   }, [slides.length]);

//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//   };

//   // Обработчик касания для сенсорных устройств
//   const handleTouchStart = (e) => {
//     touchStartX.current = e.touches[0].clientX;
//   };

//   const handleTouchMove = (e) => {
//     touchEndX.current = e.touches[0].clientX;
//   };

//   const handleTouchEnd = () => {
//     if (!touchStartX.current || !touchEndX.current) return;

//     const diff = touchStartX.current - touchEndX.current;
//     const minSwipeDistance = 50; // Минимальное расстояние свайпа

//     if (Math.abs(diff) > minSwipeDistance) {
//       if (diff > 0) {
//         // Свайп влево - следующий слайд
//         nextSlide();
//       } else {
//         // Свайп вправо - предыдущий слайд
//         prevSlide();
//       }
//     }

//     // Сбрасываем значения
//     touchStartX.current = 0;
//     touchEndX.current = 0;
//   };

//   // Обработчик клика для десктопных устройств
//   const handleSliderClick = (e) => {
//     const slider = sliderRef.current;
//     if (!slider) return;

//     const rect = slider.getBoundingClientRect();
//     const clickX = e.clientX - rect.left;
//     const sliderWidth = rect.width;

//     // Если клик в правой трети слайдера - следующий слайд
//     if (clickX > sliderWidth * 0.66) {
//       nextSlide();
//     } 
//     // Если клик в левой трети слайдера - предыдущий слайд
//     else if (clickX < sliderWidth * 0.33) {
//       prevSlide();
//     }
//   };

//   return (
//     <div className="container">
//       <Header title="ИНФОРМАЦИЯ" /> 
//       <main style={{
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         padding: '20px'
       
//       }}>
        
//         <div className="content-wrapper">
          
//           {/* Левая часть - слайдер */}
//           <div className="slider-section">
//             <div className="slider-container">
//               <div 
//                 className="slider"
//                 ref={sliderRef}
//                 onTouchStart={handleTouchStart}
//                 onTouchMove={handleTouchMove}
//                 onTouchEnd={handleTouchEnd}
//                 onClick={handleSliderClick}
//               >
//                 {/* <button className="slider-arrow slider-arrow-left" onClick={prevSlide}>
//                   &#10094;
//                 </button> */}
                
//                 <div className="slide">
//                   <img 
//                     src={slides[currentSlide].image} 
//                     alt={`Slide ${currentSlide + 1}`} 
//                     className="slide-image"
//                   />
//                   {/* <div className="slide-caption">
//                     {slides[currentSlide].caption}
//                   </div> */}
//                 </div>
                
//                 {/* <button className="slider-arrow slider-arrow-right" onClick={nextSlide}>
//                   &#10095;
//                 </button> */}
//               </div>
              
//               <div className="slider-indicators">
//                 {slides.map((_, index) => (
//                   <button
//                     key={index}
//                     className={`indicator ${index === currentSlide ? 'active' : ''}`}
//                     onClick={() => goToSlide(index)}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Правая часть - текстовый блок */}
//           <div className="text-section">
//             <div className="text-content">
//               <h2>{slides[currentSlide].caption}</h2>
//               <h3>{slides[currentSlide].title}</h3>
//               <p>{slides[currentSlide].description}</p>
              
//               <div className="details">
              
//                 <ul>
//                   {slides[currentSlide].details.map((detail, index) => (
//                     <li key={index}>{detail}</li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>

//       </main>
//       {/* <Footer leftLinks={leftFooterLinks} rightLink={rightFooterLink} centerLink={centerFooterLink} /> */}
//       <Footer2 />

//     </div>
//   );
// };

// export default PushkinHouse_test;