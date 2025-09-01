// src/components/footers/Footer.js
import React from 'react';
import '../../assets/styles/footers/Footer.css'; // Путь к стилям изменен

const Footer = ({ leftLinks, rightLink }) => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="left-grid">
          {leftLinks.map((link, index) => (
            <a key={index} href={link.href} className="footer-link">
              <img src={link.img} alt={`Ссылка ${index + 1}`} className={link.className} />
            </a>
          ))}
        </div>
        <div className="middle-grid"></div>
        <div className="right-grid">
          <a href={rightLink.href} className="footer-link">
            <img src={rightLink.img} alt="Ссылка 3" className={rightLink.className} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

