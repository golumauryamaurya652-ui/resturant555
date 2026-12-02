import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Menu from '@/components/Menu';
import Reservations from '@/components/Reservations';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-stone-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Reservations />
      </main>
      <Footer />
    </div>
  );
}

export default App;
