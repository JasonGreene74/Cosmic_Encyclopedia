import React from 'react';
import { Link } from 'react-router-dom';

// Navigation bar component. Provides navigation links to different sections of the encyclopedia.
const NavBar = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/planets">Planets</Link>
        </li>
        <li>
          <Link to="/stars">Stars</Link>
        </li>
        <li>
          <Link to="/galaxies">Galaxies</Link>
        </li>
        <li>
          <Link to="/sun">Sun</Link>
        </li>
        <li>
          <Link to="/earth">Earth</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;