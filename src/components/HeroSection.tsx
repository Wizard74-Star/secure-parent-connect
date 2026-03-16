import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { IMAGES } from '@/data/sampleData';
import { Shield, CheckCircle, Users, Calendar, Star, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const { setCurrentView, isAuthenticated, setShowAuthModal, setAuthMode } = useApp();

  const stats = [
    { label: 'Verified Parents', value: '2,400+', icon: <Shield className="w-5 h-5" /> },
    { label: 'Playdates Hosted', value: '8,500+', icon: <Calendar className="w-5 h-5" /> },
    { label: 'Communities', value: '150+', icon: <Users className="w-5 h-5" /> },
    { label: 'Avg. Rating', value: '4.9', icon: <Star className="w-5 h-5" /> },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={IMAGES.hero} alt="Families connecting" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-blue-900/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Trusted by 2,400+ families nationwide
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-[Poppins] leading-tight mb-6">
                Where Real Parents Build{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-300">
                  Real Friendships
                </span>
              </h1>

              <p className="text-lg text-blue-100 mb-8 max-w-xl leading-relaxed">
                A secure, trust-first community platform that helps parents connect for verified playdates 
                and long-term mutual support. Every member is verified. Every child is safe.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button
                  onClick={() => {
                    if (!isAuthenticated) { setAuthMode('signup'); setShowAuthModal(true); }
                    else setCurrentView('discover');
                  }}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-400 to-rose-400 text-white font-bold rounded-2xl hover:from-orange-500 hover:to-rose-500 transition-all shadow-lg shadow-orange-500/30 text-lg"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentView('discover')}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-white/15 backdrop-blur-sm text-white font-semibold rounded-2xl hover:bg-white/25 transition-all border border-white/20"
                >
                  Browse Playdates
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  ID Verified
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  Background Checked
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Star className="w-4 h-4 text-amber-400" />
                  Community Rated
                </div>
              </div>
            </div>

            {/* Right - Featured Image Card */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="bg-white rounded-3xl shadow-2xl p-4 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img
                    src={IMAGES.community}
                    alt="Community gathering"
                    className="w-full h-72 object-cover rounded-2xl"
                  />
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex -space-x-2">
                        {IMAGES.headshots.slice(0, 4).map((img, i) => (
                          <img key={i} src={img} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 font-medium">+2,400 parents</span>
                    </div>
                    <p className="text-gray-800 font-semibold">Weekend Park Playdate</p>
                    <p className="text-gray-500 text-sm">12 families joined this Saturday</p>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -top-4 -left-4 bg-emerald-500 text-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 text-sm font-semibold">
                  <Shield className="w-4 h-4" />
                  100% Verified
                </div>

                {/* Floating Rating */}
                <div className="absolute -bottom-2 -right-2 bg-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-1.5 text-sm font-semibold">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-gray-800">4.9</span>
                  <span className="text-gray-400">(1,200+ reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative -mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 font-[Poppins]">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
