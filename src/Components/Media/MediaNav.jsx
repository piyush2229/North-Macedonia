import React from 'react';
import { NavLink } from 'react-router-dom';
import './MediaNav.css';

const MediaNav = () => {
  return (
    <div className="media-nav">
      <div className="heading">
        <h2>Media</h2>
      </div>
      <ul>
        <li>
          <NavLink to="/media/press-releases" activeClassName="active-link">
            Press Releases
          </NavLink>
        </li>
        <li>
          <NavLink to="/media/event-photo-gallery" activeClassName="active-link">
            Event/Photo Gallery
          </NavLink>
        </li>
        <li>
          <NavLink to="/media/video-gallery" activeClassName="active-link">
            Video Gallery
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default MediaNav;
