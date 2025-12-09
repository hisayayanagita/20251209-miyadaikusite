import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Education } from './components/Education';
import { History } from './components/History';
import { Environment } from './components/Environment';
import { ExperienceCTA } from './components/ExperienceCTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans text-stone-900 bg-washi min-h-screen selection:bg-gold selection:text-white">
      <Header />
      <main>
        <Hero />
        <Intro />
        <Education />
        <History />
        <Environment />
        <ExperienceCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;