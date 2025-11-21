'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, Car } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Notre Flotte', href: '#flotte' },
  ];

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <section id="navigation" className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`transition-all duration-500 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-lg border-b border-border shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 group cursor-pointer"
              onClick={() => handleNavClick('#hero')}
            >
              <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-2.5 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <Car className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  <span data-editable="brand-name">AutoLux</span>
                </span>
                <span className="text-xs text-muted-foreground font-medium tracking-wide">
                  <span data-editable="brand-tagline">Location Premium</span>
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.href)}
                  className="text-foreground hover:bg-accent hover:text-accent-foreground px-6 py-2.5 rounded-xl transition-all duration-300 font-medium hover:shadow-md relative group"
                >
                  <span data-editable={`nav-item-${index}`}>{item.label}</span>
                  <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-3/4 group-hover:left-1/8"></div>
                </Button>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex">
              <Button
                onClick={() => handleNavClick('#flotte')}
                className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary px-8 py-2.5 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <span data-editable="cta-button">Réserver Maintenant</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground hover:bg-accent hover:text-accent-foreground p-2.5 rounded-xl transition-all duration-300"
                aria-label="Toggle menu"
              >
                <div className="relative w-6 h-6">
                  <Menu
                    className={`h-6 w-6 absolute transition-all duration-300 ${isOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'}`}
                  />
                  <X
                    className={`h-6 w-6 absolute transition-all duration-300 ${isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'}`}
                  />
                </div>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <div
            className={`lg:hidden transition-all duration-500 ease-out ${
              isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0 overflow-hidden'
            }`}
          >
            <div className="bg-card/98 backdrop-blur-xl rounded-2xl border border-border/50 mt-4 p-6 shadow-2xl">
              <div className="flex flex-col space-y-3">
                {navigationItems.map((item, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    onClick={() => handleNavClick(item.href)}
                    className="text-card-foreground hover:bg-accent hover:text-accent-foreground justify-start px-6 py-4 rounded-xl transition-all duration-300 font-medium hover:shadow-md group"
                  >
                    <span
                      data-editable={`mobile-nav-item-${index}`}
                      className="group-hover:translate-x-1 transition-transform duration-300"
                    >
                      {item.label}
                    </span>
                  </Button>
                ))}
                <div className="pt-4 mt-4 border-t border-border/50">
                  <Button
                    onClick={() => handleNavClick('#flotte')}
                    className="w-full bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]"
                  >
                    <span data-editable="mobile-cta-button">Réserver Maintenant</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
