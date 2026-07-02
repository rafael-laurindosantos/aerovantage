import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ThumbsUp, Send, User, ChevronRight, X, Plus, Calendar, Compass } from 'lucide-react';
import { Thread, ThreadReply } from '../data';

interface ForumProps {
  threads: Thread[];
  setThreads: React.Dispatch<React.SetStateAction<Thread[]>>;
  currentUser: { name: string; avatar: string };
}

export default function CommunityForum({ threads, setThreads, currentUser }: ForumProps) {
  const [selectedThread, setSelectedThread] = useState<Thread | null>(null);
  const [isNewThreadOpen, setIsNewThreadOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // New thread fields
  const [ntTitle, setNtTitle] = useState('');
  const [ntCategory, setNtCategory] = useState<'Pilots' | 'Photography' | 'Tech' | 'General'>('General');
  const [ntContent, setNtContent] = useState('');
  
  // Reply field
  const [replyText, setReplyText] = useState('');

  const handleVote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setThreads(prev => prev.map(t => {
      if (t.id === id) {
        const voted = !t.hasVoted;
        return {
          ...t,
          votesCount: voted ? t.votesCount + 1 : t.votesCount - 1,
          hasVoted: voted
        };
      }
      return t;
    }));

    if (selectedThread && selectedThread.id === id) {
      setSelectedThread(prev => {
        if (!prev) return null;
        const voted = !prev.hasVoted;
        return {
          ...prev,
          votesCount: voted ? prev.votesCount + 1 : prev.votesCount - 1,
          hasVoted: voted
        };
      });
    }
  };

  const handleAddReply = (threadId: string) => {
    if (!replyText.trim()) return;
    
    const newReply: ThreadReply = {
      id: `reply-${Date.now()}`,
      author: currentUser.name,
      content: replyText.trim(),
      date: 'Just Now',
      avatarColor: 'bg-accent-gold text-primary font-bold'
    };

    setThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          repliesCount: t.repliesCount + 1,
          replies: [...t.replies, newReply]
        };
      }
      return t;
    }));

    if (selectedThread && selectedThread.id === threadId) {
      setSelectedThread(prev => {
        if (!prev) return null;
        return {
          ...prev,
          repliesCount: prev.repliesCount + 1,
          replies: [...prev.replies, newReply]
        };
      });
    }

    setReplyText('');
  };

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ntTitle.trim() || !ntContent.trim()) return;

    const newThread: Thread = {
      id: `thread-${Date.now()}`,
      title: ntTitle,
      category: ntCategory,
      content: ntContent,
      repliesCount: 0,
      votesCount: 1,
      author: currentUser.name,
      date: new Date().toISOString().split('T')[0],
      replies: [],
      hasVoted: true
    };

    setThreads(prev => [newThread, ...prev]);
    setIsNewThreadOpen(false);

    // Reset Form
    setNtTitle('');
    setNtContent('');
    setNtCategory('General');
  };

  const categories = ['All', 'Pilots', 'Photography', 'Tech', 'General'];

  const filteredThreads = threads.filter(t => {
    if (selectedCategory === 'All') return true;
    return t.category === selectedCategory;
  });

  return (
    <section className="py-20 bg-background border-y border-accent-gold/5">
      <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2 text-accent-gold">
              <span className="h-[1px] w-8 bg-accent-gold"></span>
              <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-accent-gold">Hangar Discussion Board</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-on-surface tracking-wider">
              Community Hangar
            </h2>
            <p className="font-sans text-sm text-on-surface-variant max-w-lg mt-2">
              Share flight logs, camera spotter positions, and technical avionics reports with 50,000+ certified pilots and aviation enthusiasts.
            </p>
          </div>

          <button
            onClick={() => setIsNewThreadOpen(true)}
            className="flex items-center gap-2 gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-full hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(212,175,55,0.25)] cursor-pointer"
          >
            <Plus className="h-4 w-4 stroke-[3px]" />
            New Thread
          </button>
        </div>

        {/* Forum Controls */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 font-sans text-xs uppercase tracking-wider font-semibold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'gold-gradient text-primary shadow-[0_0_10px_rgba(212,175,55,0.3)]'
                  : 'border border-accent-gold/15 text-on-surface-variant hover:text-on-surface hover:border-accent-gold/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Discussions Board Thread list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Thread List Feed */}
          <div className="lg:col-span-8 space-y-4">
            {filteredThreads.length === 0 ? (
              <div className="text-center py-20 bg-surface-container/20 rounded-2xl border border-dashed border-accent-gold/15">
                <MessageSquare className="h-10 w-10 text-accent-gold/30 mx-auto mb-3" />
                <p className="font-sans text-xs text-on-surface-variant">No discussions posted in this category yet. Launch the first thread!</p>
              </div>
            ) : (
              filteredThreads.map(thread => (
                <div
                  key={thread.id}
                  onClick={() => setSelectedThread(thread)}
                  className={`p-6 bg-surface-container/45 border border-accent-gold/10 hover:border-accent-gold/30 rounded-xl transition-all cursor-pointer group relative overflow-hidden ${
                    selectedThread?.id === thread.id ? 'border-accent-gold ring-1 ring-accent-gold/20' : ''
                  }`}
                >
                  <div className="flex gap-4 items-start">
                    
                    {/* Vote Column */}
                    <button
                      onClick={(e) => handleVote(thread.id, e)}
                      className={`flex flex-col items-center justify-center h-16 w-12 rounded-lg border transition-all cursor-pointer ${
                        thread.hasVoted
                          ? 'bg-accent-gold/15 border-accent-gold text-accent-gold'
                          : 'border-accent-gold/10 hover:border-accent-gold/35 text-on-surface-variant/70 hover:text-on-surface'
                      }`}
                    >
                      <ThumbsUp className={`h-4.5 w-4.5 mb-1.5 ${thread.hasVoted ? 'fill-accent-gold' : ''}`} />
                      <span className="font-mono text-xs font-bold">{thread.votesCount}</span>
                    </button>

                    {/* Content Column */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="bg-primary/95 border border-accent-gold/15 text-accent-gold text-[9px] font-sans font-bold px-2 py-0.5 rounded">
                          {thread.category}
                        </span>
                        <span className="font-sans text-[10px] text-on-surface-variant/50">Posted by {thread.author} • {thread.date}</span>
                      </div>

                      <h3 className="font-display text-base font-extrabold text-on-surface group-hover:text-accent-gold transition-colors mb-2.5 leading-snug line-clamp-2">
                        {thread.title}
                      </h3>

                      <p className="font-sans text-xs text-on-surface-variant/85 font-light leading-relaxed line-clamp-2 mb-4">
                        {thread.content}
                      </p>

                      <div className="flex items-center gap-1 text-[11px] font-mono text-accent-gold/80 hover:underline">
                        <MessageSquare className="h-4 w-4" />
                        <span>{thread.repliesCount} Responses</span>
                      </div>
                    </div>

                    <ChevronRight className="h-5 w-5 text-on-surface-variant/30 group-hover:text-accent-gold transform group-hover:translate-x-1 transition-all self-center shrink-0" />
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Right Column: Dynamic Detail Panel or Sighting Snippet */}
          <div className="lg:col-span-4 space-y-6">
            
            {selectedThread ? (
              // Thread Detail Modal/Panel
              <div className="p-6 bg-surface-container border border-accent-gold/25 rounded-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-accent-gold/10">
                  <span className="font-sans text-[10px] uppercase tracking-wider font-extrabold text-accent-gold">Active Thread View</span>
                  <button 
                    onClick={() => setSelectedThread(null)}
                    className="text-on-surface-variant/60 hover:text-on-surface p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-accent-gold/15 border border-accent-gold/20 text-accent-gold text-[9px] font-sans font-bold px-2 py-0.5 rounded">
                      {selectedThread.category}
                    </span>
                    <span className="font-sans text-[10px] text-on-surface-variant/60">by {selectedThread.author}</span>
                  </div>
                  <h3 className="font-display text-base font-extrabold text-on-surface leading-snug mb-3">{selectedThread.title}</h3>
                  <p className="font-sans text-xs text-on-surface-variant leading-relaxed font-light bg-primary/20 p-3 rounded-lg border border-accent-gold/5">
                    {selectedThread.content}
                  </p>
                </div>

                {/* Reply list */}
                <div className="border-t border-accent-gold/10 pt-4 mt-4">
                  <h4 className="font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-3">Replies ({selectedThread.replies.length})</h4>
                  
                  {selectedThread.replies.length === 0 ? (
                    <p className="font-sans text-[11px] text-on-surface-variant/40 italic mb-4">No replies yet. Start the radio contact.</p>
                  ) : (
                    <div className="space-y-3.5 max-h-[220px] overflow-y-auto mb-4 pr-1">
                      {selectedThread.replies.map(rep => (
                        <div key={rep.id} className="bg-primary/10 border border-accent-gold/5 p-3 rounded text-[11px]">
                          <div className="flex justify-between font-sans font-bold text-on-surface mb-1">
                            <span>{rep.author}</span>
                            <span className="text-[9px] text-on-surface-variant/40">{rep.date}</span>
                          </div>
                          <p className="font-sans text-on-surface-variant font-light leading-relaxed">{rep.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Input Form */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleAddReply(selectedThread.id); }}
                      placeholder="Type cockpit reply..."
                      className="flex-1 bg-background border border-accent-gold/25 rounded-full px-3.5 py-1.5 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/40"
                    />
                    <button
                      onClick={() => handleAddReply(selectedThread.id)}
                      className="p-1.5 bg-accent-gold text-primary rounded-full hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5 stroke-[2.5px]" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // Sidebar Hangar Rules and Static stats widget
              <div className="p-6 bg-surface-container/40 border border-accent-gold/15 rounded-2xl">
                <div className="flex items-center gap-2 text-accent-gold mb-4 border-b border-accent-gold/10 pb-3">
                  <Compass className="h-4.5 w-4.5" />
                  <h4 className="font-sans text-xs uppercase tracking-wider font-bold">Hangar Rules &amp; Protocols</h4>
                </div>

                <div className="space-y-4 font-sans text-xs text-on-surface-variant leading-relaxed">
                  <div className="flex gap-2">
                    <span className="font-mono text-accent-gold font-bold">01.</span>
                    <p className="font-light"><strong className="text-on-surface font-semibold">Verify Specifications:</strong> When posting performance statistics, reference certified pilot operating handbooks (POH).</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-mono text-accent-gold font-bold">02.</span>
                    <p className="font-light"><strong className="text-on-surface font-semibold">Spotting Ethics:</strong> Always respect airfield security perimeters and flight deck privacy rules when capturing EXIF photos.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-mono text-accent-gold font-bold">03.</span>
                    <p className="font-light"><strong className="text-on-surface font-semibold">Telemetry Clarity:</strong> State flight numbers, squawk statuses, and active altimeter readings when mapping navigation trails.</p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-accent-gold/10 bg-primary/20 p-4 rounded-xl text-center">
                  <Calendar className="h-7 w-7 text-accent-gold mx-auto mb-2" />
                  <h4 className="font-sans text-[11px] uppercase tracking-wider font-bold text-on-surface">Hangar Spotter Gathering</h4>
                  <p className="font-sans text-[10px] text-on-surface-variant/80 mt-1">Next meeting: Wednesday 19:00 UTC on Telemetry Channel Delta.</p>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Start New Thread Modal */}
        <AnimatePresence>
          {isNewThreadOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsNewThreadOpen(false)}
                className="absolute inset-0 bg-background/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="relative bg-surface-container border border-accent-gold/25 rounded-2xl w-full max-w-lg p-6 md:p-8 z-10 shadow-2xl"
              >
                <button
                  onClick={() => setIsNewThreadOpen(false)}
                  className="absolute top-4 right-4 p-2 bg-primary/95 border border-accent-gold/15 rounded-full text-accent-gold hover:bg-accent-gold hover:text-primary transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>

                <h3 className="font-display text-xl font-extrabold uppercase text-accent-gold tracking-wide mb-2">Create New Discussion</h3>
                <p className="font-sans text-xs text-on-surface-variant mb-6">Start a conversation with certified aircraft technicians, spotters, and long-haul captains.</p>

                <form onSubmit={handleCreateThread} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-1 md:col-span-2">
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Thread Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Best camera shutter settings for high-speed military flypasts"
                        value={ntTitle}
                        onChange={(e) => setNtTitle(e.target.value)}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Category *</label>
                    <select
                      value={ntCategory}
                      onChange={(e) => setNtCategory(e.target.value as any)}
                      className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                    >
                      <option value="General">General Airwaves</option>
                      <option value="Pilots">Pilots &amp; Navigation</option>
                      <option value="Photography">Aviation Spotting &amp; Photography</option>
                      <option value="Tech">Avionics &amp; Tech Systems</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Discussion Content *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Write your technical analysis, questions, or airport recommendations in detail..."
                      value={ntContent}
                      onChange={(e) => setNtContent(e.target.value)}
                      className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2 text-xs text-on-surface outline-none focus:border-accent-gold resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-accent-gold/15 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsNewThreadOpen(false)}
                      className="px-5 py-2.5 border border-accent-gold/15 text-on-surface-variant font-sans text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-accent-gold/5 transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-2.5 gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-bold rounded-full hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] cursor-pointer"
                    >
                      Publish Thread
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
