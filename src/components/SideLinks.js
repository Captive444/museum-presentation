import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/styles/SideLinks.css';

// Импортируем все изображения
import elem1 from '../assets/img/icons_1/elem1.png';
import elem2 from '../assets/img/icons_1/elem2.png';
import elem3 from '../assets/img/icons_1/elem3.png';
import elem4 from '../assets/img/icons_1/elem4.png';
import elem5 from '../assets/img/icons_1/elem5.png';
import elem6 from '../assets/img/icons_1/elem6.png';

const linkData = {
    left: [
        { src: elem1, text: 'ИГРЫ', to: '/Games' },
        { src: elem3, text: 'ИСТОРИЯ', to: '/History_Name' },
        { src: elem2, text: 'АДРЕСА', to: '/Address' }
    ],
    right: [
        { src: elem4, text: 'ГОСТИ', to: '/Guests_2' },
        { src: elem6, text: 'СОБЫТИЯ', to: '/History_dev' },
        { src: elem5, text: 'ИНФОРМАЦИЯ', to: '/PushkinHouse_test' }
    ]
};

const SideLinks = ({ position }) => {
    return (
        <div className={`side-links ${position}`}>
            {linkData[position].map((link, index) => (
                <Link key={index} to={link.to} className="link-item">
                    <img
                        src={link.src}
                        alt={link.text}
                        style={position === 'right' && index === 2 ? { width: '30%' } : {}}
                    />
                    <p style={position === 'right' && index === 2 ? { marginRight: '0px' } : {}}>
                        {link.text}
                    </p>
                </Link>
            ))}
        </div>
    );
};

export default SideLinks;

