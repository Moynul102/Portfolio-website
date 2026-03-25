import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, User, Send, Loader2, Quote, Trash2 } from 'lucide-react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp,
  Timestamp,
  deleteDoc,
  doc 
} from 'firebase/firestore';
import { ScrollReveal } from './ScrollReveal';

interface Review {
  id: string;
  name: string;
  email: string;
  rating: number;
  comment: string;
  createdAt: Timestamp;
}

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [formData, setFormData] = useState({ name: '', email: '', rating: 0, comment: '' });
  const [hoverRating, setHoverRating] = useState(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setIsAdmin(user?.email === 'moynulislam0128@gmail.com');
    });

    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubscribeReviews = onSnapshot(q, (snapshot) => {
      const fetchedReviews = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Review[];
      setReviews(fetchedReviews);
      setLoadingReviews(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'reviews');
    });

    return () => {
      unsubscribeAuth();
      unsubscribeReviews();
    };
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await deleteDoc(doc(db, 'reviews', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.rating === 0 || !formData.comment.trim()) return;

    setStatus('loading');
    try {
      await addDoc(collection(db, 'reviews'), {
        name: formData.name.trim() || 'Anonymous Client',
        email: formData.email.trim(),
        rating: formData.rating,
        comment: formData.comment.trim(),
        createdAt: serverTimestamp()
      });
      setStatus('success');
      setFormData({ name: '', email: '', rating: 0, comment: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error('Error submitting review:', error);
      setStatus('error');
    }
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  return (
    <section id="reviews" className="py-24 px-6 relative overflow-hidden">
      {/* Decorative Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <ScrollReveal direction="up">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
              Client <span className="text-indigo-500">Reviews</span>
            </h2>
          </ScrollReveal>
          
          <ScrollReveal direction="up" delay={0.1}>
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-2xl font-bold">
                <Star className="text-yellow-400 fill-yellow-400" size={28} />
                <span>{averageRating}/5.0</span>
                <span className="text-white/40 text-lg font-normal">
                  ({reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'})
                </span>
              </div>
              <p className="text-white/60 max-w-2xl mx-auto">
                Real feedback from clients I've worked with. Your trust is my greatest achievement.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Review Form */}
          <div className="lg:col-span-1">
            <ScrollReveal direction="right">
              <div className="glass p-8 rounded-[2.5rem] sticky top-24">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <MessageSquare className="text-indigo-500" size={20} />
                  Leave a Review
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60 ml-1">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: star })}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star 
                            size={32} 
                            className={`transition-colors ${
                              (hoverRating || formData.rating) >= star 
                                ? 'text-yellow-400 fill-yellow-400' 
                                : 'text-white/10'
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60 ml-1">Your Name</label>
                    <input 
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500/50 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60 ml-1">Your Email</label>
                    <input 
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500/50 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60 ml-1">Comment</label>
                    <textarea 
                      required
                      rows={4}
                      value={formData.comment}
                      onChange={e => setFormData({ ...formData, comment: e.target.value })}
                      placeholder="Share your experience..."
                      maxLength={500}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500/50 transition-colors resize-none"
                    />
                    <div className="text-[10px] text-white/30 text-right">
                      {formData.comment.length}/500
                    </div>
                  </div>

                  {status === 'error' && (
                    <p className="text-red-500 text-xs">Failed to submit. Please try again.</p>
                  )}

                  <motion.button
                    disabled={status === 'loading' || formData.rating === 0 || !formData.comment.trim()}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ willChange: "transform, opacity" }}
                    className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-bold flex items-center justify-center gap-2 neon-glow hover:bg-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : status === 'success' ? (
                      'Thank You!'
                    ) : (
                      <>Submit Review <Send size={18} /></>
                    )}
                  </motion.button>
                </form>
              </div>
            </ScrollReveal>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-6">
            {loadingReviews ? (
              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-indigo-500" size={40} />
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-20 glass rounded-[2.5rem]">
                <p className="text-white/40">No reviews yet. Be the first to leave one!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {reviews.map((review, index) => (
                    <motion.div
                      key={review.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: index * 0.05 }}
                      style={{ willChange: "transform, opacity" }}
                      className="glass p-8 rounded-[2rem] relative group hover:border-indigo-500/30 transition-all duration-500"
                    >
                      <Quote className="absolute top-6 right-8 text-indigo-500/10 group-hover:text-indigo-500/20 transition-colors" size={40} />
                      
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-500/20">
                            <img 
                              src={`https://api.dicebear.com/7.x/initials/svg?seed=${review.email || review.name}`} 
                              alt={review.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-white/90">{review.name}</h4>
                              {isAdmin && (
                                <button
                                  onClick={() => handleDelete(review.id)}
                                  className="p-2 text-white/20 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                                  title="Delete Review"
                                >
                                  <Trash2 size={16} />
                                </button>
                              )}
                            </div>
                            <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                size={12} 
                                className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/10'} 
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className="text-white/60 text-sm leading-relaxed mb-4 italic">
                        "{review.comment}"
                      </p>

                      <div className="text-[10px] text-white/30 uppercase tracking-widest font-bold">
                        {review.createdAt?.toDate().toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
