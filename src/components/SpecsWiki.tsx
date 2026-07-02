import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Search, Scale, Navigation, ArrowRightLeft, X, Sparkles, Wind, Eye } from 'lucide-react';
import { SpecAircraft, INITIAL_AIRCRAFT_SPECS } from '../data';

export default function SpecsWiki() {
  const [specsList] = useState<SpecAircraft[]>(INITIAL_AIRCRAFT_SPECS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Compare state
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [viewingDetailAircraft, setViewingDetailAircraft] = useState<SpecAircraft | null>(null);

  // Filters
  const filteredAircraft = specsList.filter(aircraft => {
    const matchesCategory = selectedCategory === 'All' || aircraft.category === selectedCategory;
    const matchesSearch = aircraft.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          aircraft.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggleCompare = (id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }
      if (prev.length >= 2) {
        // replace the oldest one or do nothing
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const getCompareAircraft = () => {
    return compareIds.map(id => specsList.find(a => a.id === id)).filter(Boolean) as SpecAircraft[];
  };

  const categories = ['All', 'Commercial', 'Military', 'Private'];
  const comparedAircraft = getCompareAircraft();

  return (
    <section className="py-20 bg-background">
      <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
        
        {/* Header Block */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2 text-accent-gold">
            <span className="h-[1px] w-8 bg-accent-gold"></span>
            <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold">Technical Specifications</span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-on-surface tracking-wider">
            Aircraft Specs Dictionary
          </h2>
          <p className="font-sans text-sm text-on-surface-variant max-w-2xl mt-2">
            Explore and compare granular aeronautical telemetry data, dimensions, flight boundaries, and historical accomplishments of legendary birds.
          </p>
        </div>

        {/* Comparison Header Dashboard */}
        {compareIds.length > 0 && (
          <div className="mb-10 p-5 bg-primary/20 border border-accent-gold/25 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <ArrowRightLeft className="h-4.5 w-4.5 text-accent-gold animate-pulse" />
                <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-accent-gold">Aircraft Telemetry Comparison</h3>
                <span className="bg-accent-gold/20 text-accent-gold text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                  {compareIds.length}/2 Selected
                </span>
              </div>
              <button
                onClick={() => setCompareIds([])}
                className="font-sans text-[10px] uppercase tracking-wider text-on-surface-variant/75 hover:text-accent-gold transition-colors cursor-pointer"
              >
                Clear Comparison
              </button>
            </div>

            {compareIds.length === 1 ? (
              <div className="flex items-center justify-between p-4 bg-background/50 border border-accent-gold/10 rounded-xl">
                <p className="font-sans text-xs text-on-surface-variant">
                  Comparing <strong className="text-on-surface">{comparedAircraft[0]?.name}</strong>. Select one more aircraft from the database below to trigger a live telemetry compare.
                </p>
              </div>
            ) : (
              // Active Comparison Side-By-Side Panel
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Stats category names */}
                <div className="hidden md:flex flex-col justify-end pb-4 space-y-4 font-sans text-xs uppercase tracking-wider font-bold text-accent-gold/60 pl-4">
                  <div className="py-2.5 border-b border-accent-gold/10">Engine Config</div>
                  <div className="py-2.5 border-b border-accent-gold/10">Wingspan</div>
                  <div className="py-2.5 border-b border-accent-gold/10">Cruising Speed</div>
                  <div className="py-2.5 border-b border-accent-gold/10">Max Altitude</div>
                  <div className="py-2.5 border-b border-accent-gold/10">Operational Range</div>
                  <div className="py-2.5">Capacity Limit</div>
                </div>

                {/* Aircraft 1 */}
                <div className="bg-surface p-4 rounded-xl border border-accent-gold/10 flex flex-col justify-between">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={comparedAircraft[0]?.imageUrl} className="h-10 w-16 object-cover rounded border border-accent-gold/10" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-display text-sm font-bold text-on-surface">{comparedAircraft[0]?.name}</h4>
                      <p className="font-sans text-[10px] text-accent-gold uppercase tracking-wider">{comparedAircraft[0]?.category}</p>
                    </div>
                  </div>

                  <div className="space-y-4 font-sans text-xs">
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Engine:</span>
                      <span className="text-on-surface block truncate font-medium">{comparedAircraft[0]?.engine}</span>
                    </div>
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Wingspan:</span>
                      <span className="text-on-surface block font-mono font-medium">{comparedAircraft[0]?.wingspan}</span>
                    </div>
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Speed:</span>
                      <span className="text-accent-gold block font-mono font-bold">{comparedAircraft[0]?.speed}</span>
                    </div>
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Altitude:</span>
                      <span className="text-on-surface block font-mono font-medium">{comparedAircraft[0]?.maxAltitude}</span>
                    </div>
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Range:</span>
                      <span className="text-on-surface block font-mono font-medium">{comparedAircraft[0]?.range}</span>
                    </div>
                    <div className="py-1 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Capacity:</span>
                      <span className="text-on-surface block font-medium">{comparedAircraft[0]?.passengerCapacity}</span>
                    </div>
                  </div>
                </div>

                {/* Aircraft 2 */}
                <div className="bg-surface p-4 rounded-xl border border-accent-gold/15 flex flex-col justify-between">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={comparedAircraft[1]?.imageUrl} className="h-10 w-16 object-cover rounded border border-accent-gold/10" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-display text-sm font-bold text-on-surface">{comparedAircraft[1]?.name}</h4>
                      <p className="font-sans text-[10px] text-accent-gold uppercase tracking-wider">{comparedAircraft[1]?.category}</p>
                    </div>
                  </div>

                  <div className="space-y-4 font-sans text-xs">
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Engine:</span>
                      <span className="text-on-surface block truncate font-medium">{comparedAircraft[1]?.engine}</span>
                    </div>
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Wingspan:</span>
                      <span className="text-on-surface block font-mono font-medium">{comparedAircraft[1]?.wingspan}</span>
                    </div>
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Speed:</span>
                      <span className="text-accent-gold block font-mono font-bold">{comparedAircraft[1]?.speed}</span>
                    </div>
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Altitude:</span>
                      <span className="text-on-surface block font-mono font-medium">{comparedAircraft[1]?.maxAltitude}</span>
                    </div>
                    <div className="py-1 border-b border-accent-gold/10 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Range:</span>
                      <span className="text-on-surface block font-mono font-medium">{comparedAircraft[1]?.range}</span>
                    </div>
                    <div className="py-1 flex justify-between md:block">
                      <span className="md:hidden text-accent-gold/60 font-semibold mr-2">Capacity:</span>
                      <span className="text-on-surface block font-medium">{comparedAircraft[1]?.passengerCapacity}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Wiki Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-8 bg-surface-container/60 p-4 border border-accent-gold/15 rounded-xl">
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

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-accent-gold" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search aircraft models..."
              className="w-full bg-background border border-accent-gold/20 rounded-full py-2.5 pl-11 pr-4 text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/40 transition-all"
            />
          </div>
        </div>

        {/* Aircraft Cards Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAircraft.map((aircraft) => (
            <div
              key={aircraft.id}
              className="bg-surface-container/40 border border-accent-gold/10 hover:border-accent-gold/30 rounded-xl overflow-hidden flex flex-col justify-between group transition-all"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={aircraft.imageUrl}
                  alt={aircraft.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-primary/90 px-3 py-1 border border-accent-gold/20 text-accent-gold font-sans text-[10px] uppercase tracking-wider font-bold rounded">
                  {aircraft.category}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-on-surface group-hover:text-accent-gold transition-colors mb-2">
                    {aircraft.name}
                  </h3>
                  <p className="font-sans text-xs text-on-surface-variant/85 font-light line-clamp-3 leading-relaxed mb-4">
                    {aircraft.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-accent-gold/10">
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-sans text-on-surface-variant mb-4">
                    <div>
                      <span className="text-accent-gold/75 text-[10px] uppercase font-bold tracking-wider block">Max Speed</span>
                      <span className="font-mono text-on-surface font-semibold">{aircraft.speed.split(' ')[0]} {aircraft.speed.split(' ')[1] || ''}</span>
                    </div>
                    <div>
                      <span className="text-accent-gold/75 text-[10px] uppercase font-bold tracking-wider block">Ceiling Limit</span>
                      <span className="font-mono text-on-surface font-semibold">{aircraft.maxAltitude}</span>
                    </div>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      onClick={() => setViewingDetailAircraft(aircraft)}
                      className="flex-1 py-2 bg-primary hover:bg-accent-gold hover:text-primary border border-accent-gold/20 text-accent-gold text-xs uppercase tracking-wider font-bold rounded-full transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Spec
                    </button>
                    <button
                      onClick={() => handleToggleCompare(aircraft.id)}
                      className={`px-4 py-2 text-xs uppercase tracking-wider font-bold rounded-full transition-all cursor-pointer border ${
                        compareIds.includes(aircraft.id)
                          ? 'bg-accent-gold text-primary border-transparent shadow-[0_0_10px_rgba(212,175,55,0.3)]'
                          : 'border-accent-gold/25 text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Compare
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Aircraft Wiki Modal */}
        <AnimatePresence>
          {viewingDetailAircraft && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setViewingDetailAircraft(null)}
                className="absolute inset-0 bg-background/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="relative bg-surface-container border border-accent-gold/25 rounded-2xl w-full max-w-3xl overflow-hidden z-10 shadow-2xl"
              >
                <button
                  onClick={() => setViewingDetailAircraft(null)}
                  className="absolute top-4 right-4 p-2 bg-primary/95 border border-accent-gold/20 rounded-full text-accent-gold hover:bg-accent-gold hover:text-primary transition-all cursor-pointer z-20"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="h-56 relative">
                  <img
                    src={viewingDetailAircraft.imageUrl}
                    alt={viewingDetailAircraft.name}
                    className="w-full h-full object-cover select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="bg-accent-gold text-primary text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded">
                      {viewingDetailAircraft.category} Profile
                    </span>
                    <h2 className="font-display text-2xl font-black text-on-surface mt-2">{viewingDetailAircraft.name}</h2>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                  
                  {/* Granular Specs block */}
                  <div>
                    <h4 className="font-display text-xs uppercase tracking-wider font-extrabold text-accent-gold mb-3 flex items-center gap-1">
                      <Wind className="h-4 w-4" />
                      Granular Aeronautical Specs
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-primary/40 border border-accent-gold/10 rounded-xl p-4">
                      <div className="space-y-2 font-sans text-xs">
                        <div className="flex justify-between border-b border-accent-gold/5 pb-2">
                          <span className="text-on-surface-variant/70">Engine Type:</span>
                          <span className="text-on-surface font-semibold text-right max-w-[150px] truncate" title={viewingDetailAircraft.engine}>{viewingDetailAircraft.engine}</span>
                        </div>
                        <div className="flex justify-between border-b border-accent-gold/5 pb-2">
                          <span className="text-on-surface-variant/70">Wingspan:</span>
                          <span className="text-on-surface font-semibold">{viewingDetailAircraft.wingspan}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-on-surface-variant/70">Cruising Speed:</span>
                          <span className="text-accent-gold font-bold font-mono">{viewingDetailAircraft.speed}</span>
                        </div>
                      </div>

                      <div className="space-y-2 font-sans text-xs">
                        <div className="flex justify-between border-b border-accent-gold/5 pb-2">
                          <span className="text-on-surface-variant/70">Operational Range:</span>
                          <span className="text-on-surface font-semibold font-mono">{viewingDetailAircraft.range}</span>
                        </div>
                        <div className="flex justify-between border-b border-accent-gold/5 pb-2">
                          <span className="text-on-surface-variant/70">Service Ceiling:</span>
                          <span className="text-on-surface font-semibold font-mono">{viewingDetailAircraft.maxAltitude}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-on-surface-variant/70">Cabin Capacity:</span>
                          <span className="text-on-surface font-semibold">{viewingDetailAircraft.passengerCapacity}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div>
                    <h4 className="font-display text-xs uppercase tracking-wider font-extrabold text-accent-gold mb-2">Aeronautical Concept</h4>
                    <p className="font-sans text-xs text-on-surface-variant/95 leading-relaxed font-light">
                      {viewingDetailAircraft.description}
                    </p>
                  </div>

                  {/* History */}
                  <div className="pt-4 border-t border-accent-gold/10">
                    <h4 className="font-display text-xs uppercase tracking-wider font-extrabold text-accent-gold mb-2 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      Historical Chronicle
                    </h4>
                    <p className="font-sans text-xs text-on-surface-variant/90 leading-relaxed font-light italic bg-primary/10 border-l-2 border-accent-gold p-3 rounded-r-lg">
                      {viewingDetailAircraft.history}
                    </p>
                  </div>
                </div>

                <div className="bg-primary/35 p-4 border-t border-accent-gold/10 flex justify-between items-center px-6">
                  <div className="flex items-center gap-1.5 text-[10px] text-on-surface-variant">
                    <ShieldCheck className="h-4 w-4 text-accent-gold" />
                    <span>Aeronautical telemetry confirmed by Aerovantage Collective.</span>
                  </div>
                  <button
                    onClick={() => {
                      handleToggleCompare(viewingDetailAircraft.id);
                      setViewingDetailAircraft(null);
                    }}
                    className={`px-5 py-1.5 text-xs uppercase tracking-wider font-bold rounded-full transition-all border ${
                      compareIds.includes(viewingDetailAircraft.id)
                        ? 'bg-accent-gold text-primary border-transparent'
                        : 'border-accent-gold/25 text-accent-gold hover:bg-accent-gold hover:text-primary'
                    }`}
                  >
                    {compareIds.includes(viewingDetailAircraft.id) ? 'Selected' : 'Select for Compare'}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
