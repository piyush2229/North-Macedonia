import React from 'react';
import Option_card from "./Option_card";
import './Option.css';
import Info_about_page from '../Info_Subpage/Info_about_page';

const options = [
  { id: 1, text: "Press Releases" },
  { id: 2, text: "Event/Photo Gallery" },
  { id: 3, text: "Video Gallery" },
];

function Option({ onSelect }) {
  return (
    <div className="option-container">
     <div className="info-banner">
     <Info_about_page text="The media play a key role in informing the public about the events and activities of the embassy. They provide transparency and communication with citizens. Through various platforms, the embassy shares important information, news, and announcements about current and upcoming activities." />
     </div>
     <div className="card-under-option">
     {options.map(option => (
        <Option_card key={option.id} text={option.text} onClick={() => onSelect(option.text)} />
      ))}
     </div>
    </div>
  );
}

export default Option;
