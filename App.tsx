
import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  ChevronDown, 
  Menu, 
  X, 
  Scale, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Location } from './components/Location';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#D4AF37] selection:text-white">
      <Header />
      <main className="flex-grow overflow-hidden">
        <Hero />
        <Services />
        <Testimonials />
        <Location />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
