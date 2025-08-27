'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@/components/ui/navigation-menu';
import { CalendarIcon, CheckCircle2, Clock, DollarSign, MapPin, Phone, Mail, Star, Shield, Leaf, Users, ArrowRight, Home, Building2, Sparkles, Zap, Menu, X } from 'lucide-react';
import { format } from 'date-fns';

const services = [
  {
    id: 'office-cleaning',
    name: 'Office Cleaning',
    description: 'Professional commercial cleaning for offices and workspaces',
    price: 'From $45/hr',
    features: ['Desk sanitization', 'Floor cleaning', 'Waste management', 'Kitchen areas'],
    icon: Building2
  },
  {
    id: 'end-of-lease',
    name: 'End of Lease Cleaning',
    description: 'Comprehensive cleaning to get your bond back guaranteed',
    price: 'From $299',
    features: ['Bond-back guarantee', 'Deep kitchen clean', 'Bathroom deep clean', 'Carpet cleaning'],
    icon: Home
  },
  {
    id: 'steam-cleaning',
    name: 'Steam Cleaning',
    description: 'Deep steam cleaning for carpets, upholstery and rugs',
    price: 'From $89/room',
    features: ['Carpet steam cleaning', 'Upholstery cleaning', 'Stain removal', 'Quick drying'],
    icon: Sparkles
  },
  {
    id: 'general-cleaning',
    name: 'General Cleaning',
    description: 'Regular home cleaning service tailored to your needs',
    price: 'From $35/hr',
    features: ['Weekly/Fortnightly', 'All rooms included', 'Flexible scheduling', 'Eco-friendly products'],
    icon: Zap
  }
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Bondi, NSW',
    rating: 5,
    text: 'Absolutely outstanding service! They got my full bond back on my rental property. Professional, thorough, and reliable.',
  },
  {
    name: 'Michael Chen',
    location: 'Surry Hills, NSW',
    rating: 5,
    text: 'Our office has never looked better. The team is punctual, efficient, and pays attention to every detail.',
  },
  {
    name: 'Emma Williams',
    location: 'Paddington, NSW',
    rating: 5,
    text: 'I love coming home to a spotless house every week. Sparkle & Shine has made my life so much easier!',
  },
];

const faqs = [
  {
    question: 'Do you provide all cleaning supplies and equipment?',
    answer: 'Yes, we bring all professional-grade cleaning supplies, equipment, and eco-friendly products. You don\'t need to provide anything.',
  },
  {
    question: 'What is your bond-back guarantee?',
    answer: 'For end-of-lease cleaning, we guarantee your bond back or we\'ll re-clean for free. Our success rate is 99.8%.',
  },
  {
    question: 'Are you insured?',
    answer: 'Absolutely! We carry comprehensive public liability insurance and all our cleaners are police-checked.',
  },
];

