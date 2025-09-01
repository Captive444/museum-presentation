// Footer.js
import React from 'react';

const Footer = ({ links }) => {
  return (
    <footer className="footer">
      {links.map((link, index) => (
        <a key={index} href={link.href} className="footer-link">
          <img src={link.img} alt={`Ссылка ${index + 1}`} className={link.className} />
        </a>
      ))}
    </footer>
  );
};

export default Footer;
