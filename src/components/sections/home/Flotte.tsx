'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import {
  Car,
  Users,
  Fuel,
  Settings,
  Star,
  ArrowRight,
  CheckCircle,
  MapPin,
  Calendar,
  Shield,
} from 'lucide-react';

interface CarFeature {
  icon: React.ReactNode;
  label: string;
}

interface Car {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  passengers: number;
  transmission: string;
  fuel: string;
  features: CarFeature[];
  popular?: boolean;
  premium?: boolean;
}

export default function Flotte() {
  const navigate = useSmartNavigation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredCar, setHoveredCar] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { id: 'all', label: 'Tous les véhicules' },
    { id: 'economique', label: 'Économique' },
    { id: 'berline', label: 'Berline' },
    { id: 'suv', label: 'SUV' },
    { id: 'luxe', label: 'Luxe' },
    { id: 'electrique', label: 'Électrique' },
  ];

  const cars: Car[] = [
    {
      id: '1',
      name: 'Peugeot 208',
      category: 'economique',
      image: 'https://images.unsplash.com/photo-1549399736-8e8c2b0e8b6b?w=600&h=400&fit=crop',
      price: 35,
      originalPrice: 45,
      rating: 4.8,
      reviews: 124,
      passengers: 5,
      transmission: 'Manuelle',
      fuel: 'Essence',
      features: [
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Climatisation' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Bluetooth' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'GPS' },
      ],
      popular: true,
    },
    {
      id: '2',
      name: 'BMW Série 3',
      category: 'berline',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop',
      price: 89,
      rating: 4.9,
      reviews: 89,
      passengers: 5,
      transmission: 'Automatique',
      fuel: 'Essence',
      features: [
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Cuir' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Navigation' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Caméra' },
      ],
      premium: true,
    },
    {
      id: '3',
      name: 'Audi Q5',
      category: 'suv',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop',
      price: 125,
      rating: 4.9,
      reviews: 156,
      passengers: 7,
      transmission: 'Automatique',
      fuel: 'Diesel',
      features: [
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Quattro' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Toit ouvrant' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Assistance' },
      ],
      premium: true,
    },
    {
      id: '4',
      name: 'Tesla Model 3',
      category: 'electrique',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop',
      price: 95,
      rating: 4.7,
      reviews: 203,
      passengers: 5,
      transmission: 'Automatique',
      fuel: 'Électrique',
      features: [
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Autopilot' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Supercharge' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Écran tactile' },
      ],
      popular: true,
    },
    {
      id: '5',
      name: 'Mercedes Classe S',
      category: 'luxe',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop',
      price: 199,
      rating: 5.0,
      reviews: 67,
      passengers: 5,
      transmission: 'Automatique',
      fuel: 'Essence',
      features: [
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Massage' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Champagne' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Chauffeur' },
      ],
      premium: true,
    },
    {
      id: '6',
      name: 'Renault Clio',
      category: 'economique',
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop',
      price: 29,
      originalPrice: 39,
      rating: 4.6,
      reviews: 98,
      passengers: 5,
      transmission: 'Manuelle',
      fuel: 'Essence',
      features: [
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Radio' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'USB' },
        { icon: <CheckCircle className="w-4 h-4" />, label: 'Airbags' },
      ],
    },
  ];

  const filteredCars =
    selectedCategory === 'all' ? cars : cars.filter(car => car.category === selectedCategory);

  const handleReservation = (carId: string) => {
    // In a real app, this would navigate to booking page
    console.log('Réservation pour:', carId);
  };

  return (
    <section id="flotte" className="bg-background py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Car className="w-4 h-4 mr-2" />
            <span data-editable="badge">Notre Flotte Premium</span>
          </Badge>

          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            <span data-editable="title">Découvrez Nos Véhicules</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Une sélection premium de véhicules pour tous vos besoins. De l'économique au luxe,
              trouvez la voiture parfaite pour votre voyage.
            </span>
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {categories.map(category => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className={`transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground border-border'
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car, index) => (
            <Card
              key={car.id}
              className={`group relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              onMouseEnter={() => setHoveredCar(car.id)}
              onMouseLeave={() => setHoveredCar(null)}
            >
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                {car.popular && (
                  <Badge className="bg-accent text-accent-foreground">Populaire</Badge>
                )}
                {car.premium && (
                  <Badge className="bg-primary text-primary-foreground">Premium</Badge>
                )}
              </div>

              {/* Discount Badge */}
              {car.originalPrice && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge
                    variant="destructive"
                    className="bg-destructive text-destructive-foreground"
                  >
                    -{Math.round(((car.originalPrice - car.price) / car.originalPrice) * 100)}%
                  </Badge>
                </div>
              )}

              {/* Car Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredCar === car.id ? 'scale-110' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <CardContent className="p-6">
                {/* Car Name & Rating */}
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                    {car.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-muted-foreground">
                      {car.rating} ({car.reviews})
                    </span>
                  </div>
                </div>

                {/* Car Specs */}
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{car.passengers}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Settings className="w-4 h-4" />
                    <span>{car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Fuel className="w-4 h-4" />
                    <span>{car.fuel}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {car.features.slice(0, 3).map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="text-primary">{feature.icon}</span>
                      <span>{feature.label}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary">{car.price}€</span>
                    {car.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {car.originalPrice}€
                      </span>
                    )}
                    <span className="text-sm text-muted-foreground">/jour</span>
                  </div>

                  <Button
                    onClick={() => handleReservation(car.id)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 group/btn"
                  >
                    Réserver
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </CardContent>

              {/* Hover Overlay */}
              <div
                className={`absolute inset-0 bg-primary/5 transition-opacity duration-300 ${
                  hoveredCar === car.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-card-foreground mb-2">
                  <span data-editable="guarantee">Garantie Totale</span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="guarantee-desc">Assurance tous risques incluse</span>
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-card-foreground mb-2">
                  <span data-editable="pickup">Prise en Charge</span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="pickup-desc">Livraison gratuite en ville</span>
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-card-foreground mb-2">
                  <span data-editable="flexible">Flexibilité</span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="flexible-desc">Annulation gratuite 24h avant</span>
                </p>
              </div>
            </div>

            <p className="text-lg text-muted-foreground mb-6">
              <span data-editable="cta-text">
                Besoin d'aide pour choisir ? Notre équipe est là pour vous conseiller.
              </span>
            </p>

            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              <span data-editable="contact-btn">Contactez-nous</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
