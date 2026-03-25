import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { usePortfolio, PortfolioData } from '../hooks/usePortfolio';
import { Save, LogOut, Plus, Trash2, LogIn, ShieldCheck, AlertCircle, Mail, User as UserIcon, Calendar, Star } from 'lucide-react';
import { auth, googleProvider, db, handleFirestoreError, OperationType } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: any;
}

export function Admin() {
  const { data, updateData, loading } = usePortfolio();
  const [editData, setEditData] = useState<PortfolioData>(data);
  const [activeTab, setActiveTab] = useState('hero');
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setEditData(data);
  }, [data]);

  useEffect(() => {
    if (user && activeTab === 'messages') {
      const q = query(collection(db, 'messages'), orderBy('timestamp', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Message));
        setMessages(msgs);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, 'messages');
      });
      return () => unsubscribe();
    }
  }, [user, activeTab]);

  useEffect(() => {
    if (user && activeTab === 'reviews') {
      const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const revs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setReviews(revs);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, 'reviews');
      });
      return () => unsubscribe();
    }
  }, [user, activeTab]);

  const handleLogin = async () => {
    try {
      setError(null);
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setError('Failed to sign in. Please try again.');
      console.error(err);
    }
  };

  const handleLogout = () => signOut(auth);

  const handleSave = async () => {
    try {
      setError(null);
      await updateData(editData);
      alert('Portfolio updated successfully!');
    } catch (err) {
      setError('Failed to update portfolio. You might not have permission.');
      console.error(err);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      await deleteDoc(doc(db, 'messages', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `messages/${id}`);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm('Are you sure you want to delete this review?')) return;
    try {
      await deleteDoc(doc(db, 'reviews', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `reviews/${id}`);
    }
  };

  const tabs = ['hero', 'about', 'services', 'skills', 'experience', 'projects', 'contact', 'messages', 'reviews'];

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full glass p-8 rounded-2xl text-center"
        >
          <ShieldCheck className="w-16 h-16 text-orange-500 mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">Admin Access</h1>
          <p className="text-gray-400 mb-8">Please sign in with your authorized Google account to manage your portfolio.</p>
          
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-500 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          <button
            onClick={handleLogin}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            <LogIn className="w-5 h-5" />
            Sign in with Google
          </button>
        </motion.div>
      </div>
    );
  }

  // Check if user is the authorized admin
  const isAuthorized = user.email === 'moynulislam0128@gmail.com';

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <div className="max-w-md w-full glass p-8 rounded-2xl text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-2">Unauthorized</h1>
          <p className="text-gray-400 mb-8">
            The account <strong>{user.email}</strong> is not authorized to access this panel.
          </p>
          <button
            onClick={handleLogout}
            className="w-full py-4 glass hover:bg-white/5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-display font-bold">Admin Dashboard</h1>
            <p className="text-white/40">Customize your portfolio content</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={handleSave}
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? 'Saving...' : <><Save size={18} /> Save Changes</>}
            </button>
            <button 
              onClick={handleLogout}
              className="p-3 rounded-xl glass hover:bg-white/10 transition-all"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-500">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-48 flex flex-col gap-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 rounded-xl text-left text-sm font-bold capitalize transition-all ${
                  activeTab === tab ? 'bg-orange-600 text-white' : 'glass text-white/40 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </aside>

          {/* Editor */}
          <main className="flex-1 glass p-8 rounded-[2rem]">
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40">Headline</label>
                  <input 
                    type="text" 
                    value={editData.hero.headline}
                    onChange={e => setEditData({...editData, hero: {...editData.hero, headline: e.target.value}})}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-orange-500/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40">Subheadline</label>
                  <textarea 
                    rows={3}
                    value={editData.hero.subheadline}
                    onChange={e => setEditData({...editData, hero: {...editData.hero, subheadline: e.target.value}})}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-orange-500/50 resize-none"
                  />
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40">About Content</label>
                  <textarea 
                    rows={6}
                    value={editData.about.content}
                    onChange={e => setEditData({...editData, about: {...editData.about, content: e.target.value}})}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-orange-500/50 resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40">Focus Points</label>
                  <div className="space-y-2">
                    {editData.about.focusPoints.map((point, i) => (
                      <div key={i} className="flex gap-2">
                        <input 
                          type="text" 
                          value={point}
                          onChange={e => {
                            const newPoints = [...editData.about.focusPoints];
                            newPoints[i] = e.target.value;
                            setEditData({...editData, about: {...editData.about, focusPoints: newPoints}});
                          }}
                          className="flex-1 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2"
                        />
                        <button 
                          onClick={() => {
                            const newPoints = editData.about.focusPoints.filter((_, idx) => idx !== i);
                            setEditData({...editData, about: {...editData.about, focusPoints: newPoints}});
                          }}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => setEditData({...editData, about: {...editData.about, focusPoints: [...editData.about.focusPoints, '']}})}
                      className="text-xs text-orange-500 font-bold flex items-center gap-1 mt-2"
                    >
                      <Plus size={14} /> Add Point
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Inquiry Messages</h2>
                  <span className="px-3 py-1 bg-orange-500/20 text-orange-500 rounded-full text-xs font-bold">
                    {messages.length} Total
                  </span>
                </div>
                
                {messages.length === 0 ? (
                  <div className="text-center py-20 text-white/20">
                    <Mail size={48} className="mx-auto mb-4 opacity-20" />
                    <p>No messages received yet.</p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {messages.map((msg) => (
                      <motion.div 
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                              <UserIcon size={20} />
                            </div>
                            <div>
                              <h4 className="font-bold">{msg.name}</h4>
                              <p className="text-sm text-white/40 flex items-center gap-1">
                                <Mail size={12} /> {msg.email}
                              </p>
                            </div>
                          </div>
                          <button 
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="p-2 text-white/20 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <div className="bg-black/20 rounded-xl p-4 text-sm text-white/80 leading-relaxed mb-4">
                          {msg.message}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-white/20 font-bold uppercase tracking-wider">
                          <Calendar size={12} />
                          {msg.timestamp?.toDate ? msg.timestamp.toDate().toLocaleString() : 'Just now'}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Client Reviews</h2>
                  <span className="px-3 py-1 bg-orange-500/20 text-orange-500 rounded-full text-xs font-bold">
                    {reviews.length} Total
                  </span>
                </div>
                
                {reviews.length === 0 ? (
                  <div className="text-center py-20 text-white/20">
                    <Star size={48} className="mx-auto mb-4 opacity-20" />
                    <p>No reviews yet.</p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {reviews.map((rev) => (
                      <motion.div 
                        key={rev.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                              <img 
                                src={`https://api.dicebear.com/7.x/initials/svg?seed=${rev.email || rev.name}`} 
                                alt={rev.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <h4 className="font-bold">{rev.name}</h4>
                              <p className="text-sm text-white/40 flex items-center gap-1">
                                <Mail size={12} /> {rev.email}
                              </p>
                              <div className="flex gap-0.5 mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} size={10} className={i < rev.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/10'} />
                                ))}
                              </div>
                            </div>
                          </div>
                          <button 
                            onClick={() => handleDeleteReview(rev.id)}
                            className="p-2 text-white/20 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <div className="bg-black/20 rounded-xl p-4 text-sm text-white/80 leading-relaxed mb-4">
                          {rev.comment}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-white/20 font-bold uppercase tracking-wider">
                          <Calendar size={12} />
                          {rev.createdAt?.toDate ? rev.createdAt.toDate().toLocaleString() : 'Just now'}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab !== 'hero' && activeTab !== 'about' && activeTab !== 'messages' && activeTab !== 'reviews' && (
              <div className="text-center py-20 text-white/20">
                <p>Editor for {activeTab} is coming soon...</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
