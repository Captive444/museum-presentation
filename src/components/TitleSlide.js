import React from 'react';
import Slide from './Slide';
import SideLinks from './SideLinks';
import ImageStack from './ImageStack';
import backgroundImage from '../assets/img/tit/unit8.png'; // Импортируем изображение
import '../assets/styles/TitleSlide.css';

const TitleSlide = () => {
    const backgroundStyle = {
        position: 'relative',
        textAlign: 'center',
        overflow: 'hidden',
    };

    const backgroundImageStyle = {
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '85vw',
        height: '100%',
        backgroundImage: `url(${backgroundImage})`, // Используем импортированное изображение
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 1,
    };

    return (
        <Slide>
            <SideLinks position="left" />
            <div style={backgroundStyle}>
                <div style={backgroundImageStyle} />
                <div className="main-content">
                    <h2>ДОМ-МУЗЕЙ</h2>
                    <h3>ВАСИЛИЯ ЛЬВОВИЧА ПУШКИНА</h3>
                    <ImageStack />
                </div>
            </div>
            <SideLinks position="right" />
        </Slide>
    );
};

export default TitleSlide;