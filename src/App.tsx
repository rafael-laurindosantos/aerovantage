import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Compass, Shield, Users, Sparkles, CheckCircle2, MessageSquare, Heart, X, Search as SearchIcon, ArrowUpRight, Plane } from 'lucide-react';

// Data imports
import { 
  INITIAL_SIGHTINGS, 
  INITIAL_EVENTS, 
  INITIAL_THREADS, 
  INITIAL_FLIGHTS,
  Sighting, 
  Event, 
  Thread 
} from './data';

// Component imports
import Header from './components/Header';
import Hero from './components/Hero';
import Sightings from './components/Sightings';
import Events from './components/Events';
import SpecsWiki from './components/SpecsWiki';
import TelemetryRadar from './components/TelemetryRadar';
import CommunityForum from './components/CommunityForum';
import MemberHub from './components/MemberHub';
import Footer from './components/Footer';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState({ name: 'SierraAlpha', avatar: 'SA' });

  // Core Applet States
  const [sightings, setSightings] = useState<Sighting[]>(INITIAL_SIGHTINGS);
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);
  const [threads, setThreads] = useState<Thread[]>(INITIAL_THREADS);

  // Global Hangar Search state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  // Global Search Filter
  const searchResults = {
    sightings: sightings.filter(s => s.aircraftName.toLowerCase().includes(globalQuery.toLowerCase())),
    events: events.filter(e => e.title.toLowerCase().includes(globalQuery.toLowerCase())),
    threads: threads.filter(t => t.title.toLowerCase().includes(globalQuery.toLowerCase()))
  };

  const hasResults = 
    searchResults.sightings.length > 0 || 
    searchResults.events.length > 0 || 
    searchResults.threads.length > 0;

  return (
    <div className="bg-background text-on-surface font-sans selection:bg-accent-gold/30 min-h-screen flex flex-col justify-between overflow-x-hidden">
      
      {/* Top Navigation */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        onSearchClick={() => setIsSearchOpen(true)}
        hasProfile={currentUser.name !== 'SierraAlpha' || sightings.length > INITIAL_SIGHTINGS.length}
      />

      {/* Main Container with smooth fading animations */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {currentTab === 'home' && (
              <>
                {/* 1. Hero segment */}
                <Hero 
                  onJoinHangar={() => setCurrentTab('profile')}
                  onExploreSpecs={() => setCurrentTab('specs')}
                />

                {/* 2. Sightings bento snapshot (matches exact mockup images & labels) */}
                <Sightings 
                  sightings={sightings} 
                  setSightings={setSightings} 
                  currentUser={currentUser}
                  onViewAllClick={() => setCurrentTab('gallery')}
                  showFiltersOnly={false}
                />

                {/* 3. Upcoming Events airshow calendar */}
                <Events 
                  events={events} 
                  setEvents={setEvents} 
                />

                {/* 4. Interactive Community CTA Section matching the footer design concept */}
                <section className="py-20 relative bg-background border-t border-accent-gold/10">
                  <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
                    <div className="relative overflow-hidden rounded-2xl bg-surface border border-accent-gold/20 p-8 md:p-12 lg:px-24">
                      
                      {/* background soft glow */}
                      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent-gold/5 blur-[120px] pointer-events-none" />
                      
                      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        
                        {/* CTA Text Column */}
                        <div>
                          <div className="flex items-center gap-2 mb-3 text-accent-gold">
                            <span className="h-[1px] w-8 bg-accent-gold"></span>
                            <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold">Join Our Airspace</span>
                          </div>
                          
                          <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-6 leading-tight text-on-surface">
                            Join the Aerovantage <br />
                            <span className="text-accent-gold text-glow">Community</span>
                          </h2>
                          
                          <p className="font-sans text-sm text-on-surface-variant mb-8 max-w-lg leading-relaxed font-light">
                            Gain secure credentials to the world's most comprehensive aviation database. Connect with 50,000+ commercial pilots, spotters, and military flight crew sharing technical insights, flight diaries, and EXIF settings.
                          </p>

                          <ul className="space-y-3.5 mb-8">
                            <li className="flex items-center gap-3">
                              <CheckCircle2 className="h-4.5 w-4.5 text-accent-gold shrink-0" />
                              <span className="font-sans text-xs text-on-surface">Exclusive High-Res Sighting Gallery Access</span>
                            </li>
                            <li className="flex items-center gap-3">
                              <CheckCircle2 className="h-4.5 w-4.5 text-accent-gold shrink-0" />
                              <span className="font-sans text-xs text-on-surface">Live Flight Telemetry Overrides Dashboard</span>
                            </li>
                            <li className="flex items-center gap-3">
                              <CheckCircle2 className="h-4.5 w-4.5 text-accent-gold shrink-0" />
                              <span className="font-sans text-xs text-on-surface">Priority RSVP Passes to Airshows</span>
                            </li>
                          </ul>

                          <div className="flex flex-col sm:flex-row gap-4">
                            <button 
                              onClick={() => setCurrentTab('profile')}
                              className="gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-extrabold px-8 py-3.5 rounded-full hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                            >
                              Create Free Account
                            </button>
                            <button 
                              onClick={() => setCurrentTab('specs')}
                              className="border border-accent-gold/30 text-accent-gold font-sans text-xs uppercase tracking-wider font-semibold px-8 py-3.5 rounded-full hover:bg-accent-gold/10 active:scale-95 transition-all cursor-pointer"
                            >
                              Learn More
                            </button>
                          </div>
                        </div>

                        {/* Interactive Widget Column (Matches visual thread snippet on mockup) */}
                        <div className="hidden md:block">
                          <div 
                            onClick={() => setCurrentTab('community')}
                            className="glass-panel p-6 rounded-2xl border border-accent-gold/25 hover:border-accent-gold/55 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all cursor-pointer group"
                          >
                            <div className="flex items-center gap-4 mb-6">
                              <div className="w-12 h-12 rounded-xl bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center text-accent-gold">
                                <Users className="h-6 w-6 stroke-[1.5px]" />
                              </div>
                              <div>
                                <p className="font-sans text-[10px] text-accent-gold uppercase tracking-wider font-bold">Trending Thread</p>
                                <h4 className="font-display text-base font-extrabold text-on-surface group-hover:text-accent-gold transition-colors">
                                  Next-Gen Avionics Systems
                                </h4>
                              </div>
                            </div>
                            
                            <p className="font-sans text-xs italic text-on-surface-variant/90 leading-relaxed font-light mb-6">
                              "The transition from G1000 to the latest touchscreen flight decks has completely changed our cockpit workflow. Let's discuss the physical safety guidelines and reliability during actual severe turbulence..."
                            </p>

                            <div className="flex justify-between items-center border-t border-accent-gold/10 pt-4">
                              <div className="flex -space-x-2.5">
                                <div className="w-8 h-8 rounded-full border-2 border-primary bg-amber-600 flex items-center justify-center font-bold text-[8px] text-white">SA</div>
                                <div className="w-8 h-8 rounded-full border-2 border-primary bg-indigo-600 flex items-center justify-center font-bold text-[8px] text-white">MO</div>
                                <div className="w-8 h-8 rounded-full border-2 border-primary bg-teal-600 flex items-center justify-center font-bold text-[8px] text-white">AV</div>
                                <div className="w-8 h-8 rounded-full border-2 border-primary bg-surface-bright flex items-center justify-center text-[8px] font-bold text-accent-gold">+2.4k</div>
                              </div>
                              
                              <span className="font-mono text-[10px] text-accent-gold/85 hover:underline flex items-center gap-1 font-bold uppercase">
                                Open cockpit <ArrowUpRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {currentTab === 'gallery' && (
              <Sightings 
                sightings={sightings} 
                setSightings={setSightings} 
                currentUser={currentUser}
                showFiltersOnly={true}
              />
            )}

            {currentTab === 'specs' && (
              <SpecsWiki />
            )}

            {currentTab === 'events' && (
              <Events 
                events={events} 
                setEvents={setEvents} 
              />
            )}

            {currentTab === 'community' && (
              <CommunityForum 
                threads={threads} 
                setThreads={setThreads} 
                currentUser={currentUser}
              />
            )}

            {currentTab === 'radar' && (
              <TelemetryRadar />
            )}

            {currentTab === 'profile' && (
              <MemberHub 
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                mySightings={sightings}
                myThreads={threads}
                myEvents={events}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer />

      {/* Global search hangar Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 md:p-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              className="relative bg-surface-container border border-accent-gold/25 rounded-2xl w-full max-w-2xl overflow-hidden z-10 shadow-2xl p-6"
            >
              {/* Search Header input */}
              <div className="relative mb-6">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-accent-gold" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Query hangar database (e.g., Concorde, airshow, touchscreens, radar)..."
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  className="w-full bg-background border border-accent-gold/25 rounded-xl py-3.5 pl-12 pr-10 text-sm font-sans text-on-surface placeholder:text-on-surface-variant/40 outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/40"
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-on-surface"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Live search results */}
              <div className="max-h-[50vh] overflow-y-auto space-y-5 pr-1">
                {globalQuery.trim() === '' ? (
                  <div className="py-8 text-center text-on-surface-variant/50">
                    <Plane className="h-8 w-8 text-accent-gold/35 mx-auto mb-2 animate-bounce" />
                    <p className="font-sans text-xs">Enter queries to find flights, sightings, forum topics, and airshow dates.</p>
                  </div>
                ) : !hasResults ? (
                  <div className="py-8 text-center text-on-surface-variant/50">
                    <p className="font-sans text-xs">No aircraft database records matched your search query.</p>
                  </div>
                ) : (
                  <>
                    {/* Sightings Match */}
                    {searchResults.sightings.length > 0 && (
                      <div>
                        <h4 className="font-sans text-[10px] uppercase tracking-wider font-extrabold text-accent-gold mb-2">Aircraft Sightings</h4>
                        <div className="space-y-2">
                          {searchResults.sightings.map(s => (
                            <button
                              key={s.id}
                              onClick={() => {
                                setCurrentTab('gallery');
                                setIsSearchOpen(false);
                              }}
                              className="w-full p-3 bg-background hover:bg-accent-gold/5 border border-accent-gold/10 rounded-xl text-left flex gap-3 items-center transition-all cursor-pointer"
                            >
                              <img src={s.image} className="h-10 w-16 object-cover rounded" referrerPolicy="no-referrer" />
                              <div>
                                <span className="font-display text-xs font-bold text-on-surface block">{s.aircraftName}</span>
                                <span className="font-sans text-[10px] text-on-surface-variant">{s.location}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Events Match */}
                    {searchResults.events.length > 0 && (
                      <div>
                        <h4 className="font-sans text-[10px] uppercase tracking-wider font-extrabold text-accent-gold mb-2 font-bold">Airshows &amp; Meetings</h4>
                        <div className="space-y-2">
                          {searchResults.events.map(e => (
                            <button
                              key={e.id}
                              onClick={() => {
                                setCurrentTab('events');
                                setIsSearchOpen(false);
                              }}
                              className="w-full p-3 bg-background hover:bg-accent-gold/5 border border-accent-gold/10 rounded-xl text-left flex justify-between items-center transition-all cursor-pointer"
                            >
                              <div>
                                <span className="font-display text-xs font-bold text-on-surface block">{e.title}</span>
                                <span className="font-sans text-[10px] text-on-surface-variant">{e.location}</span>
                              </div>
                              <span className="bg-accent-gold/15 text-accent-gold text-[9px] font-bold px-2 py-0.5 rounded font-mono">{e.date}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Threads Match */}
                    {searchResults.threads.length > 0 && (
                      <div>
                        <h4 className="font-sans text-[10px] uppercase tracking-wider font-extrabold text-accent-gold mb-2">Forum Discussions</h4>
                        <div className="space-y-2">
                          {searchResults.threads.map(t => (
                            <button
                              key={t.id}
                              onClick={() => {
                                setCurrentTab('community');
                                setIsSearchOpen(false);
                              }}
                              className="w-full p-3 bg-background hover:bg-accent-gold/5 border border-accent-gold/10 rounded-xl text-left flex justify-between items-center transition-all cursor-pointer"
                            >
                              <div>
                                <span className="font-display text-xs font-bold text-on-surface block leading-tight">{t.title}</span>
                                <span className="font-sans text-[10px] text-on-surface-variant/60">by {t.author}</span>
                              </div>
                              <span className="text-[10px] font-mono text-accent-gold/80">{t.repliesCount} replies</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
