// src/components/Tabs3D.js
import React, { useEffect, useRef } from 'react';
import '../assets/styles/Tabs3D.css';

const Tabs3D = ({ images = [] }) => {
  const tabs3dRef = useRef(null);

  useEffect(() => {
    if (!window.$ || !tabs3dRef.current || !images.length) return;

    const $ = window.$;
    
    const initSlider = () => {
      const $tabs3d = $(tabs3dRef.current);
      $tabs3d.empty();

      const htmlStructure = `
        <div class="tabs3d-control"></div>
        <div class="tabs3d-stage">
          <div class="spinner spinner-left">
            ${images.map((image, index) => {
              const isImageArray = Array.isArray(image.imageUrl);
              const mainImageUrl = isImageArray ? image.imageUrl[0] : image.imageUrl;
              
              return `
              <div class="spinner-face" data-bg="${image.bgColor}" data-menu="${image.menuTitle}" data-index="${index}">
                <div class="content">
                  <div class="content-left" style="background-image: url(${mainImageUrl})">
                    ${isImageArray ? `
                      <div class="inner-image-slider">
                        <div class="image-slider-container">
                          ${image.imageUrl.map((img, imgIndex) => `
                            <div class="slider-image ${imgIndex === 0 ? 'active' : ''}" 
                                 style="background-image: url(${img})" 
                                 data-index="${imgIndex}"></div>
                          `).join('')}
                        </div>
                        ${image.imageUrl.length > 1 ? `
                          <div class="slider-controls">
                            <button class="slider-prev">‹</button>
                            <span class="slider-counter">1 / ${image.imageUrl.length}</span>
                            <button class="slider-next">›</button>
                          </div>
                        ` : ''}
                      </div>
                    ` : ''}
                  </div>
                  <div class="content-right" style="background-color: ${image.bgColor}">
                    <div class="content-main">
                      <div><h2>${image.title}</h2></div>
                      <p>${image.subtitle}</p>
                      <div class="content-text">${image.text}</div>
                      ${image.author ? `<p class="content-autor">${image.author}</p>` : ''}
                    </div>
                  </div>
                </div>
              </div>
            `}).join('')}
          </div>
        </div>
      `;
      
      $tabs3d.html(htmlStructure);

      // Функция для инициализации внутреннего слайдера изображений
      const initImageSliders = () => {
        $('.inner-image-slider').each(function() {
          const $slider = $(this);
          const $container = $slider.find('.image-slider-container');
          const $images = $slider.find('.slider-image');
          const $prev = $slider.find('.slider-prev');
          const $next = $slider.find('.slider-next');
          const $counter = $slider.find('.slider-counter');
          
          let currentIndex = 0;
          const totalImages = $images.length;
          
          if (totalImages <= 1) {
            $slider.find('.slider-controls').hide();
            return;
          }
          
          const showImage = (index) => {
            $images.removeClass('active');
            $images.eq(index).addClass('active');
            currentIndex = index;
            
            // Обновляем счетчик
            if ($counter.length) {
              $counter.text(`${index + 1} / ${totalImages}`);
            }
            
            // Обновляем фоновое изображение родительского контейнера
            const $contentLeft = $slider.closest('.content-left');
            const newImageUrl = $images.eq(index).css('background-image');
            $contentLeft.css('background-image', newImageUrl);
          };
          
          $prev.on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const newIndex = currentIndex === 0 ? totalImages - 1 : currentIndex - 1;
            showImage(newIndex);
          });
          
          $next.on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const newIndex = currentIndex === totalImages - 1 ? 0 : currentIndex + 1;
            showImage(newIndex);
          });
          
          // Добавляем обработчики для клавиатуры
          $(document).on('keydown.imageSlider', function(e) {
            if ($slider.is(':visible')) {
              switch(e.key) {
                case 'ArrowLeft':
                  e.preventDefault();
                  $prev.trigger('click');
                  break;
                case 'ArrowRight':
                  e.preventDefault();
                  $next.trigger('click');
                  break;
              }
            }
          });
          
          // Свайпы для мобильных устройств
          let touchStartX = 0;
          
          $container.on('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
          });
          
          $container.on('touchend', function(e) {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            const minSwipeDistance = 50;
            
            if (Math.abs(diff) > minSwipeDistance) {
              if (diff > 0) {
                $next.trigger('click');
              } else {
                $prev.trigger('click');
              }
            }
          });
        });
      };

      // Остальной код 3D слайдера остается без изменений
      let activeIndex = 0;
      let limit = 0;
      let disabled = false;
      let $stage;
      let $controls;
      
      const SPIN_FORWARD_CLASS = 'js-spin-fwd';
      const SPIN_BACKWARD_CLASS = 'js-spin-bwd';
      const DISABLE_TRANSITIONS_CLASS = 'js-transitions-disabled';
      const SPIN_DUR = 1000;

      const appendControls = () => {
        $controls = $('.tabs3d-control').children();
        $controls.eq(activeIndex).addClass('active');
      };

      const setIndexes = () => {
        $('.spinner').children().each(function(i) {
          if (i === 0) {
            $(this).addClass('js-active');
          }
          $(this).attr('data-index', i);
          $('.tabs3d-control').append(
            `<a style="background-color: ${$(this).attr('data-bg')}" href="#tab" data-index="${i}">${$(this).attr('data-menu')}</a>`
          );
          limit++;
        });
      };

      const duplicateSpinner = () => {
        const $el = $('.spinner').parent();
        const html = $('.spinner').parent().html();
        $el.append(html);
        $('.spinner').last().addClass('spinner-right');
        $('.spinner-right').removeClass('spinner-left');
      };

      const paintFaces = () => {
        $('.spinner-face').each(function() {
          $(this).children().css('background', $(this).attr('data-bg'));
        });
      };

      const prepareDom = () => {
        setIndexes();
        paintFaces();
        duplicateSpinner();
        appendControls();
      };

      const spin = (inc = 1) => {
        if (disabled) return;
        if (!inc) return;
        
        activeIndex += inc;
        disabled = true;
        
        if (activeIndex >= limit) {
          activeIndex = 0;
        }
        if (activeIndex < 0) {
          activeIndex = limit - 1;
        }
        
        const $activeEls = $('.spinner-face.js-active');
        const $nextEls = $(`.spinner-face[data-index=${activeIndex}]`);
        $nextEls.addClass('js-next');
        
        if (inc > 0) {
          $stage.addClass(SPIN_FORWARD_CLASS);
        } else {
          $stage.addClass(SPIN_BACKWARD_CLASS);
        }
        
        $controls.removeClass('active');
        $controls.eq(activeIndex).addClass('active');
        
        setTimeout(() => {
          spinCallback(inc);
        }, SPIN_DUR);
      };

      const spinCallback = (inc) => {
        $('.js-active').removeClass('js-active');
        $('.js-next').removeClass('js-next').addClass('js-active');
        
        $stage
          .addClass(DISABLE_TRANSITIONS_CLASS)
          .removeClass(SPIN_FORWARD_CLASS)
          .removeClass(SPIN_BACKWARD_CLASS);
        
        $('.js-active').each(function() {
          const $el = $(this);
          $el.prependTo($el.parent());
        });
        
        setTimeout(() => {
          $stage.removeClass(DISABLE_TRANSITIONS_CLASS);
          disabled = false;
        }, 100);
      };

      const attachListeners = () => {
        $(document).off('keyup.tabs3d').on('keyup.tabs3d', function(e) {
          if (disabled) return;
          switch (e.keyCode) {
            case 38:
              spin(-1);
              break;
            case 40:
              spin(1);
              break;
          }
        });
        
        $(document).off('click.tabs3d').on('click.tabs3d', '.tabs3d-control a', function(e) {
          e.preventDefault();
          if (disabled) return;
          const $el = $(this);
          const toIndex = parseInt($el.attr('data-index'), 10);
          spin(toIndex - activeIndex);
        });
      };

      const assignEls = () => {
        $stage = $('.tabs3d-stage');
        $controls = $('.tabs3d-control').children();
      };

      const init = () => {
        assignEls();
        prepareDom();
        attachListeners();
        initImageSliders();
      };

      init();
    };

    initSlider();

    return () => {
      if (tabs3dRef.current && window.$) {
        $(tabs3dRef.current).empty();
        $(document).off('keyup.tabs3d click.tabs3d keydown.imageSlider');
      }
    };
  }, [images]);

  return <div className="tabs3d-wrapper" ref={tabs3dRef}></div>;
};

