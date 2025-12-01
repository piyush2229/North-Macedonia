import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';

function AppLayout({ children }) {
  const location = useLocation();
  const isMediaDetailPage = location.pathname.startsWith('/media/detail');

  return (
    <div className="App">
      {!isMediaDetailPage && <Navbar />}
      {children}
      <Footer />
    </div>
  );
}

export default AppLayout;
