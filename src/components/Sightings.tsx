import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Camera, Search, Plus, X, Send, MapPin, Check } from 'lucide-react';
import { Sighting, Comment } from '../data';

interface SightingsProps {
  sightings: Sighting[];
  setSightings: React.Dispatch<React.SetStateAction<Sighting[]>>;
  currentUser: { name: string; avatar: string };
  onViewAllClick?: () => void;
  showFiltersOnly?: boolean; // toggle to show full gallery controls vs landing page snapshot
}

// Preset aircraft images for user uploads to make it look premium
const PRESET_UPLOAD_IMAGES = [
  { name: 'Boeing 747 Retro', url: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=80' },
  { name: 'A350 Wingtip', url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80' },
  { name: 'F-16 Fighter', url: 'https://images.unsplash.com/photo-1519074069444-1ba4e6663104?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Biplane Vintage', url: 'https://images.unsplash.com/photo-1559064501-4475477b8b54?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Private Jet Cabin', url: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1200&q=80' }
];

export default function Sightings({ sightings, setSightings, currentUser, onViewAllClick, showFiltersOnly = true }: SightingsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSighting, setSelectedSighting] = useState<Sighting | null>(null);
  
  // Modals
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  
  // Upload state
  const [upName, setUpName] = useState('');
  const [upCategory, setUpCategory] = useState<'Commercial' | 'Military' | 'Private' | 'Vintage'>('Commercial');
  const [upCarrier, setUpCarrier] = useState('');
  const [upLocation, setUpLocation] = useState('');
  const [upDescription, setUpDescription] = useState('');
  const [upCameraBody, setUpCameraBody] = useState('');
  const [upCameraLens, setUpCameraLens] = useState('');
  const [upCameraSettings, setUpCameraSettings] = useState('');
  const [selectedPresetImage, setSelectedPresetImage] = useState(PRESET_UPLOAD_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Likes & Comments handling
  const handleLike = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSightings(prev => prev.map(s => {
      if (s.id === id) {
        const isLiked = s.likes % 2 === 1; // simple simulated toggle
        return { ...s, likes: isLiked ? s.likes - 1 : s.likes + 1 };
      }
      return s;
    }));
    // Sync active modal state
    if (selectedSighting && selectedSighting.id === id) {
      setSelectedSighting(prev => {
        if (!prev) return null;
        const isLiked = prev.likes % 2 === 1;
        return { ...prev, likes: isLiked ? prev.likes - 1 : prev.likes + 1 };
      });
    }
  };

  const handleAddComment = (sightingId: string) => {
    if (!newCommentText.trim()) return;
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      user: currentUser.name,
      text: newCommentText.trim(),
      date: 'Just Now',
      avatarColor: 'bg-accent-gold text-primary'
    };

    setSightings(prev => prev.map(s => {
      if (s.id === sightingId) {
        return { ...s, comments: [...s.comments, newComment] };
      }
      return s;
    }));

    if (selectedSighting && selectedSighting.id === sightingId) {
      setSelectedSighting(prev => {
        if (!prev) return null;
        return { ...prev, comments: [...prev.comments, newComment] };
      });
    }
    setNewCommentText('');
  };

  const handleCreateSighting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!upName.trim() || !upLocation.trim()) return;

    const newSighting: Sighting = {
      id: `sighting-${Date.now()}`,
      aircraftName: upName,
      category: upCategory,
      carrier: upCarrier || 'Unknown Carrier',
      location: upLocation,
      description: upDescription || 'Spotted flying high and captured with pristine zoom.',
      image: customImageUrl.trim() || selectedPresetImage,
      likes: 1,
      submittedBy: currentUser.name,
      submittedByAvatar: currentUser.avatar,
      date: new Date().toISOString().split('T')[0],
      camera: upCameraBody ? {
        body: upCameraBody,
        lens: upCameraLens || 'Standard Lens',
        settings: upCameraSettings || 'Auto Settings'
      } : undefined,
      comments: []
    };

    setSightings(prev => [newSighting, ...prev]);
    setIsUploadOpen(false);

    // Reset Form
    setUpName('');
    setUpCarrier('');
    setUpLocation('');
    setUpDescription('');
    setUpCameraBody('');
    setUpCameraLens('');
    setUpCameraSettings('');
    setCustomImageUrl('');
  };

  // Filter Logic
  const filteredSightings = sightings.filter(s => {
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch = 
      s.aircraftName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.carrier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.submittedBy.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Limit count if rendering on home snapshot
  const displaySightings = showFiltersOnly ? filteredSightings : filteredSightings.slice(0, 3);

  const categories = ['All', 'Commercial', 'Military', 'Private', 'Vintage'];

  return (
    <section className="py-20 bg-background border-y border-accent-gold/5">
      <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2 text-accent-gold">
              <span className="h-[1px] w-8 bg-accent-gold"></span>
              <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold">Live Photography Spotting</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-on-surface tracking-wider">
              Latest Sightings
            </h2>
            <p className="font-sans text-sm text-on-surface-variant max-w-lg mt-2">
              Real-time aviation captures shared by pilots, professionals, and ground spotters worldwide.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {showFiltersOnly ? (
              <button
                onClick={() => setIsUploadOpen(true)}
                className="flex items-center gap-2 gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-full hover:brightness-115 transition-all shadow-[0_0_15px_rgba(212,175,55,0.25)] cursor-pointer"
              >
                <Plus className="h-4 w-4 stroke-[3px]" />
                Submit Sighting
              </button>
            ) : (
              onViewAllClick && (
                <button
                  onClick={onViewAllClick}
                  className="flex items-center gap-2 border border-accent-gold/30 text-accent-gold hover:bg-accent-gold/10 font-sans text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full transition-all cursor-pointer"
                >
                  View All Gallery
                </button>
              )
            )}
          </div>
        </div>

        {/* Gallery Controls (Filter and Search) */}
        {showFiltersOnly && (
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center mb-8 bg-surface-container/60 p-4 border border-accent-gold/10 rounded-xl">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 font-sans text-xs uppercase tracking-wider font-semibold rounded-full transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'gold-gradient text-primary shadow-[0_0_10px_rgba(212,175,55,0.3)]'
                      : 'border border-accent-gold/15 text-on-surface-variant hover:text-on-surface hover:border-accent-gold/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-accent-gold" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plane, airport, airline or user..."
                className="w-full bg-background border border-accent-gold/20 rounded-full py-2.5 pl-11 pr-4 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/40 transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/70 hover:text-on-surface"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Sightings Display Grid */}
        {displaySightings.length === 0 ? (
          <div className="text-center py-20 bg-surface-container/25 rounded-2xl border border-dashed border-accent-gold/10">
            <Camera className="h-10 w-10 text-accent-gold/40 mx-auto mb-4" />
            <p className="font-sans text-sm text-on-surface-variant">No aircraft sightings match your active search criteria.</p>
            <button 
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 font-sans text-xs uppercase tracking-wider text-accent-gold hover:underline cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
            {/* If simple home snapshot, render 3 simple blocks. Else render interactive Grid */}
            {!showFiltersOnly ? (
              <>
                {/* Visual Bento Grid Matching Mockup */}
                <div 
                  onClick={() => setSelectedSighting(sightings[0])}
                  className="md:col-span-8 relative rounded-xl overflow-hidden group image-zoom cursor-pointer border border-accent-gold/10 h-[500px]"
                >
                  <img
                    alt={sightings[0]?.aircraftName}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    src={sightings[0]?.image}
                    referrerPolicy="no-referrer"
                  />
                  {/* Backdrop shading */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent flex flex-col justify-end p-6 md:p-8">
                    <span className="text-accent-gold font-sans text-xs uppercase tracking-widest mb-1.5 font-semibold">
                      {sightings[0]?.category} Precision
                    </span>
                    <h3 className="text-on-surface font-display text-xl md:text-2xl font-bold tracking-tight mb-2">
                      {sightings[0]?.aircraftName}
                    </h3>
                    <p className="text-on-surface-variant text-xs max-w-xl font-light line-clamp-2">
                      {sightings[0]?.description}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-4 grid grid-rows-2 gap-6 h-[500px]">
                  {sightings.slice(1, 3).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedSighting(item)}
                      className="relative rounded-xl overflow-hidden group image-zoom cursor-pointer border border-accent-gold/10 h-full"
                    >
                      <img
                        alt={item.aircraftName}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        src={item.image}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/10 to-transparent flex flex-col justify-end p-5">
                        <span className="text-accent-gold font-sans text-[10px] uppercase tracking-widest mb-1">
                          {item.category} spotting
                        </span>
                        <h4 className="text-on-surface font-display text-base font-bold">
                          {item.aircraftName}
                        </h4>
                        <p className="text-on-surface-variant/80 text-[11px] line-clamp-1">
                          {item.location}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              // Dynamic Grid for the main view
              filteredSightings.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedSighting(item)}
                  className="col-span-1 md:col-span-6 lg:col-span-4 bg-surface-container/40 rounded-xl border border-accent-gold/10 hover:border-accent-gold/30 hover:shadow-[0_0_25px_rgba(212,175,55,0.05)] transition-all cursor-pointer group flex flex-col overflow-hidden"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.aircraftName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-primary/90 backdrop-blur-md px-3 py-1 border border-accent-gold/20 text-accent-gold font-sans text-[10px] uppercase tracking-wider font-semibold rounded">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-on-surface group-hover:text-accent-gold transition-colors mb-1 line-clamp-1">
                        {item.aircraftName}
                      </h3>
                      <div className="flex items-center gap-1.5 text-on-surface-variant text-xs mb-3">
                        <MapPin className="h-3 w-3 text-accent-gold shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </div>
                      <p className="font-sans text-xs text-on-surface-variant/85 line-clamp-2 font-light leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-accent-gold/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-accent-gold/10 border border-accent-gold/30 flex items-center justify-center font-bold text-xs text-accent-gold">
                          {item.submittedByAvatar || item.submittedBy.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-sans text-[11px] font-semibold text-on-surface truncate max-w-[100px]">{item.submittedBy}</p>
                          <p className="font-sans text-[9px] text-on-surface-variant/60">{item.date}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={(e) => handleLike(item.id, e)}
                          className="flex items-center gap-1.5 text-on-surface-variant/80 hover:text-red-500 transition-colors cursor-pointer group/btn"
                        >
                          <Heart className={`h-4 w-4 ${item.likes % 2 === 1 ? 'fill-red-500 text-red-500' : 'group-hover/btn:scale-110'}`} />
                          <span className="text-xs font-mono">{item.likes}</span>
                        </button>
                        <div className="flex items-center gap-1.5 text-on-surface-variant/80">
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-xs font-mono">{item.comments.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Detailed Sighting View Modal */}
        <AnimatePresence>
          {selectedSighting && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSighting(null)}
                className="absolute inset-0 bg-background/80 backdrop-blur-md"
              />
              
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="relative bg-surface-container border border-accent-gold/20 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto z-10 grid grid-cols-1 md:grid-cols-12 shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedSighting(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-primary/95 border border-accent-gold/20 rounded-full text-accent-gold hover:bg-accent-gold hover:text-primary transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Sighting Image Display */}
                <div className="md:col-span-7 relative h-72 md:h-full min-h-[300px]">
                  <img
                    src={selectedSighting.image}
                    alt={selectedSighting.aircraftName}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 bg-primary/90 backdrop-blur-md px-3 py-1.5 border border-accent-gold/25 text-accent-gold font-sans text-xs uppercase tracking-wider font-semibold rounded">
                    {selectedSighting.category} Aircraft
                  </div>
                </div>

                {/* Sighting Meta & Comments */}
                <div className="md:col-span-5 p-6 flex flex-col h-[500px] md:h-[600px] justify-between">
                  <div className="overflow-y-auto pr-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-accent-gold/15 border border-accent-gold/20 text-accent-gold text-[10px] font-sans font-bold px-2 py-0.5 rounded">
                        {selectedSighting.carrier}
                      </div>
                    </div>
                    <h2 className="font-display text-xl font-bold text-on-surface mb-2">{selectedSighting.aircraftName}</h2>
                    
                    <div className="flex items-center gap-1 text-on-surface-variant text-xs mb-4">
                      <MapPin className="h-3 w-3 text-accent-gold shrink-0" />
                      <span>{selectedSighting.location}</span>
                    </div>

                    <p className="font-sans text-xs text-on-surface-variant/90 font-light leading-relaxed mb-6">
                      {selectedSighting.description}
                    </p>

                    {/* Camera Specs block */}
                    {selectedSighting.camera && (
                      <div className="bg-primary/40 border border-accent-gold/10 rounded-lg p-3.5 mb-6">
                        <div className="flex items-center gap-2 text-accent-gold mb-1.5">
                          <Camera className="h-3.5 w-3.5" />
                          <span className="font-sans text-[10px] uppercase tracking-wider font-bold">EXIF Metadata</span>
                        </div>
                        <p className="font-sans text-[11px] text-on-surface font-semibold">{selectedSighting.camera.body}</p>
                        <p className="font-sans text-[10px] text-on-surface-variant font-light">{selectedSighting.camera.lens}</p>
                        <p className="font-mono text-[9px] text-accent-gold/80 mt-1">{selectedSighting.camera.settings}</p>
                      </div>
                    )}

                    {/* Comments Section */}
                    <div>
                      <h4 className="font-sans text-xs uppercase tracking-wider font-bold text-accent-gold mb-3 flex items-center gap-1.5">
                        <MessageCircle className="h-3.5 w-3.5" />
                        Discussion ({selectedSighting.comments.length})
                      </h4>

                      {selectedSighting.comments.length === 0 ? (
                        <p className="font-sans text-[11px] text-on-surface-variant/50 italic mb-4">No comments yet. Clear the airwaves and write the first post.</p>
                      ) : (
                        <div className="space-y-3.5 mb-4">
                          {selectedSighting.comments.map((comment) => (
                            <div key={comment.id} className="flex gap-2.5 items-start bg-primary/10 p-2.5 rounded border border-accent-gold/5">
                              <div className={`h-6.5 w-6.5 rounded-full ${comment.avatarColor} flex items-center justify-center font-bold text-[10px] uppercase text-white shrink-0`}>
                                {comment.user.substring(0, 2).toUpperCase()}
                              </div>
                              <div className="flex-1">
                                <div className="flex justify-between items-center mb-0.5">
                                  <span className="font-sans text-[11px] font-bold text-on-surface">{comment.user}</span>
                                  <span className="font-sans text-[8px] text-on-surface-variant/50">{comment.date}</span>
                                </div>
                                <p className="font-sans text-[11px] text-on-surface-variant font-light">{comment.text}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Comments Input Area & Likes Footer */}
                  <div className="pt-4 border-t border-accent-gold/15 mt-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                        <span>Captured by:</span>
                        <strong className="text-on-surface font-semibold">{selectedSighting.submittedBy}</strong>
                      </div>
                      <button
                        onClick={() => handleLike(selectedSighting.id)}
                        className="flex items-center gap-1.5 bg-accent-gold/10 hover:bg-accent-gold/20 px-3 py-1.5 rounded-full border border-accent-gold/25 text-accent-gold transition-colors cursor-pointer"
                      >
                        <Heart className={`h-3.5 w-3.5 ${selectedSighting.likes % 2 === 1 ? 'fill-red-500 text-red-500' : ''}`} />
                        <span className="text-xs font-mono font-bold">{selectedSighting.likes}</span>
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newCommentText}
                        onChange={(e) => setNewCommentText(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') handleAddComment(selectedSighting.id); }}
                        placeholder="Write a flight response..."
                        className="flex-1 bg-background border border-accent-gold/25 rounded-full px-3.5 py-2 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/40"
                      />
                      <button
                        onClick={() => handleAddComment(selectedSighting.id)}
                        className="p-2 bg-accent-gold text-primary rounded-full hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5 stroke-[2.5px]" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Submit Sighting Modal */}
        <AnimatePresence>
          {isUploadOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsUploadOpen(false)}
                className="absolute inset-0 bg-background/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="relative bg-surface-container border border-accent-gold/25 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 p-6 md:p-8 shadow-2xl"
              >
                <button
                  onClick={() => setIsUploadOpen(false)}
                  className="absolute top-4 right-4 p-2 bg-primary/95 border border-accent-gold/15 rounded-full text-accent-gold hover:bg-accent-gold hover:text-primary transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>

                <h3 className="font-display text-xl font-extrabold uppercase text-accent-gold tracking-wide mb-2">Submit Aircraft Sighting</h3>
                <p className="font-sans text-xs text-on-surface-variant mb-6">Contribute your photographic logs to the Aerovantage database. All altitudes welcome.</p>

                <form onSubmit={handleCreateSighting} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Aircraft Model *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Boeing 747-8, F-22 Raptor"
                        value={upName}
                        onChange={(e) => setUpName(e.target.value)}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Category *</label>
                      <select
                        value={upCategory}
                        onChange={(e) => setUpCategory(e.target.value as any)}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                      >
                        <option value="Commercial">Commercial Aviation</option>
                        <option value="Military">Military Fighter/Transport</option>
                        <option value="Private">Private/Corporate Jet</option>
                        <option value="Vintage">Vintage/Warbird</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Carrier / Airwing</label>
                      <input
                        type="text"
                        placeholder="e.g., AeroVista, USAF, Private Owner"
                        value={upCarrier}
                        onChange={(e) => setUpCarrier(e.target.value)}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Sighting Location *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., KLAX Runway 24R, London Heathrow"
                        value={upLocation}
                        onChange={(e) => setUpLocation(e.target.value)}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Image Selection *</label>
                    <p className="text-[10px] text-on-surface-variant/60 mb-2">Select a gorgeous preset aircraft photo or input your custom web image URL below:</p>
                    <div className="grid grid-cols-5 gap-2 mb-3">
                      {PRESET_UPLOAD_IMAGES.map(img => (
                        <button
                          key={img.url}
                          type="button"
                          onClick={() => { setSelectedPresetImage(img.url); setCustomImageUrl(''); }}
                          className={`relative h-14 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            selectedPresetImage === img.url && !customImageUrl
                              ? 'border-accent-gold scale-95 shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={img.url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          {selectedPresetImage === img.url && !customImageUrl && (
                            <div className="absolute inset-0 bg-primary/30 flex items-center justify-center">
                              <Check className="h-4 w-4 text-accent-gold stroke-[3.5px]" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                    
                    <input
                      type="url"
                      placeholder="Or paste custom image web URL (https://...)"
                      value={customImageUrl}
                      onChange={(e) => {
                        setCustomImageUrl(e.target.value);
                        setSelectedPresetImage('');
                      }}
                      className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2 text-xs text-on-surface outline-none focus:border-accent-gold"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">EXIF Camera Equipment (Optional)</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Camera body (e.g., Sony A7R V)"
                        value={upCameraBody}
                        onChange={(e) => setUpCameraBody(e.target.value)}
                        className="bg-background border border-accent-gold/20 rounded-lg px-3 py-2 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                      <input
                        type="text"
                        placeholder="Lens (e.g., FE 70-200mm f/2.8)"
                        value={upCameraLens}
                        onChange={(e) => setUpCameraLens(e.target.value)}
                        className="bg-background border border-accent-gold/20 rounded-lg px-3 py-2 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                      <input
                        type="text"
                        placeholder="Settings (e.g., f/4, 1/1000s, ISO 200)"
                        value={upCameraSettings}
                        onChange={(e) => setUpCameraSettings(e.target.value)}
                        className="bg-background border border-accent-gold/20 rounded-lg px-3 py-2 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Sighting Log Description</label>
                    <textarea
                      rows={2.5}
                      placeholder="Provide flight altitude observations, takeoff angle notes, or interesting context regarding this aircraft..."
                      value={upDescription}
                      onChange={(e) => setUpDescription(e.target.value)}
                      className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2 text-xs text-on-surface outline-none focus:border-accent-gold resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-accent-gold/15 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsUploadOpen(false)}
                      className="px-5 py-2.5 border border-accent-gold/15 text-on-surface-variant font-sans text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-accent-gold/5 transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-2.5 gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-bold rounded-full hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] cursor-pointer"
                    >
                      Publish Sighting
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