export default Tabs3D;

// // src/components/Tabs3D.js
// import React, { useEffect, useRef } from 'react';
// import '../assets/styles/Tabs3D.css';

// const Tabs3D = ({ images = [] }) => {
//   const tabs3dRef = useRef(null);

//   useEffect(() => {
//     // Проверяем, что jQuery доступен глобально
//     if (!window.$ || !tabs3dRef.current || !images.length) return;

//     const $ = window.$; // Используем глобальный jQuery
    
//     // Инициализация jQuery слайдера
//     const initSlider = () => {
//       const $tabs3d = $(tabs3dRef.current);
      
//       // Очищаем содержимое
//       $tabs3d.empty();
      
//       // Создаем структуру как в оригинальном HTML
//       const htmlStructure = `
//         <div class="tabs3d-control"></div>
//         <div class="tabs3d-stage">
//           <div class="spinner spinner-left">
//             ${images.map((image, index) => `
//               <div class="spinner-face" data-bg="${image.bgColor}" data-menu="${image.menuTitle}" data-index="${index}">
//                 <div class="content">
//                   <div class="content-left" style="background-image: url(${image.imageUrl})">
//                     <div class="content-title">
//                     </div>
//                   </div>
//                   <div class="content-right" style="background-color: ${image.bgColor}">
//                     <div class="content-main">
//                       <div><h2>${image.title}</h2></div>
//                       <p>${image.subtitle}</p>
//                       <p>${typeof image.text === 'string' ? image.text : ''}</p>
//                       ${image.author ? `<p class="content-autor">${image.author}</p>` : ''}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             `).join('')}
//           </div>
//         </div>
//       `;
      
