import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { Playdate } from '@/data/sampleData';
import { MapPin, Clock, Users, Calendar, CheckCircle, ArrowRight } from 'lucide-react';

interface PlaydateCardProps {
  playdate: Playdate;
  compact?: boolean;
}

export default function PlaydateCard({ playdate, compact }: PlaydateCardProps) {
  const { setSelectedPlaydate, isAuthenticated, setShowAuthModal, setAuthMode, joinPlaydate } = useApp();
  const spotsLeft = playdate.max_spots - playdate.spots_taken;
  const isFull = spotsLeft <= 0;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const formatTime = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const handleJoin = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    joinPlaydate(playdate.id);
  };

  const activityColors: Record<string, string> = {
    'Park Play': 'bg-green-100 text-green-700',
    'Arts & Crafts': 'bg-purple-100 text-purple-700',
    'Sports': 'bg-orange-100 text-orange-700',
    'Swimming': 'bg-cyan-100 text-cyan-700',
    'Music': 'bg-pink-100 text-pink-700',
    'Science': 'bg-blue-100 text-blue-700',
    'Nature Walk': 'bg-emerald-100 text-emerald-700',
    'Library': 'bg-amber-100 text-amber-700',
    'Cooking': 'bg-red-100 text-red-700',
    'Dance': 'bg-fuchsia-100 text-fuchsia-700',
    'Board Games': 'bg-indigo-100 text-indigo-700',
    'Outdoor Adventure': 'bg-teal-100 text-teal-700',
  };

  if (compact) {
    return (
      <div
        onClick={() => setSelectedPlaydate(playdate)}
        className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md hover:border-blue-100 transition-all cursor-pointer group"
      >
        <div className="flex gap-3">
          <img src={playdate.image_url} alt={playdate.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <h4 className="font-semibold text-gray-900 text-sm truncate group-hover:text-blue-600 transition-colors">{playdate.title}</h4>
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
              <Calendar className="w-3 h-3" />
              {formatDate(playdate.date_time)} at {formatTime(playdate.date_time)}
            </p>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {playdate.location}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => setSelectedPlaydate(playdate)}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-blue-100 transition-all duration-300 cursor-pointer group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={playdate.image_url}
          alt={playdate.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${activityColors[playdate.activity_type] || 'bg-gray-100 text-gray-700'}`}>
            {playdate.activity_type}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${isFull ? 'bg-red-500 text-white' : spotsLeft <= 3 ? 'bg-amber-500 text-white' : 'bg-white/90 text-gray-700'}`}>
            {isFull ? 'Full' : `${spotsLeft} spots left`}
          </span>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors leading-tight">
            {playdate.title}
          </h3>
        </div>

        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{playdate.description}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span>{formatDate(playdate.date_time)} at {formatTime(playdate.date_time)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-rose-500" />
            <span>{playdate.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-amber-500" />
            <span>{playdate.duration_minutes} min</span>
            <span className="text-gray-300 mx-1">|</span>
            <Users className="w-4 h-4 text-emerald-500" />
            <span>Ages {playdate.age_range_min}-{playdate.age_range_max}</span>
          </div>
        </div>

        {/* Host */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <img src={playdate.host_avatar} alt={playdate.host_name} className="w-8 h-8 rounded-full object-cover" />
            <div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-gray-700">{playdate.host_name}</span>
                {playdate.host_verified && <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-100" />}
              </div>
              <span className="text-xs text-gray-400">Host</span>
            </div>
          </div>
          <button
            onClick={handleJoin}
            disabled={isFull}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              isFull
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200'
            }`}
          >
            {isFull ? 'Full' : 'Join'}
            {!isFull && <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
