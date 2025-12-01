import React from 'react';
import './ConsularNav.css';

const BilateralNav = ({ onNavigate }) => {
  const options = [
    { text: "Visa Information", path: "Visa Information" },
    { text: "Passport Services", path: "Passport Services" },
    { text: "Citizen Services", path: "Citizen Services" },
    { text: "Document Authentication", path: "Document Authentication" },
  ];

  return (
    <div className="consular-nav">
      <h2>Consular Services</h2>
      <ul>
        {options.map((option, index) => (
          <li key={index} onClick={() => onNavigate(option.text, option.path)}>
            {option.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BilateralNav;
