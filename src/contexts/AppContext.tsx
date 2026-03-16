import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import {
  Parent, Playdate, CommunityPost, Message, CreditTransaction,
  sampleParents, samplePlaydates, samplePosts, sampleMessages, sampleTransactions, IMAGES
} from '@/data/sampleData';

export type ViewType = 'home' | 'discover' | 'profile' | 'messages' | 'community' | 'safety' | 'credits' | 'pricing';


interface AppState {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  isAuthenticated: boolean;
  currentUser: Parent | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
  authMode: 'login' | 'signup';
  setAuthMode: (mode: 'login' | 'signup') => void;
  playdates: Playdate[];
  addPlaydate: (playdate: Omit<Playdate, 'id' | 'host_id' | 'host_name' | 'host_avatar' | 'host_verified' | 'spots_taken' | 'is_active'>) => void;
  joinPlaydate: (playdateId: string) => boolean;
  parents: Parent[];
  posts: CommunityPost[];
  addPost: (content: string, postType: string, imageUrl?: string) => void;
  likePost: (postId: string) => void;
  messages: Message[];
  sendMessage: (receiverId: string, content: string) => void;
  markMessageRead: (messageId: string) => void;
  transactions: CreditTransaction[];
  credits: number;
  unreadMessages: number;
  selectedPlaydate: Playdate | null;
  setSelectedPlaydate: (pd: Playdate | null) => void;
  selectedParent: Parent | null;
  setSelectedParent: (p: Parent | null) => void;
  selectedConversation: string | null;
  setSelectedConversation: (id: string | null) => void;
  showCreatePlaydate: boolean;
  setShowCreatePlaydate: (show: boolean) => void;
  updateProfile: (updates: Partial<Parent>) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<Parent | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [playdates, setPlaydates] = useState<Playdate[]>(samplePlaydates);
  const [parents] = useState<Parent[]>(sampleParents);
  const [posts, setPosts] = useState<CommunityPost[]>(samplePosts);
  const [messages, setMessages] = useState<Message[]>(sampleMessages);
  const [transactions, setTransactions] = useState<CreditTransaction[]>(sampleTransactions);
  const [credits, setCredits] = useState(150);
  const [selectedPlaydate, setSelectedPlaydate] = useState<Playdate | null>(null);
  const [selectedParent, setSelectedParent] = useState<Parent | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [showCreatePlaydate, setShowCreatePlaydate] = useState(false);

  const unreadMessages = messages.filter(m => !m.is_read).length;

  const login = useCallback((email: string, _password: string) => {
    const found = sampleParents.find(p => p.email === email);
    if (found) {
      setCurrentUser(found);
      setIsAuthenticated(true);
      setCredits(found.credits);
      setShowAuthModal(false);
      return true;
    }
    // Demo: allow any login
    const demoUser: Parent = {
      id: 'current',
      full_name: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      email,
      avatar_url: IMAGES.parents[4],
      bio: 'New to the community! Excited to connect with other parents.',
      neighborhood: 'Westside',
      city: 'Portland',
      children_info: [{ name: 'Alex', age: 4, gender: 'boy' }],
      interests: ['Outdoor Activities', 'Arts & Crafts'],
      is_verified: false,
      verification_level: 'basic',
      credits: 50,
      membership_status: 'free',
      created_at: new Date().toISOString(),
    };
    setCurrentUser(demoUser);
    setIsAuthenticated(true);
    setCredits(50);
    setShowAuthModal(false);
    return true;
  }, []);

  const signup = useCallback((name: string, email: string, _password: string) => {
    const newUser: Parent = {
      id: 'current',
      full_name: name,
      email,
      avatar_url: IMAGES.parents[5],
      bio: '',
      neighborhood: '',
      city: 'Portland',
      children_info: [],
      interests: [],
      is_verified: false,
      verification_level: 'basic',
      credits: 50,
      membership_status: 'free',
      created_at: new Date().toISOString(),
    };
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    setCredits(50);
    setShowAuthModal(false);
    setTransactions(prev => [{
      id: `t-${Date.now()}`, amount: 50, type: 'earned', description: 'Welcome bonus - new member', created_at: new Date().toISOString()
    }, ...prev]);
    return true;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentView('home');
  }, []);

