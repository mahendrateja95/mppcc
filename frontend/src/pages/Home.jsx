import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { 
  Shield, User, UserCheck, MapPin, FileText, MessageSquare, 
  AlertTriangle, BookOpen, FileCheck, ChevronRight, Phone, 
  Mail, Book, Globe, TrendingUp, Award, Users, Building, 
  Leaf, CheckCircle, ArrowRight, Star, Calendar, Download, 
  ExternalLink, X, BarChart3
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { mockData } from '../data/mock';
import HeadOfficesModal from '../components/HeadOfficesModal';

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentBoardMessageIndex, setCurrentBoardMessageIndex] = useState(0);
  const [isHeadOfficesModalOpen, setIsHeadOfficesModalOpen] = useState(false);

  // Carousel images array - Mixed environmental and pollution control themed images
  const carouselImages = [
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070', // Forest landscape with trees and nature
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070', // Mountain landscape with clear blue sky
    'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=2070', // Industrial pollution monitoring and control
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % carouselImages.length
      );
    }, 2000); // Change image every 2 seconds

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  // Board message auto-rotation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBoardMessageIndex((prevIndex) => 
        (prevIndex + 1) % mockData.boardMessages.length
      );
    }, 5000); // Change message every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const iconMap = {
    Shield: Shield,
    User: User,
    UserCheck: UserCheck,
    MapPin: MapPin,
    FileText: FileText,
    MessageSquare: MessageSquare,
    AlertTriangle: AlertTriangle,
    BookOpen: BookOpen,
    FileCheck: FileCheck
  };

  const getLoginIcon = (iconName) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon className="h-8 w-8" /> : null;
  };

  const getServiceIcon = (iconName) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon className="h-6 w-6" /> : null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Hero Section with Carousel */}
      <section className="relative min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] overflow-hidden">
        {/* Carousel Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 transform ${
                index === currentImageIndex 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-105'
              }`}
              style={{
                backgroundImage: `url('${image}')`
              }}
            ></div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-5"></div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2 sm:space-x-3">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-white shadow-lg scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          onClick={() => setCurrentImageIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)}
          className="absolute left-2 sm:left-6 top-1/2 transform -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110"
        >
          <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6 text-white rotate-180" />
        </button>
        <button
          onClick={() => setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)}
          className="absolute right-2 sm:right-6 top-1/2 transform -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110"
        >
          <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
        </button>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 flex items-center min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
          <div className="text-white max-w-4xl space-y-4 sm:space-y-6 lg:space-y-8">
            <div className="space-y-2 sm:space-y-4">
              <Badge className="bg-blue-600/90 text-white border-blue-500 px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium">
                <Leaf className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Environmental Excellence
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
                Integrated Consent Management System
              </h2>
              <div className="h-1 w-16 sm:w-24 bg-blue-600 rounded-full"></div>
            </div>
            
            <p className="text-sm sm:text-lg lg:text-xl text-gray-100 leading-relaxed max-w-3xl">
              A comprehensive digital platform designed to streamline environmental consent processes, 
              enhance transparency, and promote sustainable industrial growth across Madhya Pradesh.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base">
                <FileText className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Apply for Consent
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-800 px-4 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base"
                onClick={() => setIsHeadOfficesModalOpen(true)}
              >
                <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Learn More
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 sm:flex sm:items-center sm:gap-8 pt-4">
              <div className="text-center">
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-emerald-300">66K+</div>
                <div className="text-xs sm:text-sm text-blue-200">Industries Registered</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-emerald-300">134K+</div>
                <div className="text-xs sm:text-sm text-blue-200">Consents Processed</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-emerald-300">21K+</div>
                <div className="text-xs sm:text-sm text-blue-200">Healthcare Facilities</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-10 sm:top-20 left-4 sm:left-10 w-12 h-12 sm:w-20 sm:h-20 bg-emerald-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-4 sm:right-10 w-20 h-20 sm:w-32 sm:h-32 bg-blue-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      </section>

      {/* Login Portals Section */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Access Portals</h3>
            <p className="text-gray-600">Secure login access for different user types</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockData.loginPortals.map((portal) => (
              <Card
                key={portal.id}
                className="bg-white border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-lg ${
                      portal.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      portal.color === 'green' ? 'bg-emerald-100 text-emerald-600' :
                      'bg-purple-100 text-purple-600'
                    } group-hover:scale-110 transition-transform duration-300`}>
                      {getLoginIcon(portal.icon)}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">{portal.name}</h4>
                      <p className="text-sm text-gray-600">Secure Access Portal</p>
                    </div>
                  </div>
                  <Button 
                    className={`w-full h-10 font-medium rounded-lg shadow-md transition-all duration-300 ${
                      portal.color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
                      portal.color === 'green' ? 'bg-emerald-600 hover:bg-emerald-700' :
                      'bg-purple-600 hover:bg-purple-700'
                    }`}
                  >
                    Login Now
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="grid grid-cols-12 gap-8">
          {/* Enhanced Left Sidebar */}
          <div className="col-span-12 lg:col-span-4 space-y-8 bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50">
            {/* Quick Actions */}
            <Card className="shadow-xl border-2 border-gray-200 hover:shadow-2xl hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-1 bg-white">
              <CardHeader className="bg-gradient-to-r from-slate-100 to-blue-50 border-b border-gray-200">
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Star className="h-5 w-5 text-blue-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-3 bg-gradient-to-br from-white to-blue-50/30">
                <Button className="w-full justify-start bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg h-12 transition-all duration-300 border-2 border-emerald-500">
                  <FileText className="h-5 w-5 mr-3" />
                  Apply for New Consent
                </Button>
                <Button variant="outline" className="w-full justify-start border-2 border-blue-300 text-blue-700 hover:bg-blue-50 rounded-lg h-12 transition-all duration-300 bg-white">
                  <CheckCircle className="h-5 w-5 mr-3" />
                  Track Application Status
                </Button>
                <Button variant="outline" className="w-full justify-start border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 rounded-lg h-12 transition-all duration-300 bg-white">
                  <Download className="h-5 w-5 mr-3" />
                  Download Certificate
                </Button>
              </CardContent>
            </Card>

            {/* Enhanced Circular and Notices */}
            <Card className="shadow-xl border-2 border-gray-200 hover:shadow-2xl hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-1 bg-white">
              <CardHeader className="bg-gradient-to-r from-slate-100 to-blue-50 border-b border-gray-200">
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Latest Circulars & Notices
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4 bg-gradient-to-br from-gray-50 to-white">
                {mockData.circularNotices.map((notice) => (
                  <div 
                    key={notice.id} 
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-emerald-50 cursor-pointer transition-all duration-300 group border border-gray-200 hover:border-blue-300 bg-white"
                  >
                    <div className="p-2 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors duration-300 border border-red-200">
                      <FileText className="h-5 w-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 transition-colors duration-300 leading-relaxed">
                        {notice.title}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs px-2 py-1 border-gray-300">
                          {notice.date}
                        </Badge>
                        <ExternalLink className="h-3 w-3 text-gray-400 group-hover:text-blue-500 transition-colors duration-300" />
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-4 border-2 border-blue-300 text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-300 bg-white">
                  View All Notices
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* Enhanced Forms and Templates */}
            <Card className="shadow-xl border-2 border-gray-200 hover:shadow-2xl hover:border-emerald-300 transition-all duration-300 transform hover:-translate-y-1 bg-white">
              <CardHeader className="bg-gradient-to-r from-slate-100 to-blue-50 border-b border-gray-200">
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Download className="h-5 w-5 text-emerald-600" />
                  Forms & Templates
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-3 bg-gradient-to-br from-gray-50 to-white">
                {mockData.formsTemplates.map((form) => (
                  <div 
                    key={form.id} 
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-emerald-50 hover:to-blue-50 cursor-pointer transition-all duration-300 group border border-gray-200 hover:border-emerald-300 bg-white"
                  >
                    <div className="p-2 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors duration-300 border border-emerald-200">
                      <FileText className="h-4 w-4 text-emerald-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-900 group-hover:text-emerald-700 transition-colors duration-300 flex-1">
                      {form.title}
                    </span>
                    <Download className="h-4 w-4 text-gray-400 group-hover:text-emerald-500 transition-colors duration-300" />
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-4 border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all duration-300 bg-white">
                  Browse All Forms
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Right Content */}
          <div className="col-span-12 lg:col-span-8 space-y-12 bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50">
            {/* Enhanced Service Cards Grid */}
            <div className="space-y-6">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold text-gray-900">
                  Our Services
                </h2>
                <div className="h-1 w-24 bg-blue-600 rounded-full mx-auto"></div>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Comprehensive environmental management services designed to support sustainable industrial growth
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockData.serviceCards.map((service) => (
                  <Card 
                    key={service.id} 
                    className="border border-gray-200 shadow-md hover:shadow-lg hover:border-blue-300 transition-all duration-300 cursor-pointer group overflow-hidden bg-white"
                    onClick={() => service.title === 'Business Locations' ? setIsHeadOfficesModalOpen(true) : null}
                  >
                    <div className="h-1 bg-blue-600"></div>
                    <CardContent className="p-8 text-center space-y-4 bg-white group-hover:bg-blue-50 transition-all duration-300">
                      <div className="mx-auto w-16 h-16 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md group-hover:bg-blue-700 transition-all duration-300">
                        {getServiceIcon(service.icon)}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-700 transition-colors duration-300">
                        {service.title}
                      </h3>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Message from Board Section */}
            <div className="relative overflow-hidden">
              <Card className="relative border border-gray-200 shadow-lg bg-white overflow-hidden">
                {/* Clean Top Border */}
                <div className="h-1 bg-blue-600"></div>
                
                <CardHeader className="relative pb-2">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
                        <Users className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
                          Message from the Board
                        </CardTitle>
                        <p className="text-sm sm:text-base text-gray-600 font-medium mt-1">Leadership Vision & Direction</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <span className="text-sm font-semibold text-blue-700">Active</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="relative pt-4 sm:pt-6">
                  <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-6 lg:space-y-8">
                      {/* Quote Style Title */}
                      <div className="relative">
                        <div className="absolute -left-2 sm:-left-4 -top-1 sm:-top-2 text-4xl sm:text-6xl font-black text-gray-200 leading-none">"</div>
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight pl-6 sm:pl-8 font-serif italic">
                          {mockData.boardMessages[currentBoardMessageIndex].title}
                        </h3>
                        <div className="absolute -right-2 sm:-right-4 -bottom-1 sm:-bottom-2 text-4xl sm:text-6xl font-black text-gray-200 leading-none">"</div>
                      </div>

                      {/* Clean Divider */}
                      <div className="flex items-center gap-4">
                        <div className="h-px bg-gray-300 flex-1"></div>
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <div className="h-px bg-gray-300 flex-1"></div>
                      </div>

                      {/* Content */}
                      <div className="relative">
                        <p className="text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg font-light tracking-wide text-justify first-letter:text-3xl sm:first-letter:text-4xl lg:first-letter:text-5xl first-letter:font-bold first-letter:text-blue-600 first-letter:float-left first-letter:mr-2 sm:first-letter:mr-3 first-letter:mt-1">
                          {mockData.boardMessages[currentBoardMessageIndex].content}
                        </p>
                      </div>

                      {/* Clean Badges */}
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-4 sm:pt-6">
                        <Badge className="bg-blue-600 text-white border-0 px-3 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold shadow-md hover:bg-blue-700 transition-colors duration-300">
                          <Building className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          Government Initiative
                        </Badge>
                        <Badge className="bg-gray-600 text-white border-0 px-3 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold shadow-md hover:bg-gray-700 transition-colors duration-300">
                          <Leaf className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          Eco-Friendly
                        </Badge>
                        <Badge className="bg-blue-700 text-white border-0 px-3 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold shadow-md hover:bg-blue-800 transition-colors duration-300">
                          <Award className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          Excellence
                        </Badge>
                      </div>
                    </div>

                    {/* Visual Elements */}
                    <div className="lg:col-span-4 space-y-4 sm:space-y-6">
                      {/* Clean Image Display */}
                      <div className="relative group">
                        <div className="relative overflow-hidden rounded-lg shadow-lg">
                          <img 
                            src={mockData.boardMessages[currentBoardMessageIndex].image}
                            alt={mockData.boardMessages[currentBoardMessageIndex].imageAlt}
                            className="w-full h-48 sm:h-56 lg:h-64 object-cover transition-all duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/40"></div>
                          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                            <h4 className="text-white font-bold text-sm sm:text-base lg:text-lg mb-1 sm:mb-2">
                              {mockData.boardMessages[currentBoardMessageIndex].imageCaption}
                            </h4>
                            <p className="text-white/90 text-xs sm:text-sm">Pioneering sustainable practices</p>
                          </div>
                        </div>
                      </div>

                      {/* Clean Stats Cards */}
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200">
                          <div className="text-xl sm:text-2xl font-bold text-blue-700">15+</div>
                          <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Years Experience</div>
                        </div>
                        <div className="bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-200">
                          <div className="text-xl sm:text-2xl font-bold text-gray-700">500+</div>
                          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Projects Completed</div>
                        </div>
                      </div>

                      {/* Clean Call to Action */}
                      <Button 
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 sm:py-4 px-4 sm:px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group flex items-center justify-center gap-2 text-sm sm:text-base"
                        onClick={() => setIsHeadOfficesModalOpen(true)}
                      >
                        <span className="flex-shrink-0">Learn More About Our Vision</span>
                        <ArrowRight className="h-4 w-4 flex-shrink-0 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </div>
                  </div>

                  {/* Board Message Navigation Indicators */}
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
                    <div className="flex gap-2 sm:gap-3">
                      {mockData.boardMessages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentBoardMessageIndex(index)}
                          className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                            index === currentBoardMessageIndex
                              ? 'bg-blue-600 scale-125 shadow-md'
                              : 'bg-gray-300 hover:bg-gray-400'
                          }`}
                          aria-label={`View board message ${index + 1}`}
                        />
                      ))}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500 font-medium">
                      {currentBoardMessageIndex + 1} of {mockData.boardMessages.length}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Modern KPI Performance Dashboard */}
        <section className="mt-16 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Performance Dashboard
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-full mx-auto"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Real-time insights and analytics showcasing our environmental governance excellence
            </p>
          </div>

          {/* KPI Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Industries KPI */}
            <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 shadow-xl hover:shadow-2xl hover:border-l-4 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-200/30 rounded-full -translate-y-10 translate-x-10"></div>
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <Building className="h-8 w-8 text-blue-600" />
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">{mockData.industryStats.total.toLocaleString()}</div>
                    <div className="text-blue-600 text-sm font-medium">Total Industries</div>
                  </div>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
                <div className="text-xs text-blue-600 mt-2 font-medium">+12% from last month</div>
              </CardContent>
            </Card>

            {/* Healthcare Facilities KPI */}
            <Card className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100 shadow-xl hover:shadow-2xl hover:border-l-4 hover:border-emerald-500 transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-200/30 rounded-full -translate-y-10 translate-x-10"></div>
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-8 w-8 text-emerald-600" />
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">{mockData.healthCareFacilities.total.toLocaleString()}</div>
                    <div className="text-emerald-600 text-sm font-medium">Healthcare Facilities</div>
                  </div>
                </div>
                <div className="w-full bg-emerald-200 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
                <div className="text-xs text-emerald-600 mt-2 font-medium">+8% from last month</div>
              </CardContent>
            </Card>

            {/* Total Consents KPI */}
            <Card className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-purple-100 shadow-xl hover:shadow-2xl hover:border-l-4 hover:border-purple-500 transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-purple-200/30 rounded-full -translate-y-10 translate-x-10"></div>
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <FileCheck className="h-8 w-8 text-purple-600" />
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">{mockData.consentStats.totalConsents.toLocaleString()}</div>
                    <div className="text-purple-600 text-sm font-medium">Total Consents</div>
                  </div>
                </div>
                <div className="w-full bg-purple-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '78%'}}></div>
                </div>
                <div className="text-xs text-purple-600 mt-2 font-medium">+15% from last month</div>
              </CardContent>
            </Card>

            {/* Monthly Inspections KPI */}
            <Card className="relative overflow-hidden bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl hover:shadow-2xl hover:border-l-4 hover:border-orange-500 transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-orange-200/30 rounded-full -translate-y-10 translate-x-10"></div>
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="h-8 w-8 text-orange-600" />
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-800">{mockData.monthlyStats.inspectionsDone}</div>
                    <div className="text-orange-600 text-sm font-medium">Monthly Inspections</div>
                  </div>
                </div>
                <div className="w-full bg-orange-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{width: '65%'}}></div>
                </div>
                <div className="text-xs text-orange-600 mt-2 font-medium">+25% from last month</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts and Analytics Section */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Industry Categories Pie Chart */}
            <Card className="shadow-xl border-0 bg-white">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  Industry Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center">
                  <PieChart width={250} height={250}>
                    <Pie
                      data={[
                        { name: 'Red', value: mockData.industryStats.categories[0].count, fill: '#ef4444' },
                        { name: 'Orange', value: mockData.industryStats.categories[1].count, fill: '#f97316' },
                        { name: 'Green', value: mockData.industryStats.categories[2].count || 1, fill: '#22c55e' }
                      ]}
                      cx={125}
                      cy={125}
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="#ef4444" />
                      <Cell fill="#f97316" />
                      <Cell fill="#22c55e" />
                    </Pie>
                    <Tooltip formatter={(value) => [value.toLocaleString(), 'Count']} />
                  </PieChart>
                </div>
                <div className="space-y-2 mt-4">
                  {mockData.industryStats.categories.map((cat, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-red-500' : idx === 1 ? 'bg-orange-500' : 'bg-green-500'}`}></div>
                        <span className="text-gray-600">{cat.name}</span>
                      </div>
                      <span className="font-semibold text-gray-800">{cat.count.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Healthcare Categories Donut Chart */}
            <Card className="shadow-xl border-0 bg-white">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  Healthcare Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center">
                  <PieChart width={250} height={250}>
                    <Pie
                      data={[
                        { name: 'Small', value: mockData.healthCareFacilities.categories[0].count, fill: '#3b82f6' },
                        { name: 'Medium', value: mockData.healthCareFacilities.categories[1].count, fill: '#10b981' },
                        { name: 'Large', value: mockData.healthCareFacilities.categories[2].count, fill: '#8b5cf6' }
                      ]}
                      cx={125}
                      cy={125}
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="#3b82f6" />
                      <Cell fill="#10b981" />
                      <Cell fill="#8b5cf6" />
                    </Pie>
                    <Tooltip formatter={(value) => [value.toLocaleString(), 'Count']} />
                  </PieChart>
                </div>
                <div className="space-y-2 mt-4">
                  {mockData.healthCareFacilities.categories.map((cat, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-blue-500' : idx === 1 ? 'bg-emerald-500' : 'bg-purple-500'}`}></div>
                        <span className="text-gray-600">{cat.name}</span>
                      </div>
                      <span className="font-semibold text-gray-800">{cat.count.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Consent Status Chart */}
            <Card className="shadow-xl border-0 bg-white">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  Consent Applications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <BarChart width={280} height={200} data={[
                    { name: 'Granted', value: mockData.consentStats.applications.granted, fill: '#22c55e' },
                    { name: 'Rejected', value: mockData.consentStats.applications.rejected, fill: '#ef4444' },
                    { name: 'Pending', value: mockData.consentStats.applications.pending, fill: '#f59e0b' }
                  ]}>
                    <XAxis dataKey="name" tick={{fontSize: 12}} />
                    <YAxis tick={{fontSize: 12}} />
                    <Tooltip formatter={(value) => [value.toLocaleString(), 'Applications']} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-lg font-bold text-green-600">{mockData.consentStats.applications.granted.toLocaleString()}</div>
                    <div className="text-xs text-green-600">Granted</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="text-lg font-bold text-red-600">{mockData.consentStats.applications.rejected.toLocaleString()}</div>
                    <div className="text-xs text-red-600">Rejected</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <div className="text-lg font-bold text-yellow-600">{mockData.consentStats.applications.pending}</div>
                    <div className="text-xs text-yellow-600">Pending</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Trends and Statistics */}
          <div className="grid lg:grid-cols-2 gap-8 mt-8">
            {/* Monthly Performance Metrics */}
            <Card className="shadow-xl border-0 bg-gradient-to-br from-slate-50 to-blue-50">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                  Monthly Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">CTE This Month</span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">{mockData.monthlyStats.consentToEstablish}</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '70%'}}></div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">CTO This Month</span>
                    </div>
                    <div className="text-2xl font-bold text-emerald-600">{mockData.monthlyStats.consentToOperate}</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{width: '40%'}}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-800">Monthly Applications Status</h4>
                    <span className="text-sm text-gray-500">Current Month</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Granted</span>
                      </div>
                      <span className="font-semibold text-green-600">{mockData.monthlyStats.applications.granted}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <X className="h-4 w-4 text-red-500" />
                        <span className="text-sm">Rejected</span>
                      </div>
                      <span className="font-semibold text-red-600">{mockData.monthlyStats.applications.rejected}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm">Pending</span>
                      </div>
                      <span className="font-semibold text-yellow-600">{mockData.monthlyStats.applications.pending}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Consent Types Comparison */}
            <Card className="shadow-xl border-0 bg-gradient-to-br from-emerald-50 to-blue-50">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <BarChart3 className="h-6 w-6 text-emerald-600" />
                  Consent Types Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-blue-500 rounded"></div>
                        <span className="font-medium text-gray-700">Consent to Establish</span>
                      </div>
                      <span className="text-2xl font-bold text-blue-600">{mockData.consentStats.consentToEstablish.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full" style={{width: '25%'}}></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">25% of total consents</div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                        <span className="font-medium text-gray-700">Consent to Operate</span>
                      </div>
                      <span className="text-2xl font-bold text-emerald-600">{mockData.consentStats.consentToOperate.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-3 rounded-full" style={{width: '75%'}}></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">75% of total consents</div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                  <div className="flex items-center gap-3 mb-2">
                    <Award className="h-6 w-6 text-purple-600" />
                    <span className="font-semibold text-gray-800">Success Rate</span>
                  </div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">88.7%</div>
                  <div className="text-sm text-gray-600">Applications approved successfully</div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                    <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-2 rounded-full" style={{width: '88.7%'}}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800 text-white py-8 sm:py-12 mt-12 sm:mt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-emerald-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-emerald-300">Quick Links</h3>
              <div className="space-y-2">
                <a href="#" className="block text-sm sm:text-base text-gray-300 hover:text-emerald-300 transition-colors duration-300">About MPPCB</a>
                <a href="#" className="block text-sm sm:text-base text-gray-300 hover:text-emerald-300 transition-colors duration-300">Our Services</a>
                <a href="#" className="block text-sm sm:text-base text-gray-300 hover:text-emerald-300 transition-colors duration-300">Environmental Guidelines</a>
                <a href="#" className="block text-sm sm:text-base text-gray-300 hover:text-emerald-300 transition-colors duration-300">Compliance Portal</a>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-blue-300">Resources</h3>
              <div className="space-y-2">
                <a href="#" className="block text-sm sm:text-base text-gray-300 hover:text-blue-300 transition-colors duration-300">Download Forms</a>
                <a href="#" className="block text-sm sm:text-base text-gray-300 hover:text-blue-300 transition-colors duration-300">User Manual</a>
                <a href="#" className="block text-sm sm:text-base text-gray-300 hover:text-blue-300 transition-colors duration-300">FAQ</a>
                <a href="#" className="block text-sm sm:text-base text-gray-300 hover:text-blue-300 transition-colors duration-300">Help Center</a>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-emerald-300">Contact Info</h3>
              <div className="space-y-2 text-gray-300">
                <p className="flex items-center gap-2 text-sm sm:text-base">
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="break-all">+91-755-2661930</span>
                </p>
                <p className="flex items-center gap-2 text-sm sm:text-base">
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="break-all">info@mppcb.gov.in</span>
                </p>
                <p className="flex items-center gap-2 text-sm sm:text-base">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span>Bhopal, Madhya Pradesh</span>
                </p>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-blue-300">Follow Us</h3>
              <div className="flex gap-3 sm:gap-4">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 p-0">
                  <Globe className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 p-0">
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
                <Button size="sm" className="bg-blue-500 hover:bg-blue-600 rounded-full w-8 h-8 sm:w-10 sm:h-10 p-0">
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          <Separator className="bg-gray-600 mb-6 sm:mb-8" />
          
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4 sm:gap-6">
            <p className="text-gray-300 flex items-center gap-2 text-xs sm:text-sm text-center lg:text-left">
              <span className="text-lg sm:text-2xl">©</span>
              <span>2025 Madhya Pradesh Pollution Control Board. All rights reserved.</span>
            </p>
            <div className="flex flex-wrap justify-center lg:justify-end gap-3 sm:gap-6 text-xs sm:text-sm">
              <a href="#" className="text-gray-300 hover:text-emerald-300 transition-colors duration-300 whitespace-nowrap">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-emerald-300 transition-colors duration-300 whitespace-nowrap">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-emerald-300 transition-colors duration-300 whitespace-nowrap">Accessibility</a>
              <a href="#" className="text-gray-300 hover:text-emerald-300 transition-colors duration-300 whitespace-nowrap">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Head Offices Modal */}
      <HeadOfficesModal 
        isOpen={isHeadOfficesModalOpen} 
        onClose={() => setIsHeadOfficesModalOpen(false)} 
      />
    </div>
  );
};

export default Home;
