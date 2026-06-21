/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Reservations from './components/Reservations';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-surface selection:bg-brand/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Reservations />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
