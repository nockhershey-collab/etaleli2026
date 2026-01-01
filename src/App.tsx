import { BrowserRouter as Router } from 'react-router-dom';
import NewYearBanner from './components/NewYearBanner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NewYearPromo from './components/NewYearPromo';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import OrderForm from './components/OrderForm';
import Trust from './components/Trust';
import Partner from './components/Partner';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <NewYearBanner />
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <NewYearPromo />
          <Services />
          <HowItWorks />
          <OrderForm />
          <Trust />
          <Partner />
          <Contact />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
