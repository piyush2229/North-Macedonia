import React from 'react';
import './Info_about_page.css';


function Info_about_page({text}) {
  return (
    <div className="info-about-page-banner">
      <p>{text}</p>
    </div>
  );
}

export default Info_about_page;
