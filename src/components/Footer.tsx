import React, { useState } from 'react';
import { Plane, Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="w-full bg-background border-t border-accent-gold/10 pt-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-16 pb-12 w-full max-w-screen-2xl mx-auto">
        
        {/* Aero Intro Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-accent-gold">
            <Plane className="h-5 w-5 transform rotate-45" />
            <span className="font-display font-extrabold text-lg text-accent-gold tracking-tight">AEROVANTAGE</span>
          </div>
          <p className="font-sans text-xs text-on-surface-variant/80 font-light leading-relaxed">
            The ultimate high-fidelity platform for aviation enthusiasts, certified pilots, professionals, and the next generation of aviators.
          </p>
        </div>

        {/* Resources Column */}
        <div>
          <h4 className="font-display text-xs text-on-surface mb-4 font-bold tracking-widest uppercase">RESOURCES</h4>
          <div className="flex flex-col gap-2.5">
            <a className="font-sans text-xs text-on-surface-variant hover:text-accent-gold transition-colors duration-200" href="#">Flight Log</a>
            <a className="font-sans text-xs text-on-surface-variant hover:text-accent-gold transition-colors duration-200" href="#">Safety Protocol</a>
            <a className="font-sans text-xs text-on-surface-variant hover:text-accent-gold transition-colors duration-200" href="#">Hangar Rules</a>
            <a className="font-sans text-xs text-on-surface-variant hover:text-accent-gold transition-colors duration-200" href="#">Support Desk</a>
          </div>
        </div>

        {/* Collective Column */}
        <div>
          <h4 className="font-display text-xs text-on-surface mb-4 font-bold tracking-widest uppercase">COLLECTIVE</h4>
          <div className="flex flex-col gap-2.5">
            <a className="font-sans text-xs text-on-surface-variant hover:text-accent-gold transition-colors duration-200" href="#">Community forum</a>
            <a className="font-sans text-xs text-on-surface-variant hover:text-accent-gold transition-colors duration-200" href="#">Hangar Marketplace</a>
            <a className="font-sans text-xs text-on-surface-variant hover:text-accent-gold transition-colors duration-200" href="#">Photo Gallery</a>
            <a className="font-sans text-xs text-on-surface-variant hover:text-accent-gold transition-colors duration-200" href="#">Careers</a>
          </div>
        </div>

        {/* Newsletter Column */}
        <div>
          <h4 className="font-display text-xs text-on-surface mb-4 font-bold tracking-widest uppercase">NEWSLETTER</h4>
          <p className="font-sans text-xs text-on-surface-variant mb-4 font-light leading-relaxed">
            Get the latest high-fidelity aircraft sightings and radar reports delivered to your inbox.
          </p>
          
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Pilot email"
              className="bg-surface-container/60 border border-accent-gold/25 rounded-full px-4 py-2.5 w-full focus:ring-1 focus:ring-accent-gold focus:border-accent-gold outline-none text-xs text-on-surface font-sans"
            />
            <button 
              type="submit"
              className="gold-gradient text-primary px-4 py-2 rounded-full hover:brightness-110 active:scale-95 transition-all font-sans text-xs uppercase tracking-wider font-extrabold shrink-0 cursor-pointer"
            >
              Join
            </button>
          </form>

          {subscribed && (
            <div className="mt-2 text-[10px] text-accent-gold flex items-center gap-1 font-sans animate-in fade-in duration-200">
              <Check className="h-3 w-3 stroke-[3px]" />
              Clear of weather: Subscribed successfully!
            </div>
          )}
        </div>

      </div>

      <div className="px-4 py-6 border-t border-accent-gold/5 text-center mt-12">
        <p className="font-sans text-[11px] text-on-surface-variant/40 font-light">
          © {new Date().getFullYear()} Aerovantage Aviation Collective. All altitudes reserved.
        </p>
      </div>
    </footer>
  );
}
