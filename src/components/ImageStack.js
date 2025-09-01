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
        { src: unit7, zIndex: 10, transform: 'translate(0, 0) rotate(-1deg)', width: '150px', height: '150px' },
        { src: unit1, zIndex: 9, transform: 'translate(-200px, 400px) rotate(0deg)', width: '400px', height: 'auto' },
        { src: unit3, zIndex: 6, transform: 'translate(-280px, 30px) rotate(-2deg)', width: '500px', height: 'auto' },
        { src: unit6, zIndex: 10, transform: 'translate(-180px, -130px) rotate(1deg)', width: 'auto', height: '230px' },
        { src: unit2, zIndex: 5, transform: 'translate(-450px, 50px) rotate(-1deg)', width: 'auto', height: '1000px' },
        { src: unit4, zIndex: 4, transform: 'translate(-500px, 0) rotate(0.5deg)', width: 'auto', height: '750px' },
        { src: unit5, zIndex: 4, transform: 'translate(-30px, -20px) rotate(-0.5deg)', width: 'auto', height: '800px' }
  
    ];

    return (
        <div className="image-stack-grid">
            {images.map((img, index) => (
                <motion.img
                    key={index}
                    src={img.src}
                    alt=""
                    style={{
                        zIndex: img.zIndex,
                        transform: img.transform,
                        position: 'absolute',
                        width: img.width,
                        height: img.height,
                        objectFit: 'contain'
                    }}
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
