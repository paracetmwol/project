import React, { useState, useEffect } from 'react';
import { 
  CheckSquare, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  Star, 
  Zap, 
  Target, 
  Smartphone,
  Palette,
  Shield,
  Download,
  Play,
  Users,
  TrendingUp,
  Award
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: CheckSquare,
      title: "Smart Task Management",
      description: "Organize your tasks with tags, priorities, and smart filtering",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: BookOpen,
      title: "Personal Journal",
      description: "Capture memories with mood tracking and rich formatting",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Progress Analytics",
      description: "Track streaks, achievements, and productivity insights",
      color: "from-green-500 to-green-600"
    }
  ];

  const stats = [
    { icon: Users, value: "10K+", label: "Active Users" },
    { icon: CheckSquare, value: "1M+", label: "Tasks Completed" },
    { icon: Award, value: "4.9", label: "App Rating" },
    { icon: Zap, value: "99%", label: "Uptime" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      {/* Hero Section */}
      <div className="relative min-h-screen flex flex-col justify-center items-center px-6 py-12">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className={`relative z-10 text-center space-y-8 max-w-4xl mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Logo */}
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl mx-auto flex items-center justify-center shadow-2xl mb-6">
              <Sparkles className="text-white" size={36} />
            </div>
            <div className="absolute -inset-8 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl"></div>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight">
              Task<span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Flow</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
              The ultimate productivity companion that transforms your daily tasks into an engaging journey of growth and achievement.
            </p>
          </div>

          {/* Feature Showcase */}
          <div className="relative h-32 mb-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-500 ${
                    currentFeature === index 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div className={`bg-gradient-to-r ${feature.color} rounded-2xl p-6 mx-auto max-w-md`}>
                    <div className="flex items-center gap-4 text-white">
                      <Icon size={32} />
                      <div className="text-left">
                        <h3 className="font-semibold text-lg">{feature.title}</h3>
                        <p className="text-white/90 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onGetStarted}
              className="group bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl flex items-center gap-3 text-lg"
            >
              <Play size={24} />
              <span>Get Started Free</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group bg-gray-800/50 hover:bg-gray-700/50 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 border border-gray-600/50 flex items-center gap-3 text-lg">
              <Download size={24} />
              <span>Download App</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-gray-800/30 rounded-2xl p-4 border border-gray-700/30 backdrop-blur-sm">
                    <Icon className="text-purple-400 mx-auto mb-2" size={24} />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Everything you need to stay
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> productive</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Designed with modern productivity principles and gamification to keep you motivated and organized.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Goal-Oriented Design",
                description: "Set daily goals, track progress, and celebrate achievements with our gamified system.",
                gradient: "from-purple-500/20 to-purple-600/20",
                border: "border-purple-500/30"
              },
              {
                icon: Smartphone,
                title: "Mobile-First Experience",
                description: "Optimized for mobile with touch-friendly interfaces and offline capabilities.",
                gradient: "from-blue-500/20 to-blue-600/20",
                border: "border-blue-500/30"
              },
              {
                icon: Shield,
                title: "Privacy Focused",
                description: "Your data stays on your device. No cloud sync required, complete privacy guaranteed.",
                gradient: "from-green-500/20 to-green-600/20",
                border: "border-green-500/30"
              },
              {
                icon: Palette,
                title: "Beautiful Dark Theme",
                description: "Carefully crafted dark interface that's easy on the eyes during any time of day.",
                gradient: "from-pink-500/20 to-pink-600/20",
                border: "border-pink-500/30"
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Instant loading, smooth animations, and responsive interactions for seamless productivity.",
                gradient: "from-yellow-500/20 to-yellow-600/20",
                border: "border-yellow-500/30"
              },
              {
                icon: Star,
                title: "Achievement System",
                description: "Unlock achievements, maintain streaks, and level up your productivity game.",
                gradient: "from-indigo-500/20 to-indigo-600/20",
                border: "border-indigo-500/30"
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${feature.gradient} rounded-2xl p-6 border ${feature.border} backdrop-blur-sm hover:scale-105 transition-all duration-300 group`}
                >
                  <div className="mb-4">
                    <Icon className="text-white group-hover:scale-110 transition-transform" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-3xl p-12 border border-gray-600/30 backdrop-blur-sm">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to transform your productivity?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of users who have already discovered the power of TaskFlow. Start your journey today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="group bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl flex items-center justify-center gap-3 text-lg"
              >
                <Sparkles size={24} />
                <span>Start Your Journey</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="mt-8 text-gray-400 text-sm">
              No signup required • Works offline • 100% free
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Sparkles className="text-white" size={16} />
            </div>
            <span className="text-white font-semibold text-lg">TaskFlow</span>
          </div>
          <p className="text-gray-400">
            Built with ❤️ for productivity enthusiasts • 2025
          </p>
        </div>
      </div>
    </div>
  );
};