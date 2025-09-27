import React, { useState, useEffect } from 'react';
import { Camera, Mic, Heart, Star, Users, Shield, Play, Settings, Gift, Trophy, MessageCircle, Video, Phone, X, Check, TriangleAlert as AlertTriangle, Crown, Zap } from 'lucide-react';

// Types
interface User {
  id: string;
  name: string;
  age: number;
  isVerified: boolean;
  isOnline: boolean;
  videoStream?: MediaStream;
}

interface Match {
  id: string;
  user: User;
  timestamp: Date;
  isActive: boolean;
}

interface Community {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  isAdult: boolean;
  category: 'friendship' | 'mental-health' | 'themed' | 'casual';
}

// Main App Component
function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<'guest' | 'free' | 'verified' | 'admin'>('guest');
  const [currentView, setCurrentView] = useState<'home' | 'dating' | 'twister' | 'communities' | 'dashboard'>('home');
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [liveUserCount, setLiveUserCount] = useState(2847);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [showAgeVerification, setShowAgeVerification] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);

  // Initialize app
  useEffect(() => {
    // Simulate live user count updates
    const interval = setInterval(() => {
      setLiveUserCount(prev => prev + Math.floor(Math.random() * 10) - 5);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Camera and Microphone Functions
  const requestPermissions = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      setVideoStream(stream);
      setCameraEnabled(true);
      setMicEnabled(true);
      setShowPermissionModal(false);
      addNotification('Camera and microphone enabled! You can now start live dating.');
      return true;
    } catch (error) {
      addNotification('Camera and microphone access required for live video dating.');
      return false;
    }
  };

  const stopStream = () => {
    if (videoStream) {
      videoStream.getTracks().forEach(track => track.stop());
      setVideoStream(null);
      setCameraEnabled(false);
      setMicEnabled(false);
    }
  };

  // User Authentication Functions
  const signUp = (type: 'free' | 'verified') => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: `User${Math.floor(Math.random() * 1000)}`,
      age: Math.floor(Math.random() * 30) + 18,
      isVerified: type === 'verified',
      isOnline: true
    };
    setCurrentUser(newUser);
    setUserType(type);
    addNotification(`Welcome to Stuard.eu! You're now a ${type} user.`);
  };

  const verifyAge = () => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, isVerified: true });
      setUserType('verified');
      setShowAgeVerification(false);
      addNotification('Age verification complete! Twister Play is now unlocked.');
    }
  };

  // Dating Functions
  const startLiveDating = async () => {
    if (!cameraEnabled || !micEnabled) {
      setShowPermissionModal(true);
      return;
    }
    
    if (!currentUser) {
      signUp('free');
      return;
    }

    setCurrentView('dating');
    addNotification('Starting live video dating...');
    
    // Simulate finding matches
    setTimeout(() => {
      const newMatch: Match = {
        id: Math.random().toString(36).substr(2, 9),
        user: {
          id: Math.random().toString(36).substr(2, 9),
          name: `Match${Math.floor(Math.random() * 100)}`,
          age: Math.floor(Math.random() * 20) + 20,
          isVerified: Math.random() > 0.5,
          isOnline: true
        },
        timestamp: new Date(),
        isActive: true
      };
      setMatches(prev => [...prev, newMatch]);
      addNotification('New match found! 💕');
      createConfetti();
    }, 2000);
  };

  const enterTwisterPlay = () => {
    if (!currentUser?.isVerified) {
      setShowAgeVerification(true);
      return;
    }
    
    if (!cameraEnabled || !micEnabled) {
      setShowPermissionModal(true);
      return;
    }

    setCurrentView('twister');
    addNotification('Welcome to Twister Play! 🎪');
  };

  // Community Functions
  const joinCommunity = (community: Community) => {
    if (community.isAdult && !currentUser?.isVerified) {
      setShowAgeVerification(true);
      return;
    }
    
    addNotification(`Joined ${community.name} community!`);
    createConfetti();
  };

  // Utility Functions
  const addNotification = (message: string) => {
    setNotifications(prev => [...prev, message]);
    setTimeout(() => {
      setNotifications(prev => prev.slice(1));
    }, 5000);
  };

  const createConfetti = () => {
    const colors = ['#ff6b9d', '#a855f7', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
    
    for (let i = 0; i < 20; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'fixed w-2 h-2 pointer-events-none z-50';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * window.innerWidth + 'px';
      confetti.style.top = '-10px';
      confetti.style.borderRadius = '50%';
      
      document.body.appendChild(confetti);
      
      const animation = confetti.animate([
        { transform: 'translateY(-10px) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${window.innerHeight + 10}px) rotate(720deg)`, opacity: 0 }
      ], {
        duration: 3000,
        easing: 'linear'
      });
      
      animation.onfinish = () => confetti.remove();
    }
  };

  // Sample data
  const communities: Community[] = [
    {
      id: '1',
      name: 'Friendship & Social',
      description: 'Group activities, forums, chat rooms, and video hangouts.',
      memberCount: 15420,
      isAdult: false,
      category: 'friendship'
    },
    {
      id: '2',
      name: 'Mental Health Support',
      description: 'Anonymous support groups for depression, anxiety, and loneliness.',
      memberCount: 8930,
      isAdult: false,
      category: 'mental-health'
    },
    {
      id: '3',
      name: 'Themed Interests',
      description: 'Safe spaces for specific interests, kinks, and fetishes.',
      memberCount: 12650,
      isAdult: true,
      category: 'themed'
    },
    {
      id: '4',
      name: 'Casual Connections',
      description: 'Hookups and no-strings-attached dating with verified users.',
      memberCount: 9840,
      isAdult: true,
      category: 'casual'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {notifications.map((notification, index) => (
          <div
            key={index}
            className="bg-white/90 backdrop-blur-md border border-pink-200 rounded-lg px-4 py-2 shadow-lg animate-bounce"
          >
            <p className="text-sm text-gray-800">{notification}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <div className="absolute -top-1 -right-1 text-pink-500 animate-bounce">💕</div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                  Stuard.eu
                </h1>
                <p className="text-sm text-gray-600">Live Video Dating</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => setCurrentView('dating')}
                className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
              >
                Dating
              </button>
              <button
                onClick={() => setCurrentView('twister')}
                className="text-gray-700 hover:text-purple-500 transition-colors font-medium"
              >
                Twister Play
              </button>
              <button
                onClick={() => setCurrentView('communities')}
                className="text-gray-700 hover:text-blue-500 transition-colors font-medium"
              >
                Communities
              </button>
              {currentUser && (
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="text-gray-700 hover:text-green-500 transition-colors font-medium"
                >
                  Dashboard
                </button>
              )}
              
              {!currentUser ? (
                <button
                  onClick={() => signUp('free')}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-105"
                  onMouseEnter={createConfetti}
                >
                  Join Now
                </button>
              ) : (
                <div className="flex items-center space-x-2">
                  {currentUser.isVerified && <Crown className="w-4 h-4 text-yellow-500" />}
                  <span className="text-sm font-medium text-gray-700">{currentUser.name}</span>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {currentView === 'home' && <HomeView 
          liveUserCount={liveUserCount}
          onStartDating={startLiveDating}
          onEnterTwister={enterTwisterPlay}
          onJoinCommunity={joinCommunity}
          communities={communities}
          cameraEnabled={cameraEnabled}
          micEnabled={micEnabled}
        />}
        
        {currentView === 'dating' && <DatingView 
          currentUser={currentUser}
          matches={matches}
          videoStream={videoStream}
          cameraEnabled={cameraEnabled}
          micEnabled={micEnabled}
          onRequestPermissions={() => setShowPermissionModal(true)}
        />}
        
        {currentView === 'twister' && <TwisterView 
          currentUser={currentUser}
          videoStream={videoStream}
          cameraEnabled={cameraEnabled}
          micEnabled={micEnabled}
        />}
        
        {currentView === 'communities' && <CommunitiesView 
          communities={communities}
          onJoinCommunity={joinCommunity}
          currentUser={currentUser}
        />}
        
        {currentView === 'dashboard' && <DashboardView 
          currentUser={currentUser}
          userType={userType}
          matches={matches}
          cameraEnabled={cameraEnabled}
          micEnabled={micEnabled}
        />}
      </main>

      {/* Permission Modal */}
      {showPermissionModal && (
        <PermissionModal
          onRequestPermissions={requestPermissions}
          onClose={() => setShowPermissionModal(false)}
        />
      )}

      {/* Age Verification Modal */}
      {showAgeVerification && (
        <AgeVerificationModal
          onVerify={verifyAge}
          onClose={() => setShowAgeVerification(false)}
        />
      )}
    </div>
  );
}

// Home View Component
function HomeView({ 
  liveUserCount, 
  onStartDating, 
  onEnterTwister, 
  onJoinCommunity, 
  communities,
  cameraEnabled,
  micEnabled 
}: {
  liveUserCount: number;
  onStartDating: () => void;
  onEnterTwister: () => void;
  onJoinCommunity: (community: Community) => void;
  communities: Community[];
  cameraEnabled: boolean;
  micEnabled: boolean;
}) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          {/* Main Logo Display */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full flex items-center justify-center animate-pulse shadow-2xl">
                <span className="text-white font-bold text-4xl">S</span>
              </div>
              <div className="absolute -top-2 -right-2 text-2xl animate-bounce">💕</div>
              <div className="absolute -bottom-2 -left-2 text-xl animate-bounce">⭐</div>
              <div className="absolute top-0 right-0 text-lg animate-pulse">✨</div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Live Video Dating
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Connect instantly with <span className="text-pink-500 font-semibold">live video</span> and 
            <span className="text-purple-500 font-semibold"> real-time audio</span>. 
            No fake photos, just authentic connections! 💕
          </p>
          
          {/* Live Stats */}
          <div className="mb-8 flex justify-center items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span>{liveUserCount.toLocaleString()} users online</span>
            </div>
            <div className="flex items-center">
              {cameraEnabled ? (
                <Camera className="w-4 h-4 text-green-500 mr-1" />
              ) : (
                <Camera className="w-4 h-4 text-gray-400 mr-1" />
              )}
              <span>Camera {cameraEnabled ? 'Ready' : 'Required'}</span>
            </div>
            <div className="flex items-center">
              {micEnabled ? (
                <Mic className="w-4 h-4 text-green-500 mr-1" />
              ) : (
                <Mic className="w-4 h-4 text-gray-400 mr-1" />
              )}
              <span>Mic {micEnabled ? 'Ready' : 'Required'}</span>
            </div>
          </div>
          
          {/* Hero CTAs */}
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
            <button 
              onClick={onStartDating}
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105 animate-pulse"
            >
              🎥 Start Live Dating FREE
            </button>
            <button 
              onClick={onEnterTwister}
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
            >
              🎪 Explore Twister Play (18+)
            </button>
          </div>
          
          {/* Feature Highlights */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-4xl mb-4 animate-bounce">🎥</div>
              <h3 className="text-xl font-bold text-pink-600 mb-2">Live Video Swipe</h3>
              <p className="text-gray-600">Real-time video streams, no fake photos. See who you're matching with instantly!</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-4xl mb-4 animate-pulse">🎪</div>
              <h3 className="text-xl font-bold text-purple-600 mb-2">Twister Sessions</h3>
              <p className="text-gray-600">Interactive games, truth/dare, and thrilling adult experiences for verified users.</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-4xl mb-4 animate-bounce">🏘️</div>
              <h3 className="text-xl font-bold text-blue-600 mb-2">Communities</h3>
              <p className="text-gray-600">Join themed groups, support communities, and connect with like-minded people.</p>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 text-2xl animate-pulse opacity-60">💕</div>
        <div className="absolute top-40 right-20 text-xl animate-bounce opacity-50">⭐</div>
        <div className="absolute bottom-20 left-20 text-lg animate-pulse opacity-40">✨</div>
        <div className="absolute bottom-40 right-10 text-2xl animate-bounce opacity-60">💖</div>
      </section>

      {/* Communities Preview */}
      <section className="py-20 bg-gradient-to-r from-blue-100 via-green-100 to-yellow-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 via-green-500 to-yellow-500 bg-clip-text text-transparent mb-6">
              Communities & Connections
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Join vibrant communities, find support, and connect with people who share your interests! 🏘️💫
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {communities.map((community) => (
              <div
                key={community.id}
                className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer"
                onClick={() => onJoinCommunity(community)}
              >
                <div className="text-3xl mb-4 animate-bounce">
                  {community.category === 'friendship' && '👥'}
                  {community.category === 'mental-health' && '🤗'}
                  {community.category === 'themed' && '🎨'}
                  {community.category === 'casual' && '💕'}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{community.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{community.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-xs text-gray-500">
                    <Users className="w-3 h-3 mr-1" />
                    <span>{community.memberCount.toLocaleString()}</span>
                  </div>
                  {community.isAdult && (
                    <div className="flex items-center text-xs text-red-500">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      18+ Only
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// Dating View Component
function DatingView({ 
  currentUser, 
  matches, 
  videoStream, 
  cameraEnabled, 
  micEnabled, 
  onRequestPermissions 
}: {
  currentUser: User | null;
  matches: Match[];
  videoStream: MediaStream | null;
  cameraEnabled: boolean;
  micEnabled: boolean;
  onRequestPermissions: () => void;
}) {
  const [currentMatch, setCurrentMatch] = useState<Match | null>(null);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

  useEffect(() => {
    if (matches.length > 0 && !currentMatch) {
      setCurrentMatch(matches[matches.length - 1]);
    }
  }, [matches, currentMatch]);

  const handleSwipe = (direction: 'left' | 'right') => {
    setSwipeDirection(direction);
    setTimeout(() => {
      setCurrentMatch(null);
      setSwipeDirection(null);
      // Simulate finding next match
      setTimeout(() => {
        const newMatch: Match = {
          id: Math.random().toString(36).substr(2, 9),
          user: {
            id: Math.random().toString(36).substr(2, 9),
            name: `Match${Math.floor(Math.random() * 100)}`,
            age: Math.floor(Math.random() * 20) + 20,
            isVerified: Math.random() > 0.5,
            isOnline: true
          },
          timestamp: new Date(),
          isActive: true
        };
        setCurrentMatch(newMatch);
      }, 1000);
    }, 500);
  };

  if (!cameraEnabled || !micEnabled) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-8">
            <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Camera & Microphone Required</h2>
            <p className="text-gray-600 mb-6">
              Live video dating requires access to your camera and microphone to ensure authentic connections.
            </p>
            <button
              onClick={onRequestPermissions}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Enable Camera & Microphone
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-4">
            Live Video Dating
          </h1>
          <p className="text-gray-600">Swipe based on live video streams - no fake photos!</p>
        </div>

        {currentMatch ? (
          <div className="relative">
            {/* Video Card */}
            <div className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-transform duration-500 ${
              swipeDirection === 'left' ? '-translate-x-full rotate-12' : 
              swipeDirection === 'right' ? 'translate-x-full rotate-12' : ''
            }`}>
              {/* Video Stream Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                <div className="text-center">
                  <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Live Video Stream</p>
                  <p className="text-sm text-gray-500">{currentMatch.user.name}, {currentMatch.user.age}</p>
                </div>
              </div>

              {/* User Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{currentMatch.user.name}</h3>
                    <p className="text-gray-600">Age {currentMatch.user.age}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {currentMatch.user.isVerified && <Crown className="w-5 h-5 text-yellow-500" />}
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center space-x-8">
                  <button
                    onClick={() => handleSwipe('left')}
                    className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors transform hover:scale-110"
                  >
                    <X className="w-8 h-8" />
                  </button>
                  <button
                    onClick={() => handleSwipe('right')}
                    className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors transform hover:scale-110"
                  >
                    <Heart className="w-8 h-8" />
                  </button>
                </div>
              </div>
            </div>

            {/* Your Video Preview */}
            <div className="absolute top-4 right-4 w-32 h-24 bg-gray-800 rounded-lg overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-blue-200 to-green-200 flex items-center justify-center">
                <p className="text-xs text-gray-600">Your Video</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="animate-spin w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600">Finding your next match...</p>
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="bg-white/20 backdrop-blur-md rounded-lg p-4">
            <div className="text-2xl font-bold text-pink-500">{matches.length}</div>
            <div className="text-sm text-gray-600">Matches Today</div>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-500">60</div>
            <div className="text-sm text-gray-600">Free Minutes Left</div>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-500">Live</div>
            <div className="text-sm text-gray-600">Video Status</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Twister View Component
function TwisterView({ 
  currentUser, 
  videoStream, 
  cameraEnabled, 
  micEnabled 
}: {
  currentUser: User | null;
  videoStream: MediaStream | null;
  cameraEnabled: boolean;
  micEnabled: boolean;
}) {
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [tokens, setTokens] = useState(150);

  const sessions = [
    { id: '1', title: 'Truth or Dare Night', host: 'Luna', viewers: 234, cost: 10 },
    { id: '2', title: 'Couples Challenge', host: 'Alex & Sam', viewers: 189, cost: 15 },
    { id: '3', title: 'Naughty Games', host: 'Sophia', viewers: 456, cost: 20 },
    { id: '4', title: 'Interactive Fun', host: 'Mike', viewers: 123, cost: 12 }
  ];

  const joinSession = (sessionId: string, cost: number) => {
    if (tokens >= cost) {
      setTokens(prev => prev - cost);
      setActiveSession(sessionId);
    }
  };

  if (!currentUser?.isVerified) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-900 via-pink-900 to-red-900 text-white rounded-2xl p-8">
            <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Age Verification Required</h2>
            <p className="mb-6">
              Twister Play is restricted to verified users 18+ only. Complete age verification to unlock access.
            </p>
            <div className="bg-red-500 text-white px-4 py-2 rounded-full inline-block mb-4 animate-pulse">
              🔞 18+ VERIFIED USERS ONLY
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 via-pink-900 to-red-900 text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-2xl">🎪</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Twister Play
            </span>
          </h1>
          <div className="bg-red-500 text-white px-4 py-2 rounded-full inline-block mb-4 animate-pulse">
            🔞 18+ VERIFIED USERS ONLY
          </div>
          
          {/* Token Balance */}
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 inline-block">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="font-bold">{tokens} Tokens</span>
            </div>
          </div>
        </div>

        {activeSession ? (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
              <div className="aspect-video bg-gradient-to-br from-pink-600 to-purple-600 rounded-lg mb-6 flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-xl font-bold">Live Twister Session</h3>
                  <p className="text-pink-200">Interactive adult experience in progress...</p>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold">Active Session</h3>
                  <p className="text-pink-200">Enjoying the experience</p>
                </div>
                <button
                  onClick={() => setActiveSession(null)}
                  className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-full transition-colors"
                >
                  Leave Session
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:shadow-2xl transition-all transform hover:scale-105"
              >
                <div className="aspect-video bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg mb-4 flex items-center justify-center">
                  <Play className="w-12 h-12" />
                </div>
                
                <h3 className="text-lg font-bold mb-2">{session.title}</h3>
                <p className="text-pink-200 text-sm mb-4">Hosted by {session.host}</p>
                
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center text-sm">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{session.viewers} viewers</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Zap className="w-4 h-4 mr-1 text-yellow-400" />
                    <span>{session.cost} tokens</span>
                  </div>
                </div>
                
                <button
                  onClick={() => joinSession(session.id, session.cost)}
                  disabled={tokens < session.cost}
                  className={`w-full py-2 rounded-full font-semibold transition-all ${
                    tokens >= session.cost
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {tokens >= session.cost ? 'Join Session' : 'Insufficient Tokens'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Communities View Component
function CommunitiesView({ 
  communities, 
  onJoinCommunity, 
  currentUser 
}: {
  communities: Community[];
  onJoinCommunity: (community: Community) => void;
  currentUser: User | null;
}) {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 via-green-500 to-yellow-500 bg-clip-text text-transparent mb-6">
          Communities & Connections
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Join vibrant communities, find support, and connect with people who share your interests! 🏘️💫
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {communities.map((community) => (
          <div
            key={community.id}
            className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer"
            onClick={() => onJoinCommunity(community)}
          >
            <div className="text-3xl mb-4 animate-bounce">
              {community.category === 'friendship' && '👥'}
              {community.category === 'mental-health' && '🤗'}
              {community.category === 'themed' && '🎨'}
              {community.category === 'casual' && '💕'}
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{community.name}</h3>
            <p className="text-gray-600 text-sm mb-4">{community.description}</p>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center text-xs text-gray-500">
                <Users className="w-3 h-3 mr-1" />
                <span>{community.memberCount.toLocaleString()}</span>
              </div>
              {community.isAdult && (
                <div className="flex items-center text-xs text-red-500">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  18+ Only
                </div>
              )}
            </div>
            
            <button
              className={`w-full py-2 rounded-full font-semibold transition-all ${
                community.isAdult && !currentUser?.isVerified
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
              }`}
              disabled={community.isAdult && !currentUser?.isVerified}
            >
              {community.isAdult && !currentUser?.isVerified ? 'Verification Required' : 'Join Community'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Dashboard View Component
function DashboardView({ 
  currentUser, 
  userType, 
  matches, 
  cameraEnabled, 
  micEnabled 
}: {
  currentUser: User | null;
  userType: string;
  matches: Match[];
  cameraEnabled: boolean;
  micEnabled: boolean;
}) {
  const [activeTab, setActiveTab] = useState<'profile' | 'activity' | 'settings' | 'admin'>('profile');

  if (!currentUser) return null;

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-4">
            Dashboard
          </h1>
          <div className="flex items-center justify-center space-x-2">
            {currentUser.isVerified && <Crown className="w-5 h-5 text-yellow-500" />}
            <span className="text-lg font-medium text-gray-700">{currentUser.name}</span>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/20 backdrop-blur-md rounded-full p-1">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-6 py-2 rounded-full transition-all ${
                activeTab === 'profile' ? 'bg-pink-500 text-white' : 'text-gray-600 hover:text-pink-500'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`px-6 py-2 rounded-full transition-all ${
                activeTab === 'activity' ? 'bg-purple-500 text-white' : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              Activity
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-6 py-2 rounded-full transition-all ${
                activeTab === 'settings' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:text-blue-500'
              }`}
            >
              Settings
            </button>
            {userType === 'admin' && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-6 py-2 rounded-full transition-all ${
                  activeTab === 'admin' ? 'bg-red-500 text-white' : 'text-gray-600 hover:text-red-500'
                }`}
              >
                Admin
              </button>
            )}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Profile Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={currentUser.name}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    value={currentUser.age}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Online</span>
                    {currentUser.isVerified && (
                      <>
                        <Crown className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-yellow-600">Verified</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Equipment Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Camera className={`w-5 h-5 ${cameraEnabled ? 'text-green-500' : 'text-red-500'}`} />
                    <span className="text-sm text-gray-700">Camera</span>
                  </div>
                  <span className={`text-sm font-medium ${cameraEnabled ? 'text-green-600' : 'text-red-600'}`}>
                    {cameraEnabled ? 'Ready' : 'Disabled'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Mic className={`w-5 h-5 ${micEnabled ? 'text-green-500' : 'text-red-500'}`} />
                    <span className="text-sm text-gray-700">Microphone</span>
                  </div>
                  <span className={`text-sm font-medium ${micEnabled ? 'text-green-600' : 'text-red-600'}`}>
                    {micEnabled ? 'Ready' : 'Disabled'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center">
              <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-pink-500 mb-2">{matches.length}</div>
              <div className="text-sm text-gray-600">Total Matches</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center">
              <Video className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-purple-500 mb-2">60</div>
              <div className="text-sm text-gray-600">Free Minutes Left</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center">
              <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-yellow-500 mb-2">5</div>
              <div className="text-sm text-gray-600">Achievements</div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Settings</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-medium text-gray-700 mb-3">Privacy Settings</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    <span className="text-sm text-gray-600">Show online status</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    <span className="text-sm text-gray-600">Allow direct messages</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm text-gray-600">Anonymous mode in communities</span>
                  </label>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-medium text-gray-700 mb-3">Notifications</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    <span className="text-sm text-gray-600">New match notifications</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    <span className="text-sm text-gray-600">Message notifications</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm text-gray-600">Community updates</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'admin' && userType === 'admin' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-red-500/20 backdrop-blur-md rounded-2xl p-6 text-center">
              <Shield className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-red-500 mb-2">12</div>
              <div className="text-sm text-gray-600">Pending Reports</div>
            </div>
            <div className="bg-green-500/20 backdrop-blur-md rounded-2xl p-6 text-center">
              <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-green-500 mb-2">2,847</div>
              <div className="text-sm text-gray-600">Active Users</div>
            </div>
            <div className="bg-blue-500/20 backdrop-blur-md rounded-2xl p-6 text-center">
              <Gift className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-blue-500 mb-2">$12,450</div>
              <div className="text-sm text-gray-600">Monthly Revenue</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Permission Modal Component
function PermissionModal({ 
  onRequestPermissions, 
  onClose 
}: {
  onRequestPermissions: () => Promise<boolean>;
  onClose: () => void;
}) {
  const [isRequesting, setIsRequesting] = useState(false);

  const handleRequest = async () => {
    setIsRequesting(true);
    const success = await onRequestPermissions();
    setIsRequesting(false);
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md mx-4">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Camera & Microphone Access</h2>
          <p className="text-gray-600 mb-6">
            Stuard.eu requires access to your camera and microphone for live video dating. 
            Your streams are encrypted and not recorded by default.
          </p>
          
          <div className="flex space-x-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleRequest}
              disabled={isRequesting}
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-50"
            >
              {isRequesting ? 'Requesting...' : 'Allow Access'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Age Verification Modal Component
function AgeVerificationModal({ 
  onVerify, 
  onClose 
}: {
  onVerify: () => void;
  onClose: () => void;
}) {
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      onVerify();
      setIsVerifying(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gradient-to-r from-purple-900 via-pink-900 to-red-900 text-white rounded-2xl p-8 max-w-md mx-4">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔞</span>
          </div>
          <h2 className="text-2xl font-bold mb-4">Age Verification Required</h2>
          <p className="text-pink-200 mb-6">
            You must be 18 or older to access Twister Play and adult communities. 
            This verification is required for legal compliance.
          </p>
          
          <div className="bg-red-500/20 rounded-lg p-4 mb-6">
            <p className="text-sm text-red-200">
              By proceeding, you confirm that you are 18 years of age or older and 
              consent to viewing adult content.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-white/30 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleVerify}
              disabled={isVerifying}
              className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all disabled:opacity-50"
            >
              {isVerifying ? 'Verifying...' : 'I am 18+ Verify'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;