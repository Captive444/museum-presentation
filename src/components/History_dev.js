// src/components/History_dev.js
import React from 'react';
import Header from './Header';
import Footer2 from './Footer2';
import Carousel3D from './Carousel3D';
import '../assets/styles/HistoryEvents.css';

import image1 from '../assets/img/tit/2025-1.webp';
import image2 from '../assets/img/tit/2025-2.webp';
import image3 from '../assets/img/tit/2025-3.webp';
import image4 from '../assets/img/tit/2025-4.jpg';
import image5 from '../assets/img/tit/2025-5.webp';
import image6 from '../assets/img/tit/2025-6.webp';
import image7 from '../assets/img/tit/2025-7.webp';
import image8 from '../assets/img/tit/2025-8.webp';

const History_dev = () => {
  const events = [
    { 
      id: 1, 
      image: image1, 
      caption: ""
    },
    { 
      id: 2, 
      image: image2, 
      caption: ""
    },
    { 
      id: 3, 
      image: image3, 
      caption: ""
    },
    { 
      id: 4, 
      image: image4, 
      caption: ""
    },
    { 
      id: 5, 
      image: image5, 
      caption: ""
    },
    { 
      id: 6, 
      image: image6, 
      caption: ""
    },
    { 
      id: 7, 
      image: image7, 
      caption: ""
    },
    { 
      id: 8, 
      image: image8, 
      caption: ""
    }
  ];

  return (
    <div className="history-container">
      <Header title="СОБЫТИЯ МУЗЕЯ" /> 
      
      <main className="history-main">
        <section className="carousel-section">
          {/* <div className="carousel-description">
            <h2>История музея в событиях</h2>
            <p>Вращайте карусель, чтобы увидеть все значимые события нашего музея. Нажмите на изображение для детального просмотра.</p>
          </div> */}
          
          <Carousel3D images={events} />
        </section>
      </main>
      
      <Footer2 />
    </div>
  );
};

export default History_dev;