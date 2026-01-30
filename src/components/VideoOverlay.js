// src/components/VideoOverlay.js
import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import '../assets/styles/VideoOverlay.css';

const VideoOverlay = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [initialShowDone, setInitialShowDone] = useState(false);
  const location = useLocation();

  // Проверяем, находимся ли мы на главной странице
  const isOnHomePage = location.pathname === '/';

  const showVideoWithDelay = useCallback((delay) => {
    setTimeout(() => {
      setShowVideo(true);
    }, delay);
  }, []);

  // Запуск видео при старте проекта ТОЛЬКО на главной странице
  useEffect(() => {
    if (!initialShowDone && isOnHomePage) {
      showVideoWithDelay(15000); // 2 секунды после загрузки главной страницы
      setInitialShowDone(true);
    }
  }, [showVideoWithDelay, initialShowDone, isOnHomePage]);

  // Запуск видео через 30 минут ТОЛЬКО на главной странице
  useEffect(() => {
    if (!isOnHomePage) return; // Не запускаем таймер если не на главной

    const thirtyMinutesTimer = setTimeout(() => {
      setShowVideo(true);
    }, 60000); // 30 минут30 * 60 * 

    return () => {
      clearTimeout(thirtyMinutesTimer);
    };
  }, [isOnHomePage]);

  // Блокировка скролла при показе видео
  useEffect(() => {
    if (showVideo) {
      document.body.classList.add('video-open');
    } else {
      document.body.classList.remove('video-open');
    }

    return () => {
      document.body.classList.remove('video-open');
    };
  }, [showVideo]);

  // Обработчик клика по оверлею
  const handleOverlayClick = () => {
    handleCloseVideo();
  };

  // Обработчик закрытия видео
  const handleCloseVideo = () => {
    setShowVideo(false);
  };

  // Обработчик завершения видео - ЗАЦИКЛИВАЕМ
  const handleVideoEnd = () => {
    const videoElement = document.querySelector('.video-player');
    if (videoElement) {
      videoElement.currentTime = 0;
      videoElement.play();
    }
  };

  // Обработчик клика по кнопке закрытия
  const handleCloseButtonClick = (e) => {
    e.stopPropagation();
    handleCloseVideo();
  };

  // Не показываем видео если не на главной странице
  if (!isOnHomePage || !showVideo) {
    return null;
  }

  return (
    <div 
      className="video-overlay"
      onClick={handleOverlayClick}
    >
      <video
        className="video-player"
        autoPlay
        muted
        onEnded={handleVideoEnd}
        loop
      >
        <source src="/videos/promo-video.mp4" type="video/mp4" />
        Ваш браузер не поддерживает видео тег.
      </video>

      <div className="video-overlay-content">
        {/* <button 
          className="close-button"
          onClick={handleCloseButtonClick}
          aria-label="Закрыть видео"
        >
          ×
        </button> */}

        {/* <div className="video-instruction">
          <p>Кликните в любом месте для закрытия видео</p>
        </div> */}
      </div>
    </div>
  );
};

export default VideoOverlay;