  const addPlaydate = useCallback((playdate: Omit<Playdate, 'id' | 'host_id' | 'host_name' | 'host_avatar' | 'host_verified' | 'spots_taken' | 'is_active'>) => {
    if (!currentUser) return;
    const newPd: Playdate = {
      ...playdate,
      id: `pd-${Date.now()}`,
      host_id: currentUser.id,
      host_name: currentUser.full_name,
      host_avatar: currentUser.avatar_url,
      host_verified: currentUser.is_verified,
      spots_taken: 0,
      is_active: true,
    };
    setPlaydates(prev => [newPd, ...prev]);
    setCredits(prev => prev + 10);
    setTransactions(prev => [{
      id: `t-${Date.now()}`, amount: 10, type: 'earned', description: `Hosted playdate: ${playdate.title}`, created_at: new Date().toISOString()
    }, ...prev]);
  }, [currentUser]);

  const joinPlaydate = useCallback((playdateId: string) => {
    const pd = playdates.find(p => p.id === playdateId);
    if (!pd || pd.spots_taken >= pd.max_spots || credits < 5) return false;
    setPlaydates(prev => prev.map(p => p.id === playdateId ? { ...p, spots_taken: p.spots_taken + 1 } : p));
    setCredits(prev => prev - 5);
    setTransactions(prev => [{
      id: `t-${Date.now()}`, amount: -5, type: 'spent', description: `RSVP to ${pd.title}`, created_at: new Date().toISOString()
    }, ...prev]);
    return true;
  }, [playdates, credits]);

  const addPost = useCallback((content: string, postType: string, imageUrl?: string) => {
    if (!currentUser) return;
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author_id: currentUser.id,
      author_name: currentUser.full_name,
      author_avatar: currentUser.avatar_url,
      author_verified: currentUser.is_verified,
      content,
      post_type: postType as CommunityPost['post_type'],
      likes_count: 0,
      comments_count: 0,
      image_url: imageUrl,
      created_at: new Date().toISOString(),
    };
    setPosts(prev => [newPost, ...prev]);
  }, [currentUser]);

  const likePost = useCallback((postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const liked = !p.liked;
        return { ...p, liked, likes_count: liked ? p.likes_count + 1 : p.likes_count - 1 };
      }
      return p;
    }));
  }, []);

  const sendMessage = useCallback((receiverId: string, content: string) => {
    if (!currentUser) return;
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      sender_id: currentUser.id,
      sender_name: currentUser.full_name,
      sender_avatar: currentUser.avatar_url,
      receiver_id: receiverId,
      content,
      is_read: true,
      created_at: new Date().toISOString(),
    };
    setMessages(prev => [newMsg, ...prev]);
  }, [currentUser]);

  const markMessageRead = useCallback((messageId: string) => {
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, is_read: true } : m));
  }, []);

  const updateProfile = useCallback((updates: Partial<Parent>) => {
    if (!currentUser) return;
    setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
  }, [currentUser]);

  return (
    <AppContext.Provider value={{
      currentView, setCurrentView,
      isAuthenticated, currentUser, login, signup, logout,
      showAuthModal, setShowAuthModal, authMode, setAuthMode,
      playdates, addPlaydate, joinPlaydate,
      parents, posts, addPost, likePost,
      messages, sendMessage, markMessageRead,
      transactions, credits, unreadMessages,
      selectedPlaydate, setSelectedPlaydate,
      selectedParent, setSelectedParent,
      selectedConversation, setSelectedConversation,
      showCreatePlaydate, setShowCreatePlaydate,
      updateProfile,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
