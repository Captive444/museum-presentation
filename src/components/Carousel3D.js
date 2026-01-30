// src/components/Carousel3D.js
import React, { useRef, useEffect, useState } from 'react';
import '../assets/styles/Carousel3D.css';

const Carousel3D = ({ images = [] }) => {
  const dragContainerRef = useRef(null);
  const spinContainerRef = useRef(null);
  const carouselRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });

  // Параметры карусели
  const radius = 380;
  const autoRotate = true;
  const rotateSpeed = -60;
  const imgWidth = 205;
  const imgHeight = 140;

  const stateRef = useRef({
    sX: 0,
    sY: 0,
    nX: 0,
    nY: 0,
    desX: 0,
    desY: 0,
    tX: 0,
    tY: 10,
    isDragging: false,
    timer: null
  });

  useEffect(() => {
    if (images.length > 0 && !isInitialized) {
      setTimeout(() => {
        initCarousel();
        setIsInitialized(true);
      }, 300);
    }

    return () => {
      if (stateRef.current.timer) {
        clearInterval(stateRef.current.timer);
      }
    };
  }, [images, isInitialized]);

  const initCarousel = () => {
    const spinContainer = spinContainerRef.current;
    if (!spinContainer) return;

    const imageElements = spinContainer.getElementsByClassName('carousel3d-image-button');
    
    spinContainer.style.width = `${imgWidth}px`;
    spinContainer.style.height = `${imgHeight}px`;

    for (let i = 0; i < imageElements.length; i++) {
      imageElements[i].style.transform = 
        `rotateY(${i * (360 / imageElements.length)}deg) translateZ(${radius}px)`;
      imageElements[i].style.transition = 'transform 1s';
      imageElements[i].style.transitionDelay = `${(imageElements.length - i) / 4}s`;
    }

    if (autoRotate) {
      const animationName = rotateSpeed > 0 ? 'carousel3d-spin' : 'carousel3d-spin-revert';
      spinContainer.style.animation = `${animationName} ${Math.abs(rotateSpeed)}s infinite linear`;
    }
  };

  const applyTransform = (obj) => {
    const state = stateRef.current;
    if (state.tY > 180) state.tY = 180;
    if (state.tY < 0) state.tY = 0;
    
    if (obj) {
      obj.style.transform = `rotateX(${-state.tY}deg) rotateY(${state.tX}deg)`;
    }
  };

  const playSpin = (yes) => {
    const spinContainer = spinContainerRef.current;
    if (spinContainer) {
      spinContainer.style.animationPlayState = yes ? 'running' : 'paused';
    }
  };

  const handlePointerDown = (e) => {
    const carousel = carouselRef.current;
    const state = stateRef.current;
    
    if (!carousel) return;

    if (state.timer) {
      clearInterval(state.timer);
    }
    state.isDragging = true;
    
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    
    state.sX = clientX;
    state.sY = clientY;

    const handlePointerMove = (moveEvent) => {
      if (!state.isDragging) return;
      
      const moveClientX = moveEvent.clientX || (moveEvent.touches && moveEvent.touches[0].clientX);
      const moveClientY = moveEvent.clientY || (moveEvent.touches && moveEvent.touches[0].clientY);
      
      state.nX = moveClientX;
      state.nY = moveClientY;
      
      state.desX = state.nX - state.sX;
      state.desY = state.nY - state.sY;
      
      state.tX += state.desX * 0.1;
      state.tY += state.desY * 0.1;
      
      applyTransform(dragContainerRef.current);
      playSpin(false);
      
      state.sX = state.nX;
      state.sY = state.nY;
    };

    const handlePointerUp = () => {
      state.isDragging = false;
      
      state.timer = setInterval(() => {
        state.desX *= 0.95;
        state.desY *= 0.95;
        state.tX += state.desX * 0.1;
        state.tY += state.desY * 0.1;
        
        applyTransform(dragContainerRef.current);
        playSpin(false);
        
        if (Math.abs(state.desX) < 0.5 && Math.abs(state.desY) < 0.5) {
          clearInterval(state.timer);
          state.timer = null;
          playSpin(true);
        }
      }, 17);

      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('touchmove', handlePointerMove);
      document.removeEventListener('touchend', handlePointerUp);
    };

    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('touchmove', handlePointerMove, { passive: false });
    document.addEventListener('touchend', handlePointerUp);
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
    playSpin(false);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
    setImageDimensions({ width: 0, height: 0 });
    playSpin(true);
  };

  const handleModalClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseModal();
    }
  };

  const handleImageLoad = (e) => {
    const img = e.target;
    setImageDimensions({
      width: img.naturalWidth,
      height: img.naturalHeight
    });
  };

  const getModalStyle = () => {
    if (!imageDimensions.width || !imageDimensions.height) return {};
    
    const maxWidth = window.innerWidth - 80;
    const maxHeight = window.innerHeight - 120;
    
    const ratio = imageDimensions.width / imageDimensions.height;
    let width = imageDimensions.width;
    let height = imageDimensions.height;
    
    if (width > maxWidth) {
      width = maxWidth;
      height = width / ratio;
    }
    
    if (height > maxHeight) {
      height = maxHeight;
      width = height * ratio;
    }
    
    return {
      width: `${width}px`,
      height: `${height}px`
    };
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedImage) {
        handleCloseModal();
      }
    };

    if (selectedImage) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  if (images.length === 0) {
    return (
      <div className="carousel3d-container">
        <div className="carousel3d-no-images">
          <p>Нет изображений для отображения</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div 
        className="carousel3d-container" 
        ref={carouselRef}
        onPointerDown={handlePointerDown}
        onTouchStart={handlePointerDown}
      >
        <div className="carousel3d-drag-container" ref={dragContainerRef}>
          <div className="carousel3d-spin-container" ref={spinContainerRef}>
            {images.map((image, index) => (
              <button 
                key={index}
                className="carousel3d-image-button"
                onClick={() => handleImageClick(image)}
                aria-label={`Просмотр изображения: ${image.caption}`}
              >
                <img 
                  src={image.image} 
                  alt={image.caption || `Событие ${index + 1}`}
                  onError={(e) => {
                    console.error(`Ошибка загрузки изображения: ${image.caption}`);
                    e.target.style.display = 'none';
                  }}
                />
                <div className="carousel3d-image-overlay">
                  <span className="carousel3d-view-icon">👁️</span>
                </div>
              </button>
            ))}
            {/* <p className="carousel3d-title">СОБЫТИЯ МУЗЕЯ</p> */}
          </div>
          <div className="carousel3d-ground"></div>
        </div>
      </div>

      {selectedImage && (
        <div className="carousel3d-modal-overlay" onClick={handleModalClick}>
          <div 
            className="carousel3d-modal-content" 
            style={getModalStyle()}
          >
            <button 
              className="carousel3d-modal-close"
              onClick={handleCloseModal}
              aria-label="Закрыть"
            >
              ×
            </button>
            <div className="carousel3d-modal-image-container">
              <img 
                src={selectedImage.image} 
                alt={selectedImage.caption}
                className="carousel3d-modal-image"
                onLoad={handleImageLoad}
              />
            </div>
            {selectedImage.caption && (
              <div className="carousel3d-modal-caption">
                <h3>{selectedImage.caption}</h3>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Carousel3D;