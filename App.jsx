// GlobeTrek AI App Router & Providers Setup
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TravelProvider } from './context/TravelContext';

// Components & Pages
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import CountryDetails from './pages/CountryDetails';
import AttractionDetails from './pages/AttractionDetails';
import Favorites from './pages/Favorites';
import BucketList from './pages/BucketList';
import About from './pages/About';
import Profile from './pages/Profile';
import Login from './pages/Login';
import SignUp from './pages/SignUp';

// ScrollToTop Helper Component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      
      {/* Main Pages Wrapper */}
      <main style={{ flex: '1', minHeight: 'calc(100vh - 250px)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/country/:code" element={<CountryDetails />} />
          <Route path="/attraction/:id" element={<AttractionDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/bucket-list" element={<BucketList />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          {/* Catch-all route to redirect home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TravelProvider>
        <Router>
          <AppContent />
        </Router>
      </TravelProvider>
    </AuthProvider>
  );
}