export default function HomePage() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState();
  const [timeSlot, setTimeSlot] = useState('');
  const [bookingStep, setBookingStep] = useState(1);
  const [estimate, setEstimate] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    bedrooms: '',
    bathrooms: '',
    notes: ''
  });

  const calculateEstimate = () => {
    let basePrice = 0;
    const bedrooms = parseInt(formData.bedrooms) || 0;
    const bathrooms = parseInt(formData.bathrooms) || 0;

    switch (selectedService) {
      case 'office-cleaning':
        basePrice = 45 * 3; // 3 hours minimum
        break;
      case 'end-of-lease':
        basePrice = 299 + (bedrooms * 50) + (bathrooms * 30);
        break;
      case 'steam-cleaning':
        basePrice = 89 * (bedrooms + 1); // bedrooms + living room
        break;
      case 'general-cleaning':
        basePrice = 35 * 3; // 3 hours minimum
        break;
      default:
        basePrice = 0;
    }
    
    setEstimate(basePrice);
    return basePrice;
  };

  const handleNext = () => {
    if (bookingStep === 1 && selectedService) {
      calculateEstimate();
      setBookingStep(2);
    } else if (bookingStep === 2 && selectedDate && timeSlot) {
      setBookingStep(3);
    }
  };

  const handleSubmit = async () => {
    // Here you would submit to your API
    alert(`Booking request submitted! Service: ${selectedService}, Date: ${format(selectedDate, 'PPP')}, Time: ${timeSlot}, Estimate: $${estimate}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-primary">
                  <span className="text-blue-600">Sparkle</span> & <span className="text-green-600">Shine</span>
                </h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#services" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Services
                </a>
                <a href="#pricing" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Pricing
                </a>
                <a href="#about" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  About
                </a>
                <a href="#testimonials" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Reviews
                </a>
                <a href="#faq" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  FAQ
                </a>
                <a href="#contact" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Contact
                </a>
              </div>
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                (02) 1234 5678
              </Button>
              <Sheet>
                <SheetTrigger asChild>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    Get Quote
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-full max-w-md">
                  <SheetHeader>
                    <SheetTitle>Get Your Instant Quote</SheetTitle>
                    <SheetDescription>
                      Complete these steps to get your personalized cleaning quote
                    </SheetDescription>
                  </SheetHeader>
                  
                  <div className="mt-6">
                    {bookingStep === 1 && (
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="service">Select Your Service</Label>
                          <Select value={selectedService} onValueChange={setSelectedService}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Choose a cleaning service" />
                            </SelectTrigger>
                            <SelectContent>
                              {services.map((service) => (
                                <SelectItem key={service.id} value={service.id}>
                                  <div className="flex items-center">
                                    <service.icon className="w-4 h-4 mr-2" />
                                    {service.name} - {service.price}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        {selectedService && (
                          <>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="bedrooms">Bedrooms</Label>
                                <Select value={formData.bedrooms} onValueChange={(value) => setFormData({...formData, bedrooms: value})}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="0" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {[0, 1, 2, 3, 4, 5].map(num => (
                                      <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="bathrooms">Bathrooms</Label>
                                <Select value={formData.bathrooms} onValueChange={(value) => setFormData({...formData, bathrooms: value})}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="0" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {[0, 1, 2, 3, 4].map(num => (
                                      <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            
                            <Button onClick={handleNext} className="w-full" disabled={!selectedService}>
                              Continue to Date & Time
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </>
                        )}
                      </div>
                    )}
                    
                    {bookingStep === 2 && (
                      <div className="space-y-4">
                        <div>
                          <Label>Select Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-start">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={setSelectedDate}
                                disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                        
                        <div>
                          <Label>Preferred Time</Label>
                          <Select value={timeSlot} onValueChange={setTimeSlot}>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose time slot" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="morning">Morning (8:00 AM - 12:00 PM)</SelectItem>
                              <SelectItem value="afternoon">Afternoon (12:00 PM - 5:00 PM)</SelectItem>
                              <SelectItem value="evening">Evening (5:00 PM - 8:00 PM)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="bg-primary/10 p-4 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">Estimated Price:</span>
                            <span className="text-2xl font-bold text-primary">${estimate}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Final price may vary based on property condition
                          </p>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button onClick={() => setBookingStep(1)} variant="outline" className="flex-1">
                            Back
                          </Button>
                          <Button onClick={handleNext} className="flex-1" disabled={!selectedDate || !timeSlot}>
                            Continue
                          </Button>
                        </div>
                      </div>
                    )}
                    
                    {bookingStep === 3 && (
                      <div className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="name">Full Name</Label>
                            <Input 
                              id="name" 
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                              placeholder="Enter your full name" 
                            />
                          </div>
                          <div>
                            <Label htmlFor="email">Email</Label>
                            <Input 
                              id="email" 
                              type="email"
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              placeholder="Enter your email" 
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone</Label>
                            <Input 
                              id="phone" 
                              value={formData.phone}
                              onChange={(e) => setFormData({...formData, phone: e.target.value})}
                              placeholder="Enter your phone number" 
                            />
                          </div>
                          <div>
                            <Label htmlFor="address">Property Address</Label>
                            <Textarea 
                              id="address" 
                              value={formData.address}
                              onChange={(e) => setFormData({...formData, address: e.target.value})}
                              placeholder="Enter the full address for cleaning" 
                            />
                          </div>
                          <div>
                            <Label htmlFor="notes">Special Notes (Optional)</Label>
                            <Textarea 
                              id="notes" 
                              value={formData.notes}
                              onChange={(e) => setFormData({...formData, notes: e.target.value})}
                              placeholder="Any special requirements or access instructions" 
                            />
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div className="bg-muted p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Booking Summary</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Service:</span>
                              <span>{services.find(s => s.id === selectedService)?.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Date:</span>
                              <span>{selectedDate ? format(selectedDate, 'PPP') : ''}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Time:</span>
                              <span>{timeSlot}</span>
                            </div>
                            <Separator className="my-2" />
                            <div className="flex justify-between font-medium">
                              <span>Estimated Total:</span>
                              <span>${estimate}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button onClick={() => setBookingStep(2)} variant="outline" className="flex-1">
                            Back
                          </Button>
                          <Button onClick={handleSubmit} className="flex-1">
                            Book Now
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
                <a href="#services" className="text-gray-600 hover:text-primary block px-3 py-2 text-base font-medium">
                  Services
                </a>
                <a href="#pricing" className="text-gray-600 hover:text-primary block px-3 py-2 text-base font-medium">
                  Pricing
                </a>
                <a href="#about" className="text-gray-600 hover:text-primary block px-3 py-2 text-base font-medium">
                  About
                </a>
                <a href="#testimonials" className="text-gray-600 hover:text-primary block px-3 py-2 text-base font-medium">
                  Reviews
                </a>
                <a href="#faq" className="text-gray-600 hover:text-primary block px-3 py-2 text-base font-medium">
                  FAQ
                </a>
                <a href="#contact" className="text-gray-600 hover:text-primary block px-3 py-2 text-base font-medium">
                  Contact
                </a>
                <div className="pt-2 border-t">
                  <Button variant="outline" size="sm" className="w-full mb-2">
                    <Phone className="w-4 h-4 mr-2" />
                    (02) 1234 5678
                  </Button>
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                        Get Quote
                      </Button>
                    </SheetTrigger>
                    <SheetContent className="w-full max-w-md">
                      <SheetHeader>
                        <SheetTitle>Get Your Instant Quote</SheetTitle>
                        <SheetDescription>
                          Complete these steps to get your personalized cleaning quote
                        </SheetDescription>
                      </SheetHeader>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-blue-100 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <Badge className="mb-4" variant="secondary">
                  #1 Rated Cleaning Service
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                  Professional Cleaning Services You Can Trust
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  From office spaces to end-of-lease cleaning, we deliver spotless results with our insured, police-checked team. Get your instant quote in 60 seconds.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button size="lg" className="text-lg px-8 py-4">
                      Get Instant Quote
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-full max-w-md">
                    <SheetHeader>
                      <SheetTitle>Get Your Instant Quote</SheetTitle>
                      <SheetDescription>
                        Complete these steps to get your personalized cleaning quote
                      </SheetDescription>
                    </SheetHeader>
                    
                    <div className="mt-6">
                      {bookingStep === 1 && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="service">Select Your Service</Label>
                            <Select value={selectedService} onValueChange={setSelectedService}>
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Choose a cleaning service" />
                              </SelectTrigger>
                              <SelectContent>
                                {services.map((service) => (
                                  <SelectItem key={service.id} value={service.id}>
                                    <div className="flex items-center">
                                      <service.icon className="w-4 h-4 mr-2" />
                                      {service.name} - {service.price}
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          
                          {selectedService && (
                            <>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="bedrooms">Bedrooms</Label>
                                  <Select value={formData.bedrooms} onValueChange={(value) => setFormData({...formData, bedrooms: value})}>
                                    <SelectTrigger>
                                      <SelectValue placeholder="0" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {[0, 1, 2, 3, 4, 5].map(num => (
                                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label htmlFor="bathrooms">Bathrooms</Label>
                                  <Select value={formData.bathrooms} onValueChange={(value) => setFormData({...formData, bathrooms: value})}>
                                    <SelectTrigger>
                                      <SelectValue placeholder="0" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {[0, 1, 2, 3, 4].map(num => (
                                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              
                              <Button onClick={handleNext} className="w-full" disabled={!selectedService}>
                                Continue to Date & Time
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </Button>
                            </>
                          )}
                        </div>
                      )}
                      
                      {bookingStep === 2 && (
                        <div className="space-y-4">
                          <div>
                            <Label>Select Date</Label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button variant="outline" className="w-full justify-start">
                                  <CalendarIcon className="mr-2 h-4 w-4" />
                                  {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar
                                  mode="single"
                                  selected={selectedDate}
                                  onSelect={setSelectedDate}
                                  disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                                />
                              </PopoverContent>
                            </Popover>
                          </div>
                          
                          <div>
                            <Label>Preferred Time</Label>
                            <Select value={timeSlot} onValueChange={setTimeSlot}>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose time slot" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="morning">Morning (8:00 AM - 12:00 PM)</SelectItem>
                                <SelectItem value="afternoon">Afternoon (12:00 PM - 5:00 PM)</SelectItem>
                                <SelectItem value="evening">Evening (5:00 PM - 8:00 PM)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="bg-primary/10 p-4 rounded-lg">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">Estimated Price:</span>
                              <span className="text-2xl font-bold text-primary">${estimate}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              Final price may vary based on property condition
                            </p>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button onClick={() => setBookingStep(1)} variant="outline" className="flex-1">
                              Back
                            </Button>
                            <Button onClick={handleNext} className="flex-1" disabled={!selectedDate || !timeSlot}>
                              Continue
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      {bookingStep === 3 && (
                        <div className="space-y-4">
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="name">Full Name</Label>
                              <Input 
                                id="name" 
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                placeholder="Enter your full name" 
                              />
                            </div>
                            <div>
                              <Label htmlFor="email">Email</Label>
                              <Input 
                                id="email" 
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                placeholder="Enter your email" 
                              />
                            </div>
                            <div>
                              <Label htmlFor="phone">Phone</Label>
                              <Input 
                                id="phone" 
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                placeholder="Enter your phone number" 
                              />
                            </div>
                            <div>
                              <Label htmlFor="address">Property Address</Label>
                              <Textarea 
                                id="address" 
                                value={formData.address}
                                onChange={(e) => setFormData({...formData, address: e.target.value})}
                                placeholder="Enter the full address for cleaning" 
                              />
                            </div>
                            <div>
                              <Label htmlFor="notes">Special Notes (Optional)</Label>
                              <Textarea 
                                id="notes" 
                                value={formData.notes}
                                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                                placeholder="Any special requirements or access instructions" 
                              />
                            </div>
                          </div>
                          
                          <Separator />
                          
                          <div className="bg-muted p-4 rounded-lg">
                            <h4 className="font-medium mb-2">Booking Summary</h4>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span>Service:</span>
                                <span>{services.find(s => s.id === selectedService)?.name}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Date:</span>
                                <span>{selectedDate ? format(selectedDate, 'PPP') : ''}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Time:</span>
                                <span>{timeSlot}</span>
                              </div>
                              <Separator className="my-2" />
                              <div className="flex justify-between font-medium">
                                <span>Estimated Total:</span>
                                <span>${estimate}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button onClick={() => setBookingStep(2)} variant="outline" className="flex-1">
                              Back
                            </Button>
                            <Button onClick={handleSubmit} className="flex-1">
                              Book Now
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </SheetContent>
                </Sheet>
                
                <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Fully Insured</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Police Checked</span>
                </div>
                <div className="flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Eco-Friendly</span>
                </div>
              </div>
            </div>
            
            <div className="lg:order-1">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/4440659/pexels-photo-4440659.jpeg"
                  alt="Professional cleaning service"
                  className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm font-medium">4.9/5</span>
                  </div>
                  <p className="text-sm text-muted-foreground">500+ Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">Our Cleaning Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional cleaning solutions tailored to your needs. From one-time deep cleans to regular maintenance.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <span className="text-2xl font-bold text-primary">{service.price}</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="about" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">Why Choose Sparkle & Shine?</h2>
            <p className="text-xl text-muted-foreground">Professional cleaning services you can trust</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Fully Insured & Bonded</h3>
                <p className="text-muted-foreground">Complete peace of mind with comprehensive insurance coverage and bonded cleaners.</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Police-Checked Team</h3>
                <p className="text-muted-foreground">All our cleaners undergo thorough police background checks for your security.</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Eco-Friendly Products</h3>
                <p className="text-muted-foreground">We use environmentally safe cleaning products that are safe for your family and pets.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section - How It Works */}
      <section id="pricing" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">How It Works</h2>
            <p className="text-xl text-muted-foreground">Simple steps to get your space spotless</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Choose Service',
                description: 'Select the cleaning service that fits your needs and get an instant quote.'
              },
              {
                step: '2',
                title: 'Pick Date & Time',
                description: 'Choose a convenient date and time slot that works with your schedule.'
              },
              {
                step: '3',
                title: 'We Clean',
                description: 'Our professional team arrives on time with all equipment and supplies.'
              },
              {
                step: '4',
                title: 'You Relax',
                description: 'Enjoy your spotless space while we take care of the cleaning.'
              }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">What Our Customers Say</h2>
            <p className="text-xl text-muted-foreground">Join hundreds of satisfied customers across Sydney</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section id="faq" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Get answers to common questions</p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-left">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All FAQs
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-white">
            <CardContent className="text-center py-16">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-xl mb-8 text-primary-foreground/80">
                Join hundreds of happy customers and experience the difference professional cleaning makes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                      Get Free Quote
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-full max-w-md">
                    <SheetHeader>
                      <SheetTitle>Get Your Free Quote</SheetTitle>
                      <SheetDescription>
                        Complete these steps to get your personalized cleaning quote
                      </SheetDescription>
                    </SheetHeader>
                  </SheetContent>
                </Sheet>
                <Button size="lg" variant="outline" className="text-lg px-8 py-4 bg-white text-primary hover:bg-gray-50">
                  <Phone className="w-5 h-5 mr-2" />
                  Call (02) 1234 5678
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Sparkle & Shine Cleaning</h3>
              <p className="text-muted-foreground mb-4">
                Professional cleaning services you can trust. Serving Sydney with excellence since 2018.
              </p>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm">Fully Licensed & Insured</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Office Cleaning</li>
                <li>End of Lease Cleaning</li>
                <li>Steam Cleaning</li>
                <li>General Cleaning</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>(02) 1234 5678</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>hello@sparkleshine.com.au</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Serving Sydney Metro</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Business Hours</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Mon - Fri:</span>
                  <span>7am - 7pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>8am - 6pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>9am - 5pm</span>
                </div>
              </div>
            </div>
          </div>
          
          <Separator className="mb-8" />
          
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © 2024 Sparkle & Shine Cleaning. All rights reserved. ABN: 12 345 678 901
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}