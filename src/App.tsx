import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ConceptSection } from './components/ConceptSection';
import { FeaturesSection } from './components/video_demo';
import { Footer } from './components/Footer';
import ProjetPresentation from './components/team';

function App() {
  const scrollToForm = () => {
    document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-sand-50 font-sans text-sand-900">
      <Navbar/>
      <Hero onScrollToForm={scrollToForm} />
      <ConceptSection />
      <FeaturesSection />
      <ProjetPresentation />
      <Footer />
    </div>
  );
}

export default App;
