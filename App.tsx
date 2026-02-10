
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppBubble from './components/WhatsAppBubble';
import Home from './pages/Home';
import Services from './pages/Services';
import BookingForm from './pages/BookingForm';
import About from './pages/About';
import ThankYou from './pages/ThankYou';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/reserver" element={<BookingForm />} />
            <Route path="/merci" element={<ThankYou />} />
            <Route path="/a-propos" element={<About />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppBubble />
      </div>
    </Router>
  );
};

export default App;
