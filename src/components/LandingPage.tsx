import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Heart, Users, Sparkles } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden">
      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between p-6">
        <div className="flex items-center space-x-2">
          <Brain className="h-8 w-8 text-indigo-600" />
          <span className="text-2xl font-bold text-gray-800">SpectrumAURA</span>
        </div>
        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all hover:scale-105"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section with 3D Elements */}
      <div className="relative flex items-center justify-center min-h-screen -mt-20">
        {/* 3D Floating Elements */}
        <div className="absolute inset-0">
          <div className="floating-element absolute top-20 left-20 w-16 h-16 bg-blue-200 rounded-full opacity-60 animate-float" />
          <div className="floating-element absolute top-40 right-32 w-12 h-12 bg-green-200 rounded-full opacity-50 animate-float-delayed" />
          <div className="floating-element absolute bottom-40 left-40 w-20 h-20 bg-purple-200 rounded-full opacity-40 animate-float-slow" />
          <div className="floating-element absolute bottom-32 right-20 w-14 h-14 bg-pink-200 rounded-full opacity-55 animate-float" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center max-w-4xl px-6">
          <div className="cube-container mb-8">
            <div className="cube">
              <div className="face front"><Heart className="w-12 h-12 text-red-400" /></div>
              <div className="face back"><Users className="w-12 h-12 text-blue-400" /></div>
              <div className="face right"><Brain className="w-12 h-12 text-purple-400" /></div>
              <div className="face left"><Sparkles className="w-12 h-12 text-yellow-400" /></div>
              <div className="face top"><Heart className="w-12 h-12 text-green-400" /></div>
              <div className="face bottom"><Brain className="w-12 h-12 text-indigo-400" /></div>
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            Autism Understanding &
            <span className="text-indigo-600 block animate-pulse">Recognition Assistant</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            A comprehensive platform designed to support individuals with Autism Spectrum Disorder 
            and their families with tools, resources, and community connections.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/signup"
              className="px-8 py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all hover:scale-105 transform hover:-translate-y-1 shadow-lg font-semibold text-lg"
            >
              Get Started Today
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all hover:scale-105 transform hover:-translate-y-1 font-semibold text-lg"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* 3D Cards */}
        <div className="absolute bottom-20 left-0 right-0 flex justify-center space-x-8 px-6">
          <div className="card-3d group">
            <div className="card-inner">
              <div className="card-front bg-white p-6 rounded-xl shadow-lg">
                <Brain className="w-8 h-8 text-indigo-600 mb-2" />
                <h3 className="font-semibold text-gray-800">Assessment</h3>
              </div>
              <div className="card-back bg-indigo-600 p-6 rounded-xl shadow-lg">
                <p className="text-white text-sm">Comprehensive tools for evaluation</p>
              </div>
            </div>
          </div>

          <div className="card-3d group">
            <div className="card-inner">
              <div className="card-front bg-white p-6 rounded-xl shadow-lg">
                <Users className="w-8 h-8 text-green-600 mb-2" />
                <h3 className="font-semibold text-gray-800">Community</h3>
              </div>
              <div className="card-back bg-green-600 p-6 rounded-xl shadow-lg">
                <p className="text-white text-sm">Connect with supportive families</p>
              </div>
            </div>
          </div>

          <div className="card-3d group">
            <div className="card-inner">
              <div className="card-front bg-white p-6 rounded-xl shadow-lg">
                <Heart className="w-8 h-8 text-pink-600 mb-2" />
                <h3 className="font-semibold text-gray-800">Care</h3>
              </div>
              <div className="card-back bg-pink-600 p-6 rounded-xl shadow-lg">
                <p className="text-white text-sm">Personalized care strategies</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;