import React from 'react';
import './BilateralNav.css';

const BilateralNav = ({ onNavigate }) => {
  const options = [
    { text: "Overview of Relations", path: "Overview of Relations" },
    { text: "Agreements and Treaties", path: "Agreements and Treaties" },
    { text: "Trade and Investments", path: "Trade and Investments" },
    { text: "Cultural Exchanges", path: "Cultural Exchanges" },
    { text: "Educational Partnerships", path: "Educational Partnerships" },
    { text: "Recent Meetings and Visits", path: "Recent Meetings and Visits" }
  ];

  return (
    <div className="bilateral-nav">
      <h2>Bilateral Relations</h2>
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
