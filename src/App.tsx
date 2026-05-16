import Navigation from './components/Navigation';
import AuroraBackground from './components/AuroraBackground';
import HeroVideo from './components/HeroVideo';
import TransitionSection from './components/TransitionSection';
import Philosophy from './components/Philosophy';
import Products from './components/Products';
import Technology from './components/Technology';
import Scenarios from './components/Scenarios';
import Details from './components/Details';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-ice">
      {/* Fixed Aurora Background - Persists across entire page */}
      <AuroraBackground />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section with Cinematic Video */}
      <HeroVideo />

      {/* Transition Section - Natural Flow Animation */}
      <TransitionSection />

      {/* Philosophy Section */}
      <Philosophy />

      {/* Products Section */}
      <Products />

      {/* Technology Section */}
      <Technology />

      {/* Scenarios Section */}
      <Scenarios />

      {/* Details Section */}
      <Details />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
