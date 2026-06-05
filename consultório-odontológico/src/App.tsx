/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Specialties from './components/Specialties';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';
import DemoToast from './components/DemoToast';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased selection:bg-sky-100 selection:text-sky-900 scroll-smooth">
      {/* Navigation Header */}
      <Header />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Us section */}
        <AboutUs />

        {/* Specialties segment */}
        <Specialties />

        {/* Results / Clinic Grid Gallery */}
        <Gallery />

        {/* Patient Reviews Segment */}
        <Testimonials />

        {/* Quick Contacts and Schedulers */}
        <Contact />
      </main>

      {/* Footer information */}
      <Footer />

      {/* Floating conversational bot receptionist */}
      <AIChatBot />

      {/* Demonstration toast alerts */}
      <DemoToast />
    </div>
  );
}