//       $tabs3d.html(htmlStructure);

//       // Остальной ваш jQuery код остается без изменений
//       let activeIndex = 0;
//       let limit = 0;
//       let disabled = false;
//       let $stage;
//       let $controls;
      
//       const SPIN_FORWARD_CLASS = 'js-spin-fwd';
//       const SPIN_BACKWARD_CLASS = 'js-spin-bwd';
//       const DISABLE_TRANSITIONS_CLASS = 'js-transitions-disabled';
//       const SPIN_DUR = 1000;

//       const appendControls = () => {
//         $controls = $('.tabs3d-control').children();
//         $controls.eq(activeIndex).addClass('active');
//       };

//       const setIndexes = () => {
//         $('.spinner').children().each(function(i) {
//           if (i === 0) {
//             $(this).addClass('js-active');
//           }
//           $(this).attr('data-index', i);
//           $('.tabs3d-control').append(
//             `<a style="background-color: ${$(this).attr('data-bg')}" href="#tab" data-index="${i}">${$(this).attr('data-menu')}</a>`
//           );
//           limit++;
//         });
//       };

//       const duplicateSpinner = () => {
//         const $el = $('.spinner').parent();
//         const html = $('.spinner').parent().html();
//         $el.append(html);
//         $('.spinner').last().addClass('spinner-right');
//         $('.spinner-right').removeClass('spinner-left');
//       };

//       const paintFaces = () => {
//         $('.spinner-face').each(function() {
//           $(this).children().css('background', $(this).attr('data-bg'));
//         });
//       };

//       const prepareDom = () => {
//         setIndexes();
//         paintFaces();
//         duplicateSpinner();
//         appendControls();
//       };

//       const spin = (inc = 1) => {
//         if (disabled) return;
//         if (!inc) return;
        
//         activeIndex += inc;
//         disabled = true;
        
//         if (activeIndex >= limit) {
//           activeIndex = 0;
//         }
//         if (activeIndex < 0) {
//           activeIndex = limit - 1;
//         }
        
//         const $activeEls = $('.spinner-face.js-active');
//         const $nextEls = $(`.spinner-face[data-index=${activeIndex}]`);
//         $nextEls.addClass('js-next');
        
//         if (inc > 0) {
//           $stage.addClass(SPIN_FORWARD_CLASS);
//         } else {
//           $stage.addClass(SPIN_BACKWARD_CLASS);
//         }
        
//         $controls.removeClass('active');
//         $controls.eq(activeIndex).addClass('active');
        
//         setTimeout(() => {
//           spinCallback(inc);
//         }, SPIN_DUR);
//       };

//       const spinCallback = (inc) => {
//         $('.js-active').removeClass('js-active');
//         $('.js-next').removeClass('js-next').addClass('js-active');
        
//         $stage
//           .addClass(DISABLE_TRANSITIONS_CLASS)
//           .removeClass(SPIN_FORWARD_CLASS)
//           .removeClass(SPIN_BACKWARD_CLASS);
        
//         $('.js-active').each(function() {
//           const $el = $(this);
//           $el.prependTo($el.parent());
//         });
        
//         setTimeout(() => {
//           $stage.removeClass(DISABLE_TRANSITIONS_CLASS);
//           disabled = false;
//         }, 100);
//       };

//       const attachListeners = () => {
//         $(document).off('keyup.tabs3d').on('keyup.tabs3d', function(e) {
//           if (disabled) return;
//           switch (e.keyCode) {
//             case 38:
//               spin(-1);
//               break;
//             case 40:
//               spin(1);
//               break;
//           }
//         });
        
//         $(document).off('click.tabs3d').on('click.tabs3d', '.tabs3d-control a', function(e) {
//           e.preventDefault();
//           if (disabled) return;
//           const $el = $(this);
//           const toIndex = parseInt($el.attr('data-index'), 10);
//           spin(toIndex - activeIndex);
//         });
//       };

//       const assignEls = () => {
//         $stage = $('.tabs3d-stage');
//         $controls = $('.tabs3d-control').children();
//       };

//       const init = () => {
//         assignEls();
//         prepareDom();
//         attachListeners();
//       };

//       // Запускаем инициализацию
//       init();
//     };

//     // Запускаем инициализацию
//     initSlider();

//     // Очистка при размонтировании
//     return () => {
//       if (tabs3dRef.current && window.$) {
//         $(tabs3dRef.current).empty();
//         $(document).off('keyup.tabs3d click.tabs3d');
//       }
//     };
//   }, [images]);

//   return <div className="tabs3d-wrapper" ref={tabs3dRef}></div>;
// };

// export default Tabs3D;