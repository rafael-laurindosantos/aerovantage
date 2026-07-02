import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Pin, Plus, X, Users, Check, Clock } from 'lucide-react';
import { Event } from '../data';

interface EventsProps {
  events: Event[];
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
}

export default function Events({ events, setEvents }: EventsProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [evTitle, setEvTitle] = useState('');
  const [evDate, setEvDate] = useState('');
  const [evLocation, setEvLocation] = useState('');
  const [evDescription, setEvDescription] = useState('');

  const toggleRSVP = (id: string) => {
    setEvents(prev => prev.map(ev => {
      if (ev.id === id) {
        const nextState = !ev.rsvpd;
        return {
          ...ev,
          rsvpd: nextState,
          pinsCount: nextState ? ev.pinsCount + 1 : ev.pinsCount - 1
        };
      }
      return ev;
    }));
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle.trim() || !evDate.trim() || !evLocation.trim()) return;

    const newEvent: Event = {
      id: `event-${Date.now()}`,
      title: evTitle,
      date: evDate.toUpperCase(),
      location: evLocation,
      description: evDescription || 'Join other aviation collective members to discuss technical specs and observe pristine flight trajectories.',
      rsvpd: true,
      pinsCount: 1
    };

    setEvents(prev => [...prev, newEvent]);
    setIsFormOpen(false);

    // Reset Form
    setEvTitle('');
    setEvDate('');
    setEvLocation('');
    setEvDescription('');
  };

  return (
    <section className="py-20 bg-background">
      <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
        
        {/* Banner matching layout of screenshot */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 border-b border-accent-gold/15 pb-6 gap-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center text-accent-gold rounded">
              <Calendar className="h-8 w-8 stroke-[1.5px]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-[1px] w-6 bg-accent-gold"></span>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-semibold text-accent-gold">Aero Calendar</span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-on-surface tracking-tight">
                Upcoming Airshows &amp; Events
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <img
              alt="A formation of vintage military fighter jets performing an aerial maneuver against a clear blue sky."
              className="h-16 w-32 object-cover rounded border border-accent-gold/25 select-none pointer-events-none"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR7JfROf2ibD4i5vjNoigl1Ndg_rU-Jb_ld8a9xjJZcy1F9Lmv9jzKRm1ZGIpUpZHwoGcKTYFHJxabCDNAEanrtfv76Hohy1ADuWLBPPXkBNWBMLuLE7_Glj_GvhFlvMADHqtIOoq4XrQ7b-4k8KT0xgfFUxF1Rj2NgG3E2Ansbqjoa5OQX8x1CmhoytyQy5B3NfwfNF7OZI8hX_qjsDLDc0I4KVBiviXn2JsrzjN6NM_DGsguOQRcPw"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setIsFormOpen(true)}
              className="flex items-center gap-2 border border-accent-gold/30 text-accent-gold hover:bg-accent-gold/10 font-sans text-xs uppercase tracking-wider font-semibold px-5 py-3 rounded-full transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Schedule Event
            </button>
          </div>
        </div>

        {/* RSVP Snapshot Alert banner if there are confirmed RSVPs */}
        {events.some(e => e.rsvpd) && (
          <div className="mb-8 p-4 bg-accent-gold/5 border border-accent-gold/20 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in duration-300">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-accent-gold/20 flex items-center justify-center">
                <Check className="h-4 w-4 text-accent-gold stroke-[2.5px]" />
              </div>
              <div>
                <h4 className="font-sans text-xs uppercase tracking-wider font-bold text-accent-gold">RSVP Registered</h4>
                <p className="font-sans text-xs text-on-surface-variant/90">
                  You have confirmed entry passes for <strong className="text-on-surface">{events.filter(e => e.rsvpd).length} aviation events</strong>. Check your inbox for security credentials.
                </p>
              </div>
            </div>
            <div className="flex -space-x-2">
              <div className="h-8 w-8 rounded-full bg-amber-600 border border-primary flex items-center justify-center font-bold text-[9px] text-white">SA</div>
              <div className="h-8 w-8 rounded-full bg-indigo-600 border border-primary flex items-center justify-center font-bold text-[9px] text-white">MO</div>
              <div className="h-8 w-8 rounded-full bg-emerald-600 border border-primary flex items-center justify-center font-bold text-[9px] text-white font-mono">+12k</div>
            </div>
          </div>
        )}

        {/* Events Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className={`glass-panel p-6 rounded-xl border transition-all duration-300 group flex flex-col justify-between h-[360px] ${
                event.rsvpd
                  ? 'border-accent-gold/50 bg-accent-gold/5 shadow-[0_0_20px_rgba(212,175,55,0.06)]'
                  : 'border-accent-gold/10 hover:border-accent-gold/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-accent-gold/10 text-accent-gold px-3 py-1 border border-accent-gold/20 rounded font-sans text-xs uppercase tracking-wider font-bold">
                    {event.date}
                  </div>
                  <button
                    onClick={() => toggleRSVP(event.id)}
                    className={`p-2 rounded-full transition-colors ${
                      event.rsvpd
                        ? 'text-accent-gold bg-accent-gold/15'
                        : 'text-on-surface-variant/40 hover:text-accent-gold'
                    }`}
                    title="Pin Event"
                  >
                    <Pin className={`h-4 w-4 transform transition-transform group-hover:scale-110 ${event.rsvpd ? 'fill-accent-gold text-accent-gold rotate-45' : ''}`} />
                  </button>
                </div>

                <h3 className="font-display text-lg font-extrabold text-on-surface mb-2 group-hover:text-accent-gold transition-colors">
                  {event.title}
                </h3>
                
                <p className="font-sans text-xs text-on-surface-variant/85 font-light leading-relaxed line-clamp-4 mb-4">
                  {event.description}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-4 text-on-surface-variant/70 text-[11px] mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-accent-gold shrink-0" />
                    <span className="truncate max-w-[130px]">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-1 font-mono">
                    <Users className="h-3.5 w-3.5 text-accent-gold" />
                    <span>{event.pinsCount} Pilots</span>
                  </div>
                </div>

                <button
                  onClick={() => toggleRSVP(event.id)}
                  className={`w-full py-2.5 font-sans text-xs uppercase tracking-wider font-bold rounded-full border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    event.rsvpd
                      ? 'bg-accent-gold text-primary border-transparent hover:brightness-110 shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                      : 'border-accent-gold/30 text-accent-gold hover:bg-accent-gold hover:text-primary'
                  }`}
                >
                  {event.rsvpd && <Check className="h-3.5 w-3.5 stroke-[3px]" />}
                  {event.rsvpd ? 'RSVP Confirmed' : 'RSVP for Hangar Access'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Event Modal */}
        <AnimatePresence>
          {isFormOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsFormOpen(false)}
                className="absolute inset-0 bg-background/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="relative bg-surface-container border border-accent-gold/25 rounded-2xl w-full max-w-lg p-6 md:p-8 z-10 shadow-2xl"
              >
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="absolute top-4 right-4 p-2 bg-primary/95 border border-accent-gold/15 rounded-full text-accent-gold hover:bg-accent-gold hover:text-primary transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>

                <h3 className="font-display text-xl font-extrabold uppercase text-accent-gold tracking-wide mb-2">Schedule Aviation Event</h3>
                <p className="font-sans text-xs text-on-surface-variant mb-6">Organize flying rallies, spotter meetups, or technical spec summits within the collective hangar.</p>

                <form onSubmit={handleCreateEvent} className="space-y-4">
                  <div>
                    <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Event Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., KLAX Runway Spotting Gathering"
                      value={evTitle}
                      onChange={(e) => setEvTitle(e.target.value)}
                      className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Aero Date *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., NOV 10 or AUG 12-15"
                        value={evDate}
                        onChange={(e) => setEvDate(e.target.value)}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Location *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Clutter's Park, CA"
                        value={evLocation}
                        onChange={(e) => setEvLocation(e.target.value)}
                        className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2.5 text-xs text-on-surface outline-none focus:border-accent-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] uppercase tracking-wider font-bold text-accent-gold mb-1.5">Brief description *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Static aircraft tours, flypasts details, fuel-sharing plans, or camera zoom rules..."
                      value={evDescription}
                      onChange={(e) => setEvDescription(e.target.value)}
                      className="w-full bg-background border border-accent-gold/20 rounded-lg px-3 py-2 text-xs text-on-surface outline-none focus:border-accent-gold resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-accent-gold/15 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-5 py-2.5 border border-accent-gold/15 text-on-surface-variant font-sans text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-accent-gold/5 transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-2.5 gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-bold rounded-full hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] cursor-pointer"
                    >
                      Create Event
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
