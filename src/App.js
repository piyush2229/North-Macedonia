import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from "./Components/Navbar/Navbar";
import Home from '../src/Pages/Home';
import Relation from '../src/Pages/Relation';
import Services from '../src/Pages/Services';
import Notarial from '../src/Pages/Notarial';
import Media from '../src/Pages/Media';
import NotFound from '../src/Pages/NotFound';
import Education from '../src/Pages/Education';
import Faqs from './Pages/Faqs';
import Contact from '../src/Pages/Contact';
import Footer from './Components/Footer/Footer';
import DetailView from './Components/Biletral_Relation/Options/DetailView';
import DetailViewConsular from './Components/Consular_Services/Options _Consular/DetailViewConsular';
import PressRelease from './Components/Media/PressRelease_Media';
import EventPhotoGallery from './Components/Media/EventPhotoGallery';
import VideoGallery from './Components/Media/VideoGallery';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/" element={<Home />} />
        <Route path="/biletral_relation"element={<Relation />} />
        <Route path="/biletral_relation/:detail" element={<DetailView />} />
        <Route path="/consular_services" element={<Services />} />
        <Route path="/consular_services/:detail" element={<DetailViewConsular />} />
        <Route path="/notarial_services" element={<Notarial />} />
        <Route path="/media" element={<Media />} />
        <Route path="/media/press-releases" element={<PressRelease />} />
        <Route path="/media/event-photo-gallery" element={<EventPhotoGallery />} />
        <Route path="/media/video-gallery" element={<VideoGallery />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/education" element={<Education />} />
        <Route path="/contact" element={<Contact />} />
      </Routes> 
      <Footer />
    </div>
  );
}

export default App;
