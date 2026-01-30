// src/components/SwiperSlider.js
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '../assets/styles/SwiperSlider.css';

const SwiperSlider = ({ slides = [] }) => {
  const slidesData = slides.length > 0 ? slides : [];

  if (slidesData.length === 0) {
    return (
      <section className="custom-swiper-container">
        <div className="custom-no-slides-message">
          <p>Нет событий для отображения</p>
        </div>
      </section>
    );
  }

  return (
    <section className="custom-swiper-container">
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2,
          slideShadows: true,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
          el: '.custom-swiper-pagination',
        }}
        navigation={{
          nextEl: '.custom-swiper-button-next',
          prevEl: '.custom-swiper-button-prev',
        }}
        modules={[EffectCoverflow, Pagination, Navigation]}
        className="custom-swiper"
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 20
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 30
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 40
          }
        }}
        loop={true}
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="custom-swiper-slide-content">
              <div 
                className="custom-swiper-slide-image"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="custom-swiper-slide-overlay"></div>
              </div>
              <div className="custom-swiper-content">
                <h3 className="custom-swiper-title">
                  {slide.title}
                </h3>
                <p className="custom-swiper-caption">
                  {slide.caption}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Кастомная пагинация */}
      <div className="custom-swiper-pagination"></div>
      
      {/* Кастомные кнопки навигации */}
      <div className="custom-swiper-button-prev"></div>
      <div className="custom-swiper-button-next"></div>
    </section>
  );
};

export default SwiperSlider;