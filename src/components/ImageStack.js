import React from 'react';
import { motion } from 'framer-motion';
import '../assets/styles/ImageStack.css';

// Импортируем изображения напрямую
import unit1 from '../assets/img/tit/unit1.png';
import unit2 from '../assets/img/tit/unit2.png';
import unit3 from '../assets/img/tit/unit3.png';
import unit4 from '../assets/img/tit/unit4.png';
import unit5 from '../assets/img/tit/unit5.png';
import unit6 from '../assets/img/tit/unit6.png';
import unit7 from '../assets/img/tit/unit7.png';
import unit8 from '../assets/img/tit/unit8.png';

const ImageStack = () => {
    const images = [
        { src: unit7, zIndex: 10, transform: 'translate(-400px, 320px) rotate(-1deg)', width: '800px', height: '200px' },
        { src: unit1, zIndex: 9, transform: 'translate(-290px, 390px) rotate(0deg)', width: '900px', height: 'auto' },
        { src: unit3, zIndex: 6, transform: 'translate(-170px, 30px) rotate(-2deg)', width: '400px', height: 'auto' },
        { src: unit6, zIndex: 10, transform: 'translate(-140px, -50px) rotate(1deg)', width: 'auto', height: '180px' },
        { src: unit2, zIndex: 5, transform: 'translate(-360px, 50px) rotate(-1deg)', width: 'auto', height: '1300px' },
        { src: unit4, zIndex: 4, transform: 'translate(-500px, 0) rotate(0.5deg)', width: 'auto', height: '650px' },
        { src: unit5, zIndex: 4, transform: 'translate(-40px, 15px) rotate(-0.5deg)', width: 'auto', height: '1000px' }
    ];

    const getImageStyle = (img) => {
        const baseStyle = {
            zIndex: img.zIndex,
            transform: img.transform,
            position: 'absolute',
            width: img.width,
            height: img.height,
            objectFit: 'contain'
        };

        // Добавляем дополнительные стили для unit1
        if (img.src === unit7) {
            return {
                ...baseStyle,
                maxWidth: '900px',
                maxHeight: '700px'
            };
        }

        return baseStyle;
    };

    return (
        <div className="image-stack-grid">
            {images.map((img, index) => (
                <motion.img
                    key={index}
                    src={img.src}
                    alt=""
                    style={getImageStyle(img)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                        delay: index * 0.3,
                        duration: 0.5
                    }}
                />
            ))}
        </div>
    );
};
export default ImageStack;
