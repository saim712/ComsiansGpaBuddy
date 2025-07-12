import React from 'react';
import Navbar from './components/Navbar';
import InternalMarksCalc from './components/InternalMarksCalc';
import CgpaCalculator from './components/CgpaCalculator';
import Footer from './components/Footer';
import About from './components/About';

const App = () => {
  return (
    <div>
      <Navbar />
      <InternalMarksCalc />
      <CgpaCalculator />
      <About />
      <Footer />
    </div>
  )
}

export default App
