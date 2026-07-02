import { useState } from 'react';
import { Plane, Search, Menu, X, User } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onSearchClick: () => void;
  hasProfile: boolean;
}

export default function Header({ currentTab, setCurrentTab, onSearchClick, hasProfile }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'specs', label: 'Specs' },
    { id: 'events', label: 'Events' },
    { id: 'community', label: 'Community' },
    { id: 'radar', label: 'Telemetry' }
  ];

  return (
    <header className="w-full sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-accent-gold/10">
      <nav className="flex justify-between items-center h-20 px-4 md:px-16 max-w-screen-2xl mx-auto">
        {/* Logo and Brand */}
        <div className="flex items-center gap-12">
          <button 
            onClick={() => { setCurrentTab('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-2 group text-left cursor-pointer"
          >
            <Plane className="h-6 w-6 text-accent-gold transform group-hover:translate-x-1 transition-transform" />
            <span className="font-display text-xl font-extrabold tracking-tighter text-on-surface">
              AEROVANTAGE
            </span>
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`font-sans text-xs uppercase tracking-wider font-semibold transition-all duration-200 cursor-pointer ${
                  currentTab === tab.id
                    ? 'text-accent-gold border-b-2 border-accent-gold pb-1'
                    : 'text-on-surface-variant hover:text-accent-gold'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side Options */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onSearchClick}
            className="hidden lg:flex items-center gap-2 text-on-surface-variant hover:text-on-surface px-4 py-2 transition-all cursor-pointer"
          >
            <Search className="h-4 w-4 text-accent-gold" />
            <span className="font-sans text-xs uppercase tracking-wider font-semibold">Search Hangar</span>
          </button>

          <div className="flex gap-3 items-center">
            {hasProfile ? (
              <button
                onClick={() => setCurrentTab('profile')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer ${
                  currentTab === 'profile'
                    ? 'border-accent-gold bg-accent-gold/15 text-accent-gold'
                    : 'border-accent-gold/35 text-on-surface hover:bg-accent-gold/10'
                }`}
              >
                <User className="h-4 w-4 text-accent-gold" />
                <span className="font-sans text-xs uppercase tracking-wider font-semibold">My Hangar</span>
              </button>
            ) : (
              <>
                <button 
                  onClick={() => setCurrentTab('profile')}
                  className="font-sans text-xs uppercase tracking-wider font-semibold text-on-surface-variant hover:text-accent-gold transition-all duration-200 cursor-pointer"
                >
                  Log In
                </button>
                <button 
                  onClick={() => setCurrentTab('profile')}
                  className="gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-bold px-6 py-2.5 rounded-full hover:brightness-110 shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-300 cursor-pointer"
                >
                  Join Hangar
                </button>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex p-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-background/95 backdrop-blur-2xl border-b border-accent-gold/15 py-6 px-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setCurrentTab(tab.id);
                setMobileMenuOpen(false);
              }}
              className={`text-left font-sans text-sm uppercase tracking-wider font-semibold py-2 ${
                currentTab === tab.id ? 'text-accent-gold border-l-2 border-accent-gold pl-2' : 'text-on-surface-variant'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button 
            onClick={() => { onSearchClick(); setMobileMenuOpen(false); }}
            className="flex items-center gap-2 text-left font-sans text-sm uppercase tracking-wider font-semibold py-2 text-on-surface-variant"
          >
            <Search className="h-4 w-4 text-accent-gold" />
            Search Hangar
          </button>
        </div>
      )}
    </header>
  );
}
