import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { NEIGHBORHOODS, INTERESTS } from '@/data/sampleData';
import {
  Edit3, MapPin, Calendar, Shield, CheckCircle, Star, Users, Coins,
  Camera, Save, X, Plus, Trash2, Award, Clock
} from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, updateProfile, credits, transactions, setCurrentView } = useApp();
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({
    full_name: currentUser?.full_name || '',
    bio: currentUser?.bio || '',
    neighborhood: currentUser?.neighborhood || '',
    interests: currentUser?.interests || [],
    children_info: currentUser?.children_info || [],
  });
  const [newChild, setNewChild] = useState({ name: '', age: 0, gender: 'boy' });

  if (!currentUser) return null;

  const handleSave = () => {
    updateProfile(editData);
    setEditing(false);
  };

  const addChild = () => {
    if (!newChild.name) return;
    setEditData(prev => ({
      ...prev,
      children_info: [...prev.children_info, { ...newChild }]
    }));
    setNewChild({ name: '', age: 0, gender: 'boy' });
  };

  const removeChild = (index: number) => {
    setEditData(prev => ({
      ...prev,
      children_info: prev.children_info.filter((_, i) => i !== index)
    }));
  };

  const toggleInterest = (interest: string) => {
    setEditData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const verificationBadge = {
    basic: { color: 'bg-gray-100 text-gray-600', label: 'Basic' },
    verified: { color: 'bg-blue-100 text-blue-700', label: 'Verified' },
    premium: { color: 'bg-amber-100 text-amber-700', label: 'Premium' },
  };

  const badge = verificationBadge[currentUser.verification_level];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm mb-6">
        {/* Cover */}
        <div className="h-32 sm:h-48 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+PC9zdmc+')] opacity-50" />
        </div>

        <div className="px-6 pb-6 -mt-16 sm:-mt-20 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="relative">
              <img
                src={currentUser.avatar_url}
                alt={currentUser.full_name}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-4 border-white shadow-lg"
              />
              <button className="absolute bottom-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                <Camera className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <div className="flex-1 sm:pb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-gray-900 font-[Poppins]">{currentUser.full_name}</h1>
                {currentUser.is_verified && <CheckCircle className="w-5 h-5 text-blue-500 fill-blue-100" />}
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badge.color}`}>
                  {badge.label}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                {currentUser.neighborhood && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {currentUser.neighborhood}, {currentUser.city}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Joined {new Date(currentUser.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>

            <button
              onClick={() => editing ? handleSave() : setEditing(true)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                editing
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {editing ? <><Save className="w-4 h-4" /> Save Changes</> : <><Edit3 className="w-4 h-4" /> Edit Profile</>}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Bio */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-3">About Me</h2>
            {editing ? (
              <textarea
                value={editData.bio}
                onChange={e => setEditData(prev => ({ ...prev, bio: e.target.value }))}
                rows={4}
                placeholder="Tell other parents about yourself and your family..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              />
            ) : (
              <p className="text-gray-600 leading-relaxed">{currentUser.bio || 'No bio yet. Click Edit Profile to add one!'}</p>
            )}
          </div>

          {/* Children */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">My Children</h2>
            <div className="space-y-3">
              {(editing ? editData.children_info : currentUser.children_info).map((child, i) => (
                <div key={i} className="flex items-center justify-between bg-blue-50 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{child.name}</p>
                      <p className="text-sm text-gray-500">{child.age} years old · {child.gender}</p>
                    </div>
                  </div>
                  {editing && (
                    <button onClick={() => removeChild(i)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              {editing && (
                <div className="flex gap-2 mt-3">
                  <input
                    type="text"
                    value={newChild.name}
                    onChange={e => setNewChild(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Child's name"
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="number"
                    value={newChild.age}
                    onChange={e => setNewChild(prev => ({ ...prev, age: Number(e.target.value) }))}
                    placeholder="Age"
                    min={0} max={18}
                    className="w-16 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <select
                    value={newChild.gender}
                    onChange={e => setNewChild(prev => ({ ...prev, gender: e.target.value }))}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="boy">Boy</option>
                    <option value="girl">Girl</option>
                  </select>
                  <button onClick={addChild} className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Interests */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">Interests</h2>
            <div className="flex flex-wrap gap-2">
              {editing ? (
                INTERESTS.map(interest => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      editData.interests.includes(interest)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {interest}
                  </button>
                ))
              ) : (
                currentUser.interests.map(interest => (
                  <span key={interest} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                    {interest}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Neighborhood */}
          {editing && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-gray-900 mb-3">Neighborhood</h2>
              <div className="flex flex-wrap gap-2">
                {NEIGHBORHOODS.map(n => (
                  <button
                    key={n}
                    onClick={() => setEditData(prev => ({ ...prev, neighborhood: n }))}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      editData.neighborhood === n
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Credits Card */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Community Credits</h3>
              <Coins className="w-5 h-5 text-blue-200" />
            </div>
            <p className="text-4xl font-bold font-[Poppins] mb-1">{credits}</p>
            <p className="text-blue-200 text-sm mb-4">Available credits</p>
            <button
              onClick={() => setCurrentView('credits')}
              className="w-full py-2.5 bg-white/20 rounded-xl text-sm font-semibold hover:bg-white/30 transition-colors"
            >
              View History
            </button>
          </div>

          {/* Verification Status */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Verification Status
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Email Verified', done: true },
                { label: 'Phone Verified', done: currentUser.verification_level !== 'basic' },
                { label: 'ID Verified', done: currentUser.verification_level === 'premium' },
                { label: 'Background Check', done: currentUser.verification_level === 'premium' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${item.done ? 'bg-emerald-100' : 'bg-gray-100'}`}>
                    {item.done ? (
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                    )}
                  </div>
                  <span className={`text-sm ${item.done ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>{item.label}</span>
                </div>
              ))}
            </div>
            {currentUser.verification_level !== 'premium' && (
              <button className="w-full mt-4 py-2.5 bg-blue-50 text-blue-700 rounded-xl text-sm font-semibold hover:bg-blue-100 transition-colors">
                Complete Verification
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Activity Stats
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Playdates Hosted', value: '3' },
                { label: 'Playdates Attended', value: '8' },
                { label: 'Community Posts', value: '12' },
                { label: 'Average Rating', value: '4.8' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{stat.label}</span>
                  <span className="font-bold text-gray-900">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Membership */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-3">Membership</h3>
            <div className={`px-4 py-3 rounded-xl ${currentUser.membership_status === 'premium' ? 'bg-amber-50 border border-amber-200' : 'bg-gray-50 border border-gray-200'}`}>
              <p className="font-semibold text-gray-900 capitalize">{currentUser.membership_status} Plan</p>
              <p className="text-sm text-gray-500 mt-1">
                {currentUser.membership_status === 'premium' ? 'Full access to all features' : 'Upgrade for unlimited playdates'}
              </p>
            </div>
            {currentUser.membership_status === 'free' ? (
              <button
                onClick={() => setCurrentView('pricing')}
                className="w-full mt-3 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl text-sm font-semibold hover:from-amber-600 hover:to-orange-600 transition-all shadow-md"
              >
                Upgrade to Premium - $80/year
              </button>
            ) : (
              <button
                onClick={() => setCurrentView('pricing')}
                className="w-full mt-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-colors"
              >
                Manage Subscription
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
