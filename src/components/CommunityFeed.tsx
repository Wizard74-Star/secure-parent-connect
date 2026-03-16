import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Heart, MessageCircle, Share2, CheckCircle, Send, Image, Filter, TrendingUp, Clock, Bookmark } from 'lucide-react';

export default function CommunityFeed() {
  const { posts, addPost, likePost, isAuthenticated, setShowAuthModal, setAuthMode, currentUser } = useApp();
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostType, setNewPostType] = useState('general');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');
  const [savedPosts, setSavedPosts] = useState<Set<string>>(new Set());

  const postTypes = [
    { value: 'all', label: 'All Posts' },
    { value: 'general', label: 'General' },
    { value: 'question', label: 'Questions' },
    { value: 'tip', label: 'Tips' },
    { value: 'recommendation', label: 'Recommendations' },
    { value: 'playdate_announcement', label: 'Announcements' },
  ];

  const postTypeColors: Record<string, string> = {
    general: 'bg-gray-100 text-gray-700',
    question: 'bg-purple-100 text-purple-700',
    tip: 'bg-emerald-100 text-emerald-700',
    recommendation: 'bg-amber-100 text-amber-700',
    playdate_announcement: 'bg-blue-100 text-blue-700',
  };

  const filteredPosts = posts
    .filter(p => filterType === 'all' || p.post_type === filterType)
    .sort((a, b) => {
      if (sortBy === 'popular') return b.likes_count - a.likes_count;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  const handlePost = () => {
    if (!isAuthenticated) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    if (!newPostContent.trim()) return;
    addPost(newPostContent, newPostType);
    setNewPostContent('');
    setNewPostType('general');
  };

  const handleLike = (postId: string) => {
    if (!isAuthenticated) {
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }
    likePost(postId);
  };

  const toggleSave = (postId: string) => {
    setSavedPosts(prev => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  };

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-[Poppins]">Community Feed</h1>
          <p className="text-gray-500 mt-1">Connect, share, and support fellow parents</p>
        </div>
      </div>

      {/* New Post */}
      {isAuthenticated && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6 shadow-sm">
          <div className="flex gap-3">
            <img src={currentUser?.avatar_url} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
            <div className="flex-1">
              <textarea
                value={newPostContent}
                onChange={e => setNewPostContent(e.target.value)}
                placeholder="Share something with the community..."
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all"
              />
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2">
                  <select
                    value={newPostType}
                    onChange={e => setNewPostType(e.target.value)}
                    className="text-sm px-3 py-1.5 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="general">General</option>
                    <option value="question">Question</option>
                    <option value="tip">Tip</option>
                    <option value="recommendation">Recommendation</option>
                    <option value="playdate_announcement">Announcement</option>
                  </select>
                  <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                    <Image className="w-5 h-5" />
                  </button>
                </div>
                <button
                  onClick={handlePost}
                  disabled={!newPostContent.trim()}
                  className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide flex-1">
          {postTypes.map(type => (
            <button
              key={type.value}
              onClick={() => setFilterType(type.value)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filterType === type.value
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('recent')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              sortBy === 'recent' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Recent
          </button>
          <button
            onClick={() => setSortBy('popular')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              sortBy === 'popular' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Popular
          </button>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all">
            <div className="p-5">
              {/* Author */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img src={post.author_avatar} alt={post.author_name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-gray-900 text-sm">{post.author_name}</span>
                      {post.author_verified && <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-100" />}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${postTypeColors[post.post_type] || 'bg-gray-100 text-gray-700'}`}>
                        {post.post_type.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-gray-400">{timeAgo(post.created_at)}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => toggleSave(post.id)}
                  className={`p-1.5 rounded-lg transition-colors ${savedPosts.has(post.id) ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}
                >
                  <Bookmark className={`w-4 h-4 ${savedPosts.has(post.id) ? 'fill-blue-600' : ''}`} />
                </button>
              </div>

              {/* Content */}
              <p className="text-gray-700 leading-relaxed mb-3">{post.content}</p>

              {/* Image */}
              {post.image_url && (
                <div className="rounded-xl overflow-hidden mb-3">
                  <img src={post.image_url} alt="" className="w-full h-48 object-cover" />
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-4 pt-3 border-t border-gray-50">
                <button
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    post.liked ? 'text-rose-500' : 'text-gray-500 hover:text-rose-500'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.liked ? 'fill-rose-500' : ''}`} />
                  {post.likes_count}
                </button>
                <button className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-blue-500 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  {post.comments_count}
                </button>
                <button className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-emerald-500 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
