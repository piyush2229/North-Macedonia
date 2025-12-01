import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import './Path.css';

const Path = ({ finalItem }) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  const capitalize = (s) => {
    return s.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
  };

  return (
    <div className="breadcrumb">
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
            {pathnames.length > 0 && <span className="separator"> &gt;&gt; </span>}
          </li>
          {pathnames.map((value, index) => {
            const to = `/${pathnames.slice(0, index + 1).join('/')}`;
            const displayValue = capitalize(value);

            if (index === pathnames.length - 1) {
              return (
                <li key={to}>
                  {finalItem ? (
                    <span>{finalItem}</span>
                  ) : (
                    <span>{displayValue}</span>
                  )}
                </li>
              );
            } else {
              return (
                <li key={to}>
                  <Link to={to}>{displayValue}</Link>
                  <span className="separator"> &gt;&gt; </span>
                </li>
              );
            }
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Path;
