import React, { useState, useMemo } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ACTIVITY_TYPES } from '@/data/sampleData';
import PlaydateCard from './PlaydateCard';
import { Search, SlidersHorizontal, Calendar, MapPin, Plus, X, ChevronDown } from 'lucide-react';

export default function PlaydateDiscovery() {
  const { playdates, isAuthenticated, setShowAuthModal, setAuthMode, setShowCreatePlaydate } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActivity, setSelectedActivity] = useState('All');
  const [ageFilter, setAgeFilter] = useState('All Ages');
  const [sortBy, setSortBy] = useState('date');
  const [showFilters, setShowFilters] = useState(false);

  const ageRanges = ['All Ages', '0-2', '3-5', '6-8', '9-12'];

  const filteredPlaydates = useMemo(() => {
    let result = [...playdates];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(pd =>
        pd.title.toLowerCase().includes(q) ||
        pd.location.toLowerCase().includes(q) ||
        pd.activity_type.toLowerCase().includes(q) ||
        pd.host_name.toLowerCase().includes(q) ||
        pd.description.toLowerCase().includes(q)
      );
    }

    if (selectedActivity !== 'All') {
      result = result.filter(pd => pd.activity_type === selectedActivity);
    }

    if (ageFilter !== 'All Ages') {
      const [min, max] = ageFilter.split('-').map(Number);
      result = result.filter(pd => pd.age_range_min <= max && pd.age_range_max >= min);
    }

    if (sortBy === 'date') {
      result.sort((a, b) => new Date(a.date_time).getTime() - new Date(b.date_time).getTime());
    } else if (sortBy === 'spots') {
      result.sort((a, b) => (b.max_spots - b.spots_taken) - (a.max_spots - a.spots_taken));
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.spots_taken - a.spots_taken);
    }

    return result;
  }, [playdates, searchQuery, selectedActivity, ageFilter, sortBy]);

  const handleCreate = () => {
    if (!isAuthenticated) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    setShowCreatePlaydate(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-[Poppins]">Discover Playdates</h1>
          <p className="text-gray-500 mt-1">Find the perfect playdate for your family</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-200"
        >
          <Plus className="w-5 h-5" />
          Create Playdate
        </button>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search playdates, locations, activities..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3 border rounded-xl font-medium text-sm transition-all ${
              showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Activity Type</label>
              <div className="relative">
                <select
                  value={selectedActivity}
                  onChange={e => setSelectedActivity(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none pr-10"
                >
                  <option>All</option>
                  {ACTIVITY_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Age Range</label>
              <div className="relative">
                <select
                  value={ageFilter}
                  onChange={e => setAgeFilter(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none pr-10"
                >
                  {ageRanges.map(a => <option key={a}>{a}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none pr-10"
                >
                  <option value="date">Soonest First</option>
                  <option value="spots">Most Spots Available</option>
                  <option value="popular">Most Popular</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Activity Quick Filters */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        <button
          onClick={() => setSelectedActivity('All')}
          className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedActivity === 'All' ? 'bg-blue-600 text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Calendar className="w-4 h-4" />
          All Activities
        </button>
        {ACTIVITY_TYPES.slice(0, 8).map(type => (
          <button
            key={type}
            onClick={() => setSelectedActivity(selectedActivity === type ? 'All' : type)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedActivity === type ? 'bg-blue-600 text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          <span className="font-semibold text-gray-700">{filteredPlaydates.length}</span> playdates found
        </p>
      </div>

      {/* Grid */}
      {filteredPlaydates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlaydates.map(pd => (
            <PlaydateCard key={pd.id} playdate={pd} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No playdates found</h3>
          <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedActivity('All'); setAgeFilter('All Ages'); }}
            className="text-blue-600 font-medium hover:text-blue-700"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
