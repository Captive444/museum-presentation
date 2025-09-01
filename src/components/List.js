// List.js
import React from 'react';

const List = ({ items }) => {
  return (
    <div className="list-wrapper text1_list">
      <ul className="list">
        {items.map((item, index) => (
          <li key={index}>
            <a href={item.link}>{item.text}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default List;
