'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import {
  ChevronDown,
  MapPin,
  Calendar,
  Users,
  Star,
  Shield,
  Clock,
  Award,
  Car,
  Zap,
  Heart,
} from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Updated car rental focused images
  const heroImages = [
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Luxury car interior
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Modern car exterior
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Car on scenic road
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Premium SUV
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', // Sports car
  ];

  const stats = [
    { number: '2500+', label: 'Clients Satisfaits' },
    { number: '150+', label: 'Véhicules Premium' },
    { number: '25+', label: 'Villes Couvertes' },
    { number: '4.8', label: 'Note Moyenne', icon: Star },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Assurance Tous Risques',
      description: 'Protection complète incluse sans franchise cachée',
      color: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400',
    },
    {
      icon: Zap,
      title: 'Réservation Instantanée',
      description: 'Confirmation immédiate et récupération express',
      color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400',
    },
    {
      icon: Heart,
      title: 'Service Personnalisé',
      description: 'Conseils experts et assistance dédiée 24h/24',
      color: 'bg-rose-500/10 text-rose-600 dark:bg-rose-400/10 dark:text-rose-400',
    },
  ];

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToFlotte = () => {
    const flotteSection = document.getElementById('flotte');
    if (flotteSection) {
      flotteSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-background">
      {/* Dynamic Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-3000 ease-in-out ${
              index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            }`}
          >
            <img
              src={image}
              alt={`Véhicule de location premium ${index + 1}`}
              className="h-full w-full object-cover"
            />
            {/* Enhanced gradient overlays for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-background/98 via-background/75 to-background/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/20" />
          </div>
        ))}
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-5 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-40 h-40 bg-primary/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-32 left-16 w-56 h-56 bg-accent/6 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-pulse delay-2000" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="flex flex-1 items-center">
          <div className="container mx-auto px-4 py-20">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
              {/* Left Column - Hero Content */}
              <div
                className={`lg:col-span-7 flex flex-col justify-center space-y-12 transition-all duration-1200 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                {/* Premium Badge */}
                <div className="inline-flex items-center w-fit rounded-full bg-primary/15 backdrop-blur-md border border-primary/30 px-8 py-4 text-sm font-semibold text-primary shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <Car className="mr-3 h-5 w-5" />
                  <span data-editable="badge">Location de Véhicules Premium</span>
                </div>

                {/* Main Heading with Enhanced Typography */}
                <div className="space-y-8">
                  <h1 className="text-5xl font-bold leading-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
                    <span data-editable="title" className="block">
                      Conduisez
                    </span>
                    <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-300% animate-gradient">
                      <span data-editable="subtitle">L'Excellence</span>
                    </span>
                  </h1>

                  <p className="text-xl text-muted-foreground sm:text-2xl lg:text-3xl leading-relaxed max-w-3xl font-light">
                    <span data-editable="description">
                      Découvrez notre collection exclusive de véhicules haut de gamme. Chaque trajet
                      devient une expérience exceptionnelle avec notre flotte soigneusement
                      sélectionnée.
                    </span>
                  </p>
                </div>

                {/* Enhanced CTA Buttons */}
                <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 hover:shadow-2xl px-12 py-8 text-xl font-bold shadow-xl transition-all duration-300 rounded-2xl group"
                    onClick={scrollToFlotte}
                  >
                    <Calendar className="mr-4 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
                    <span data-editable="cta-primary">Réserver Maintenant</span>
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-border bg-background/90 text-foreground hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:shadow-xl px-12 py-8 text-xl font-bold backdrop-blur-md shadow-lg transition-all duration-300 rounded-2xl group"
                    onClick={scrollToFlotte}
                  >
                    <MapPin className="mr-4 h-6 w-6 group-hover:bounce transition-all duration-300" />
                    <span data-editable="cta-secondary">Explorer la Flotte</span>
                  </Button>
                </div>

                {/* Enhanced Stats Grid */}
                <div className="grid grid-cols-2 gap-10 pt-16 sm:grid-cols-4">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className={`text-center group cursor-pointer transition-all duration-700 delay-${index * 150} hover:scale-110 ${
                        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                      }`}
                    >
                      <div className="flex items-center justify-center space-x-2 mb-3">
                        <span className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                          {stat.number}
                        </span>
                        {stat.icon && (
                          <stat.icon className="h-7 w-7 text-primary group-hover:text-accent transition-colors duration-300" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground font-semibold tracking-wide uppercase group-hover:text-foreground transition-colors duration-300">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column - Enhanced Feature Cards */}
              <div
                className={`lg:col-span-5 flex items-center justify-center transition-all duration-1200 delay-400 ${
                  isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
              >
                <div className="grid gap-8 w-full max-w-lg">
                  {features.map((feature, index) => (
                    <Card
                      key={index}
                      className={`bg-card/95 backdrop-blur-lg border border-border/60 p-10 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-3 rounded-3xl group cursor-pointer ${
                        index === 1 ? 'lg:translate-x-12' : index === 2 ? 'lg:translate-x-6' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-6">
                        <div
                          className={`rounded-2xl p-5 ${feature.color} group-hover:scale-125 group-hover:rotate-6 transition-all duration-500`}
                        >
                          <feature.icon className="h-8 w-8" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-xl text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                            <span data-editable={`feature${index + 1}-title`}>{feature.title}</span>
                          </h3>
                          <p className="text-muted-foreground leading-relaxed text-lg">
                            <span data-editable={`feature${index + 1}-desc`}>
                              {feature.description}
                            </span>
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="flex justify-center pb-16">
          <button
            onClick={scrollToFlotte}
            className="group flex flex-col items-center space-y-4 text-muted-foreground transition-all duration-500 hover:text-foreground hover:scale-125"
            aria-label="Découvrir notre flotte de véhicules"
          >
            <span className="text-base font-bold tracking-wider uppercase opacity-80 group-hover:opacity-100 transition-opacity duration-300">
              <span data-editable="scroll-text">Découvrir Notre Flotte</span>
            </span>
            <div className="relative">
              <ChevronDown className="h-8 w-8 animate-bounce group-hover:text-primary group-hover:animate-pulse transition-all duration-300" />
              <div className="absolute inset-0 rounded-full bg-primary/30 scale-150 opacity-0 group-hover:opacity-100 blur-md transition-all duration-500" />
            </div>
          </button>
        </div>
      </div>

      {/* Enhanced Image Navigation Indicators */}
      <div className="absolute bottom-32 left-1/2 z-20 flex -translate-x-1/2 space-x-4 lg:left-16 lg:translate-x-0">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`h-4 w-16 rounded-full transition-all duration-500 hover:scale-110 ${
              index === currentImageIndex
                ? 'bg-primary shadow-lg shadow-primary/50 scale-110'
                : 'bg-background/50 hover:bg-background/70 backdrop-blur-sm'
            }`}
            aria-label={`Voir l'image ${index + 1}`}
          />
        ))}
      </div>

      {/* Decorative Design Elements */}
      <div className="absolute top-1/4 right-0 w-2 h-40 bg-gradient-to-b from-primary via-accent to-primary opacity-70 rounded-l-full" />
      <div className="absolute bottom-1/3 left-0 w-2 h-32 bg-gradient-to-t from-accent via-primary to-accent opacity-70 rounded-r-full" />

      {/* Corner Accents */}
      <div className="absolute top-8 right-8 w-16 h-16 border-t-4 border-r-4 border-primary/30 rounded-tr-3xl" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-4 border-l-4 border-accent/30 rounded-bl-3xl" />
    </section>
  );
}
