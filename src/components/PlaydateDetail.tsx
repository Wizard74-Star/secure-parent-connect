import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { X, MapPin, Clock, Users, Calendar, CheckCircle, Share2, Heart, MessageCircle, ArrowRight, Star } from 'lucide-react';

export default function PlaydateDetail() {
  const { selectedPlaydate, setSelectedPlaydate, joinPlaydate, isAuthenticated, setShowAuthModal, setAuthMode, setSelectedConversation, setCurrentView } = useApp();
  const [joined, setJoined] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!selectedPlaydate) return null;

  const pd = selectedPlaydate;
  const spotsLeft = pd.max_spots - pd.spots_taken;
  const isFull = spotsLeft <= 0;
  const fillPercent = (pd.spots_taken / pd.max_spots) * 100;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const handleJoin = () => {
    if (!isAuthenticated) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    const success = joinPlaydate(pd.id);
    if (success) setJoined(true);
  };

  const handleMessage = () => {
    if (!isAuthenticated) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    setSelectedConversation(pd.host_id);
    setCurrentView('messages');
    setSelectedPlaydate(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden my-4">
        {/* Image Header */}
        <div className="relative h-64 sm:h-80">
          <img src={pd.image_url} alt={pd.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <button
            onClick={() => setSelectedPlaydate(null)}
            className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors shadow-lg"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
          <div className="absolute top-4 left-4 flex gap-2">
            <button
              onClick={() => setSaved(!saved)}
              className={`p-2 rounded-full transition-colors shadow-lg ${saved ? 'bg-rose-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-white'}`}
            >
              <Heart className={`w-5 h-5 ${saved ? 'fill-white' : ''}`} />
            </button>
            <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors shadow-lg text-gray-700">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-[Poppins] mb-1">{pd.title}</h2>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium">
                {pd.activity_type}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Host Info */}
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <img src={pd.host_avatar} alt={pd.host_name} className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-100" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-gray-900">{pd.host_name}</span>
                  {pd.host_verified && <CheckCircle className="w-4 h-4 text-blue-500 fill-blue-100" />}
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>4.9 rating</span>
                  <span className="mx-1">·</span>
                  <span>12 playdates hosted</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleMessage}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Message
            </button>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-blue-600 mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-sm font-medium">Date & Time</span>
              </div>
              <p className="text-gray-900 font-semibold text-sm">{formatDate(pd.date_time)}</p>
              <p className="text-gray-600 text-sm">{formatTime(pd.date_time)}</p>
            </div>
            <div className="bg-rose-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-rose-600 mb-1">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-medium">Location</span>
              </div>
              <p className="text-gray-900 font-semibold text-sm">{pd.location}</p>
              <p className="text-gray-600 text-sm">{pd.address}</p>
            </div>
            <div className="bg-amber-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-amber-600 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">Duration</span>
              </div>
              <p className="text-gray-900 font-semibold text-sm">{pd.duration_minutes} minutes</p>
            </div>
            <div className="bg-emerald-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-emerald-600 mb-1">
                <Users className="w-4 h-4" />
                <span className="text-sm font-medium">Age Range</span>
              </div>
              <p className="text-gray-900 font-semibold text-sm">{pd.age_range_min} - {pd.age_range_max} years</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">About this playdate</h3>
            <p className="text-gray-600 leading-relaxed">{pd.description}</p>
          </div>

          {/* Spots */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Availability</span>
              <span className="text-sm text-gray-500">{pd.spots_taken}/{pd.max_spots} spots filled</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${fillPercent >= 90 ? 'bg-red-500' : fillPercent >= 60 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                style={{ width: `${fillPercent}%` }}
              />
            </div>
            <p className={`text-sm mt-1 font-medium ${isFull ? 'text-red-500' : spotsLeft <= 3 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {isFull ? 'This playdate is full' : `${spotsLeft} spots remaining`}
            </p>
          </div>

          {/* Safety Info */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-blue-800 text-sm mb-2 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Safety Guidelines
            </h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>All attending parents must have verified profiles</li>
              <li>Parents must remain present during the entire playdate</li>
              <li>Emergency contact information will be shared with attendees</li>
              <li>Report any concerns to our safety team immediately</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleJoin}
              disabled={isFull || joined}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-lg transition-all ${
                joined
                  ? 'bg-emerald-500 text-white'
                  : isFull
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-200'
              }`}
            >
              {joined ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  You're In!
                </>
              ) : isFull ? (
                'Playdate Full'
              ) : (
                <>
                  Join Playdate
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
          {!isFull && !joined && (
            <p className="text-center text-xs text-gray-400 mt-2">5 credits will be deducted upon joining</p>
          )}
        </div>
      </div>
    </div>
  );
}
