import React from 'react';
import './App.css';
import { Header, Hero, About, Projects, Stats, Testimonials, News, ContactCTA, Footer } from './components';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Stats />
      <Testimonials />
      <News />
      <ContactCTA />
      <Footer />
    </div>
  );
}

export default App;