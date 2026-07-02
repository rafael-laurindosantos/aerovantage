import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, User, FileText, CheckCircle2, MessageSquare, Heart, RefreshCw, Star, Edit3 } from 'lucide-react';
import { Sighting, Event, Thread } from '../data';

interface MemberHubProps {
  currentUser: { name: string; avatar: string };
  setCurrentUser: (user: { name: string; avatar: string }) => void;
  mySightings: Sighting[];
  myThreads: Thread[];
  myEvents: Event[];
}

export default function MemberHub({ currentUser, setCurrentUser, mySightings, myThreads, myEvents }: MemberHubProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(currentUser.name);
  const [tempAvatar, setTempAvatar] = useState(currentUser.avatar);
  const [favoritePlane, setFavoritePlane] = useState('Concorde (SST)');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempName.trim()) return;
    setCurrentUser({
      name: tempName,
      avatar: tempAvatar.substring(0, 2).toUpperCase()
    });
    setIsEditing(false);
  };

  const userRsvpdEvents = myEvents.filter(e => e.rsvpd);
  const userUploadedSightings = mySightings.filter(s => s.submittedBy === currentUser.name);
  const userThreads = myThreads.filter(t => t.author === currentUser.name);

  return (
    <section className="py-20 bg-background">
      <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
        
        {/* Header Block */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2 text-accent-gold">
            <span className="h-[1px] w-8 bg-accent-gold"></span>
            <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold">Authorized Hangar Card</span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-on-surface tracking-wider">
            Hangar Member Hub
          </h2>
          <p className="font-sans text-sm text-on-surface-variant max-w-2xl mt-2">
            View your custom flight deck license, track your event RSVP gate passes, and audit your submitted aircraft photography and discussion threads.
          </p>
        </div>

        {/* Profile Card and Edit Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Pilot License Card (looks ultra premium, glassmorphism card) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl glass-panel border border-accent-gold/30 p-6 shadow-2xl">
              {/* background logo watermark */}
              <div className="absolute top-0 right-0 w-32 h-full bg-accent-gold/5 blur-[50px] pointer-events-none" />
              
              <div className="flex justify-between items-start border-b border-accent-gold/25 pb-4 mb-6">
                <div>
                  <h3 className="font-display text-sm font-black text-on-surface tracking-wider">AEROVANTAGE AVIATION COLLECTIVE</h3>
                  <p className="font-sans text-[8px] text-accent-gold font-bold tracking-widest uppercase">INTERNATIONAL RADAR OPERATIONS REGISTRY</p>
                </div>
                <Shield className="h-7 w-7 text-accent-gold" />
              </div>

              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                {/* Photo space */}
                <div className="relative">
                  <div className="h-28 w-24 bg-primary/80 border-2 border-accent-gold rounded-lg flex flex-col items-center justify-center font-display font-extrabold text-2xl text-accent-gold shadow-[0_0_15px_rgba(212,175,55,0.25)]">
                    {currentUser.avatar}
                  </div>
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-accent-gold text-primary font-mono text-[8px] px-2 py-0.5 rounded font-bold uppercase whitespace-nowrap">
                    ACTIVE PILOT
                  </span>
                </div>

                {/* Personal specs */}
                <div className="flex-1 space-y-2.5 font-sans text-xs text-on-surface-variant text-center sm:text-left w-full">
                  <div>
                    <span className="text-accent-gold/60 text-[9px] uppercase font-bold tracking-wider block">Call Sign (Identifier)</span>
                    <span className="text-on-surface text-sm font-extrabold">{currentUser.name}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-accent-gold/60 text-[9px] uppercase font-bold tracking-wider block">Hangar ID Code</span>
                      <span className="text-on-surface font-mono font-bold text-[11px]">AV-2026-904X</span>
                    </div>
                    <div>
                      <span className="text-accent-gold/60 text-[9px] uppercase font-bold tracking-wider block">Favorite Bird</span>
                      <span className="text-on-surface font-semibold truncate block" title={favoritePlane}>{favoritePlane}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-accent-gold/60 text-[9px] uppercase font-bold tracking-wider block">Registry Date</span>
                      <span className="text-on-surface font-mono font-medium text-[11px]">2026-07-01</span>
                    </div>
                    <div>
                      <span className="text-accent-gold/60 text-[9px] uppercase font-bold tracking-wider block">Authorization Level</span>
                      <span className="text-accent-gold font-bold">L3 COMMANDER</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Badges list */}
              <div className="border-t border-accent-gold/15 mt-6 pt-4">
                <span className="text-accent-gold/60 text-[9px] uppercase font-bold tracking-wider block mb-2">EARNED COLLECTIVE BADGES</span>
                <div className="flex flex-wrap gap-2">
                  <span className="flex items-center gap-1 bg-accent-gold/15 border border-accent-gold/25 text-accent-gold text-[9px] font-bold px-2.5 py-1 rounded">
                    <Star className="h-2.5 w-2.5 fill-accent-gold" />
                    Supersonic Spotter
                  </span>
                  <span className="flex items-center gap-1 bg-blue-500/10 border border-blue-500/25 text-blue-400 text-[9px] font-bold px-2.5 py-1 rounded">
                    <Sparkles className="h-2.5 w-2.5" />
                    Radar Controller
                  </span>
                  <span className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[9px] font-bold px-2.5 py-1 rounded">
                    <User className="h-2.5 w-2.5" />
                    Hangar Veteran
                  </span>
                </div>
              </div>

              {/* Edit toggle */}
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="mt-6 w-full py-2.5 border border-accent-gold/25 text-accent-gold hover:bg-accent-gold hover:text-primary font-sans text-xs uppercase tracking-wider font-bold rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                {isEditing ? 'Close Editor' : 'Edit Pilot Credentials'}
              </button>
            </div>
          </div>

          {/* Column 2: Edit Form (Conditional) or List of contributions */}
          <div className="lg:col-span-7 space-y-6">
            
            {isEditing ? (
              /* Pilot Credentials Form */
              <div className="bg-surface-container/30 border border-accent-gold/20 p-6 rounded-2xl">
                <h3 className="font-display text-base font-extrabold uppercase text-accent-gold mb-1">Modify Pilot Registry</h3>
                <p className="font-sans text-xs text-on-surface-variant mb-6 font-light">Updates your call sign and registration avatar in the global spotting and community charts.</p>

                <form onSubmit={handleSave} className="space-y-4">
                  <div>
                    <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Pilot Call Sign Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Maverick, AeroSpotter99"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Favorite Aircraft Category</label>
                      <input
                        type="text"
                        placeholder="e.g., Concorde, Boeing 747"
                        value={favoritePlane}
                        onChange={(e) => setFavoritePlane(e.target.value)}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Avatar Initials (Max 2 Chars)</label>
                      <input
                        type="text"
                        maxLength={2}
                        required
                        placeholder="e.g., AM, ER"
                        value={tempAvatar}
                        onChange={(e) => setTempAvatar(e.target.value.toUpperCase())}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold font-mono font-bold"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-accent-gold/15 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 border border-accent-gold/15 text-on-surface-variant font-sans text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-accent-gold/5 transition-all cursor-pointer"
                    >
                      Discard
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-2.5 gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-bold rounded-full hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] cursor-pointer"
                    >
                      Save License Card
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* Lists of Contributions / Hangar passes */
              <div className="space-y-6">
                
                {/* RSVP Gate Passes */}
                <div className="bg-surface-container/30 border border-accent-gold/15 rounded-2xl p-6">
                  <h4 className="font-display text-sm font-extrabold uppercase text-accent-gold mb-4 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4.5 w-4.5" />
                    Active RSVP Gate Passes ({userRsvpdEvents.length})
                  </h4>

                  {userRsvpdEvents.length === 0 ? (
                    <p className="font-sans text-xs text-on-surface-variant/55 italic">You have not scheduled any gate passes. RSVP on the Events page to display your active credentials.</p>
                  ) : (
                    <div className="space-y-3.5">
                      {userRsvpdEvents.map(ev => (
                        <div key={ev.id} className="p-3 bg-primary/20 border border-accent-gold/20 rounded-xl flex justify-between items-center">
                          <div>
                            <span className="font-mono text-[10px] text-accent-gold uppercase font-bold tracking-wider block">{ev.date}</span>
                            <span className="font-display text-xs font-bold text-on-surface">{ev.title}</span>
                          </div>
                          <span className="bg-accent-gold/10 text-accent-gold border border-accent-gold/30 text-[9px] font-sans font-bold px-2 py-0.5 rounded uppercase">
                            Gate Pass Confirmed
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* My Aircraft Sightings */}
                <div className="bg-surface-container/30 border border-accent-gold/15 rounded-2xl p-6">
                  <h4 className="font-display text-sm font-extrabold uppercase text-accent-gold mb-4 flex items-center gap-1.5">
                    <FileText className="h-4.5 w-4.5" />
                    My Uploaded Sightings ({userUploadedSightings.length})
                  </h4>

                  {userUploadedSightings.length === 0 ? (
                    <p className="font-sans text-xs text-on-surface-variant/55 italic">You have not published any aircraft photos. Submit sightings on the Gallery page to build your spotter career.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {userUploadedSightings.map(sight => (
                        <div key={sight.id} className="bg-surface border border-accent-gold/10 rounded-xl overflow-hidden flex gap-3 p-2 items-center">
                          <img src={sight.image} className="h-12 w-20 object-cover rounded border border-accent-gold/10" referrerPolicy="no-referrer" />
                          <div className="min-w-0 flex-1">
                            <span className="font-sans text-[9px] text-accent-gold uppercase block">{sight.category}</span>
                            <span className="font-display text-xs font-bold text-on-surface block truncate">{sight.aircraftName}</span>
                            <span className="font-mono text-[9px] text-on-surface-variant/60 block flex items-center gap-1">
                              <Heart className="h-2.5 w-2.5 text-red-400 fill-red-400" /> {sight.likes} Likes
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* My Discussion Threads */}
                <div className="bg-surface-container/30 border border-accent-gold/15 rounded-2xl p-6">
                  <h4 className="font-display text-sm font-extrabold uppercase text-accent-gold mb-4 flex items-center gap-1.5">
                    <MessageSquare className="h-4.5 w-4.5" />
                    My Discussion Threads ({userThreads.length})
                  </h4>

                  {userThreads.length === 0 ? (
                    <p className="font-sans text-xs text-on-surface-variant/55 italic">You have not initiated any cockpit topics. Create discussions on the Community board.</p>
                  ) : (
                    <div className="space-y-3.5">
                      {userThreads.map(th => (
                        <div key={th.id} className="p-3 bg-surface border border-accent-gold/10 rounded-xl flex justify-between items-center">
                          <div>
                            <span className="font-sans text-[8px] text-on-surface-variant/50 uppercase block">{th.category} • {th.date}</span>
                            <span className="font-display text-xs font-extrabold text-on-surface leading-tight block line-clamp-1">{th.title}</span>
                          </div>
                          <div className="flex gap-2 text-[9px] font-mono text-accent-gold/80">
                            <span>{th.votesCount} votes</span>
                            <span>{th.repliesCount} replies</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
