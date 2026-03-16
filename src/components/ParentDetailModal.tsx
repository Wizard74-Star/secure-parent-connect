import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { X, MapPin, Calendar, CheckCircle, Star, Users, MessageCircle, Shield, Award } from 'lucide-react';

export default function ParentDetailModal() {
  const { selectedParent, setSelectedParent, setSelectedConversation, setCurrentView, isAuthenticated, setShowAuthModal, setAuthMode } = useApp();

  if (!selectedParent) return null;

  const parent = selectedParent;

  const handleMessage = () => {
    if (!isAuthenticated) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    setSelectedConversation(parent.id);
    setCurrentView('messages');
    setSelectedParent(null);
  };

  const verificationBadge = {
    basic: { color: 'bg-gray-100 text-gray-600', label: 'Basic Member' },
    verified: { color: 'bg-blue-100 text-blue-700', label: 'Verified Parent' },
    premium: { color: 'bg-amber-100 text-amber-700', label: 'Premium Member' },
  };

  const badge = verificationBadge[parent.verification_level];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-white">
          <button
            onClick={() => setSelectedParent(null)}
            className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <img
              src={parent.avatar_url}
              alt={parent.full_name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-white/30 shadow-lg"

            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold font-[Poppins]">{parent.full_name}</h2>
                {parent.is_verified && <CheckCircle className="w-5 h-5 text-emerald-300" />}
              </div>
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${badge.color}`}>
                <Shield className="w-3 h-3" />
                {badge.label}
              </span>
              <p className="text-blue-200 text-sm mt-2 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {parent.neighborhood}, {parent.city}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Bio */}
          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-2">About</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{parent.bio}</p>
          </div>

          {/* Children */}
          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-2">Children</h3>
            <div className="flex flex-wrap gap-2">
              {parent.children_info.map((child, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm">
                  <Users className="w-3.5 h-3.5" />
                  {child.name}, {child.age}y
                </span>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-2">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {parent.interests.map(interest => (
                <span key={interest} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-gray-900">12</p>
              <p className="text-xs text-gray-500">Playdates</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center gap-1">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <p className="text-lg font-bold text-gray-900">4.9</p>
              </div>
              <p className="text-xs text-gray-500">Rating</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-gray-900">
                {new Date(parent.created_at).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
              </p>
              <p className="text-xs text-gray-500">Joined</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleMessage}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Send Message
            </button>
            <button
              onClick={() => setSelectedParent(null)}
              className="px-6 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
