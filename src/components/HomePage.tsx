import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { IMAGES, sampleParents } from '@/data/sampleData';
import HeroSection from './HeroSection';
import PlaydateCard from './PlaydateCard';
import {
  ArrowRight, Shield, Users, Calendar, Star, CheckCircle, Heart, Search,
  UserPlus, CalendarCheck, MessageCircle, Award, MapPin, ChevronRight
} from 'lucide-react';

export default function HomePage() {
  const { playdates, setCurrentView, isAuthenticated, setShowAuthModal, setAuthMode, setSelectedParent } = useApp();

  const featuredPlaydates = playdates.slice(0, 6);
  const featuredParents = sampleParents.filter(p => p.is_verified).slice(0, 4);

  const howItWorks = [
    { step: '01', icon: <UserPlus className="w-6 h-6" />, title: 'Create Your Profile', desc: 'Sign up and build your family profile. Add your children, interests, and neighborhood.', color: 'bg-blue-100 text-blue-600' },
    { step: '02', icon: <Shield className="w-6 h-6" />, title: 'Get Verified', desc: 'Complete our trust verification process. The more you verify, the more features you unlock.', color: 'bg-emerald-100 text-emerald-600' },
    { step: '03', icon: <Search className="w-6 h-6" />, title: 'Discover Playdates', desc: 'Browse and filter playdates by activity, age range, location, and date. Find the perfect match.', color: 'bg-purple-100 text-purple-600' },
    { step: '04', icon: <CalendarCheck className="w-6 h-6" />, title: 'Connect & Play', desc: 'RSVP to playdates, message hosts, and build lasting friendships in your community.', color: 'bg-amber-100 text-amber-600' },
  ];

  const testimonials = [
    { name: 'Sarah M.', avatar: IMAGES.headshots[0], text: 'TrustCircle gave us the confidence to find playdate friends. The verification process makes all the difference.', rating: 5 },
    { name: 'Marcus J.', avatar: IMAGES.headshots[1], text: 'As a single dad, finding trusted parent connections was hard. This platform changed everything for us.', rating: 5 },
    { name: 'Emily C.', avatar: IMAGES.headshots[2], text: 'My kids have made amazing friends through TrustCircle playdates. The community is so supportive!', rating: 5 },
  ];

  return (
    <div>
      <HeroSection />

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Simple & Secure</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-[Poppins] mt-2 mb-4">How TrustCircle Works</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Four simple steps to connect with trusted parents and create meaningful playdates for your children.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:border-blue-100 transition-all group relative">
                <span className="text-5xl font-bold text-gray-100 absolute top-4 right-4 font-[Poppins]">{item.step}</span>
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Playdates */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Upcoming Events</span>
              <h2 className="text-3xl font-bold text-gray-900 font-[Poppins] mt-2">Featured Playdates</h2>
            </div>
            <button
              onClick={() => setCurrentView('discover')}
              className="hidden sm:flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPlaydates.map(pd => (
              <PlaydateCard key={pd.id} playdate={pd} />
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <button
              onClick={() => setCurrentView('discover')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              View All Playdates
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Community Stats Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white font-[Poppins] mb-2">Trusted by Families Everywhere</h2>
            <p className="text-blue-200">Join thousands of parents building meaningful connections</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '2,400+', label: 'Verified Parents', icon: <Users className="w-6 h-6" /> },
              { value: '8,500+', label: 'Playdates Hosted', icon: <Calendar className="w-6 h-6" /> },
              { value: '4.9/5', label: 'Average Rating', icon: <Star className="w-6 h-6" /> },
              { value: '98%', label: 'Safety Score', icon: <Shield className="w-6 h-6" /> },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 text-white">
                  {stat.icon}
                </div>
                <p className="text-3xl font-bold text-white font-[Poppins]">{stat.value}</p>
                <p className="text-blue-200 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Parents */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Community Spotlight</span>
            <h2 className="text-3xl font-bold text-gray-900 font-[Poppins] mt-2 mb-4">Meet Our Trusted Parents</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">These verified community members are actively creating safe, fun experiences for families.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredParents.map(parent => (
              <div
                key={parent.id}
                onClick={() => setSelectedParent(parent)}
                className="bg-white rounded-2xl border border-gray-100 p-6 text-center hover:shadow-lg hover:border-blue-100 transition-all cursor-pointer group"
              >
                <img
                  src={parent.avatar_url}
                  alt={parent.full_name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4 ring-4 ring-blue-50 group-hover:ring-blue-100 transition-all"
                />
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <h3 className="font-bold text-gray-900">{parent.full_name}</h3>
                  <CheckCircle className="w-4 h-4 text-blue-500 fill-blue-100" />
                </div>
                <p className="text-sm text-gray-500 flex items-center justify-center gap-1 mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  {parent.neighborhood}
                </p>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{parent.bio}</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {parent.interests.slice(0, 3).map(interest => (
                    <span key={interest} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">What Parents Say</span>
            <h2 className="text-3xl font-bold text-gray-900 font-[Poppins] mt-2">Real Stories, Real Trust</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">Verified Parent</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-[Poppins] mb-4">
            Ready to Build Your Trust Circle?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of verified parents creating safe, meaningful connections for their families.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                if (!isAuthenticated) { setAuthMode('signup'); setShowAuthModal(true); }
                else setCurrentView('discover');
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-2xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-200 text-lg"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentView('safety')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-all border border-gray-200"
            >
              Learn About Safety
              <Shield className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
