import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, ShieldAlert, Sliders, Play, RotateCcw, Plane, Radio, Fuel, AlertTriangle, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { FlightTelemetry, INITIAL_FLIGHTS } from '../data';

export default function TelemetryRadar() {
  const [flights, setFlights] = useState<FlightTelemetry[]>(INITIAL_FLIGHTS);
  const [selectedFlightId, setSelectedFlightId] = useState<string>('f1');
  const [radarSweepActive, setRadarSweepActive] = useState(true);

  // Auto-simulate flight coordinate drift and tiny altitude shifts to make it look alive!
  useEffect(() => {
    const interval = setInterval(() => {
      setFlights(prev => prev.map(flight => {
        // slightly drift the coordinates
        let dLat = (Math.random() - 0.5) * 0.4;
        let dLng = (Math.random() - 0.5) * 0.4;
        
        // ensure coordinates stay within radar boundaries (10 to 90)
        let nextLat = Math.min(Math.max(flight.lat + dLat, 15), 85);
        let nextLng = Math.min(Math.max(flight.lng + dLng, 15), 85);

        // tiny speed/altitude fluctuations
        let dAlt = flight.status === 'Ascending' ? 200 : flight.status === 'Descending' ? -200 : (Math.random() - 0.5) * 50;
        let dSpeed = (Math.random() - 0.5) * 2;

        return {
          ...flight,
          lat: nextLat,
          lng: nextLng,
          altitude: Math.round(Math.max(flight.altitude + dAlt, 1000)),
          speed: Math.round(Math.max(flight.speed + dSpeed, 80))
        };
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const selectedFlight = flights.find(f => f.id === selectedFlightId) || flights[0];

  // Manual Intervention handlers
  const handleModifyAltitude = (direction: 'climb' | 'descend') => {
    setFlights(prev => prev.map(f => {
      if (f.id === selectedFlightId) {
        return {
          ...f,
          status: direction === 'climb' ? 'Ascending' : 'Descending',
          altitude: direction === 'climb' ? f.altitude + 2500 : Math.max(f.altitude - 2500, 1500)
        };
      }
      return f;
    }));
  };

  const handleToggleEmergency = () => {
    setFlights(prev => prev.map(f => {
      if (f.id === selectedFlightId) {
        const isEmergency = f.status === 'Emergency';
        return {
          ...f,
          status: isEmergency ? 'En Route' : 'Emergency',
          squawk: isEmergency ? '1200' : '7700',
          fuelPercentage: isEmergency ? f.fuelPercentage : Math.max(f.fuelPercentage - 15, 10)
        };
      }
      return f;
    }));
  };

  const handleResetAutopilot = () => {
    setFlights(prev => prev.map(f => {
      if (f.id === selectedFlightId) {
        const initial = INITIAL_FLIGHTS.find(i => i.id === selectedFlightId)!;
        return {
          ...f,
          status: 'En Route',
          squawk: initial.squawk,
          altitude: initial.altitude,
          speed: initial.speed,
          heading: initial.heading
        };
      }
      return f;
    }));
  };

  return (
    <section className="py-20 bg-background border-t border-accent-gold/10">
      <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
        
        {/* Header Block */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2 text-accent-gold">
            <span className="h-[1px] w-8 bg-accent-gold"></span>
            <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold">Live Flight Operations</span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-on-surface tracking-wider flex items-center gap-2">
            <Compass className="h-7 w-7 text-accent-gold" />
            Telemetry Radar Dashboard
          </h2>
          <p className="font-sans text-sm text-on-surface-variant max-w-2xl mt-2">
            Track and manipulate simulated flight trajectories in real-time. Select radar sweeps, interact with transponders, and configure cruising altitudes.
          </p>
        </div>

        {/* Outer Dashboard Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Circular Radar Grid */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center bg-surface-container/30 border border-accent-gold/15 rounded-2xl p-6 relative overflow-hidden min-h-[400px] md:min-h-[500px]">
            {/* Grid Coordinates watermark */}
            <span className="absolute top-4 left-4 font-mono text-[9px] text-accent-gold/40">LAT RANGE: 10N - 90N</span>
            <span className="absolute top-4 right-4 font-mono text-[9px] text-accent-gold/40">LNG RANGE: 10W - 90W</span>
            <span className="absolute bottom-4 left-4 font-mono text-[9px] text-accent-gold/40">SECTOR: DELTA AIRSPACE</span>
            
            <div className="absolute top-4 right-20 flex gap-2">
              <button
                onClick={() => setRadarSweepActive(!radarSweepActive)}
                className={`flex items-center gap-1.5 px-3 py-1 border rounded-full font-mono text-[10px] uppercase transition-all cursor-pointer ${
                  radarSweepActive 
                    ? 'border-accent-gold bg-accent-gold/10 text-accent-gold' 
                    : 'border-accent-gold/20 text-on-surface-variant/50'
                }`}
              >
                <div className={`h-1.5 w-1.5 rounded-full bg-accent-gold ${radarSweepActive ? 'animate-ping' : ''}`} />
                Sweep {radarSweepActive ? 'ACTIVE' : 'STBY'}
              </button>
            </div>

            {/* Radar Circular Scope */}
            <div className="relative h-72 w-72 sm:h-[400px] sm:w-[400px] rounded-full border border-accent-gold/20 bg-[#001024] flex items-center justify-center overflow-hidden">
              {/* Inner Concentric Rings */}
              <div className="absolute h-5/6 w-5/6 rounded-full border border-accent-gold/10 border-dashed" />
              <div className="absolute h-3/6 w-3/6 rounded-full border border-accent-gold/10" />
              <div className="absolute h-1/6 w-1/6 rounded-full border border-accent-gold/15 border-dashed" />
              
              {/* Horizontal / Vertical Lines */}
              <div className="absolute w-full h-[1px] bg-accent-gold/10" />
              <div className="absolute h-full w-[1px] bg-accent-gold/10" />
              
              {/* Compass degrees indicator */}
              <span className="absolute top-2 font-mono text-[9px] text-accent-gold/60 font-bold">N 360°</span>
              <span className="absolute bottom-2 font-mono text-[9px] text-accent-gold/60 font-bold">S 180°</span>
              <span className="absolute left-2 font-mono text-[9px] text-accent-gold/60 font-bold">W 270°</span>
              <span className="absolute right-2 font-mono text-[9px] text-accent-gold/60 font-bold">E 090°</span>

              {/* Radar revolving sweep line */}
              {radarSweepActive && (
                <div className="absolute inset-0 origin-center radar-sweep pointer-events-none" style={{
                  background: 'conic-gradient(from 0deg, rgba(212, 175, 55, 0.15) 0deg, rgba(212, 175, 55, 0.03) 90deg, transparent 180deg)'
                }} />
              )}

              {/* Flight Target Pings */}
              {flights.map((flight) => {
                const isSelected = flight.id === selectedFlightId;
                const isEmergency = flight.status === 'Emergency';
                return (
                  <button
                    key={flight.id}
                    onClick={() => setSelectedFlightId(flight.id)}
                    className="absolute cursor-pointer group/ping z-20"
                    style={{
                      left: `${flight.lng}%`,
                      top: `${flight.lat}%`
                    }}
                  >
                    {/* Pulsing ring */}
                    <div className={`absolute -inset-2.5 rounded-full opacity-60 pointer-events-none ${
                      isEmergency
                        ? 'bg-red-500/30 radar-ping'
                        : isSelected
                          ? 'bg-accent-gold/30 radar-ping'
                          : 'bg-accent-silver/10 group-hover/ping:bg-accent-gold/20'
                    }`} />

                    {/* Dot */}
                    <div className={`h-3.5 w-3.5 rounded-full border flex items-center justify-center transition-all ${
                      isEmergency
                        ? 'bg-red-500 border-white text-white animate-pulse shadow-[0_0_10px_#ef4444]'
                        : isSelected
                          ? 'bg-accent-gold border-primary text-primary shadow-[0_0_10px_#D4AF37]'
                          : 'bg-surface-bright border-accent-silver/50 text-accent-silver hover:border-accent-gold'
                    }`}>
                      <Plane className="h-2 w-2 transform rotate-45" />
                    </div>

                    {/* Target Flight Number HUD watermark */}
                    <span className={`absolute left-5 -top-2.5 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded transition-all select-none ${
                      isEmergency
                        ? 'text-red-400 bg-red-950/70 border border-red-500/30'
                        : isSelected
                          ? 'text-accent-gold bg-primary/90 border border-accent-gold/30'
                          : 'text-on-surface-variant/40 group-hover/ping:text-on-surface bg-[#001024]/60'
                    }`}>
                      {flight.flightNumber}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Dashboard Control Panel & Telemetry HUD */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* HUD Stat Readouts */}
            <div className={`p-6 rounded-2xl border transition-all ${
              selectedFlight.status === 'Emergency'
                ? 'bg-red-950/30 border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.15)]'
                : 'bg-surface-container/55 border-accent-gold/20'
            }`}>
              {/* Emergency Flash */}
              {selectedFlight.status === 'Emergency' && (
                <div className="flex items-center gap-2 mb-4 bg-red-500/20 border border-red-500/40 p-2.5 rounded-lg text-red-400 animate-pulse">
                  <AlertTriangle className="h-4.5 w-4.5 text-red-500 animate-bounce" />
                  <span className="font-sans text-[11px] uppercase tracking-wider font-black">Squawk 7700 Declared: Flight Emergency</span>
                </div>
              )}

              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-on-surface">{selectedFlight.flightNumber}</h3>
                  <p className="font-sans text-xs text-accent-gold uppercase tracking-wider font-semibold">{selectedFlight.airline}</p>
                </div>
                <div className={`px-3.5 py-1 rounded-full border font-mono text-[10px] uppercase font-bold ${
                  selectedFlight.status === 'Emergency'
                    ? 'bg-red-500/20 border-red-500 text-red-400'
                    : selectedFlight.status === 'Ascending'
                      ? 'bg-blue-600/20 border-blue-400 text-blue-400'
                      : selectedFlight.status === 'Descending'
                        ? 'bg-purple-600/20 border-purple-400 text-purple-400'
                        : 'bg-emerald-600/20 border-emerald-400 text-emerald-400'
                }`}>
                  {selectedFlight.status}
                </div>
              </div>

              {/* Grid telemetry rows */}
              <div className="grid grid-cols-2 gap-4 border-y border-accent-gold/10 py-5 font-mono text-xs">
                <div className="space-y-3">
                  <div>
                    <span className="text-on-surface-variant/50 text-[10px] block uppercase">Aircraft Type</span>
                    <span className="text-on-surface font-semibold text-sm">{selectedFlight.aircraftType}</span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant/50 text-[10px] block uppercase">Cruising Speed</span>
                    <span className="text-accent-gold font-bold text-sm">{selectedFlight.speed} kts</span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant/50 text-[10px] block uppercase">Route Departure</span>
                    <span className="text-on-surface text-sm">{selectedFlight.departure}</span>
                  </div>
                </div>

                <div className="space-y-3 border-l border-accent-gold/10 pl-4">
                  <div>
                    <span className="text-on-surface-variant/50 text-[10px] block uppercase">Squawk Code</span>
                    <span className="text-on-surface font-semibold text-sm tracking-widest">{selectedFlight.squawk}</span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant/50 text-[10px] block uppercase">Active Altitude</span>
                    <span className="text-on-surface font-semibold text-sm flex items-center gap-1">
                      {selectedFlight.altitude.toLocaleString()} ft
                      {selectedFlight.status === 'Ascending' && <ArrowUpRight className="h-4 w-4 text-blue-400" />}
                      {selectedFlight.status === 'Descending' && <ArrowDownRight className="h-4 w-4 text-purple-400" />}
                    </span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant/50 text-[10px] block uppercase">Route Destination</span>
                    <span className="text-on-surface text-sm">{selectedFlight.destination}</span>
                  </div>
                </div>
              </div>

              {/* Fuel Level */}
              <div className="mt-5 font-mono">
                <div className="flex justify-between text-[10px] text-on-surface-variant mb-1.5">
                  <span className="flex items-center gap-1 uppercase"><Fuel className="h-3.5 w-3.5 text-accent-gold" /> Remaining Fuel</span>
                  <span className={selectedFlight.fuelPercentage < 25 ? 'text-red-400 font-bold' : ''}>{selectedFlight.fuelPercentage}%</span>
                </div>
                <div className="w-full bg-primary/40 h-2 rounded-full overflow-hidden border border-accent-gold/10">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      selectedFlight.fuelPercentage < 25 ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-accent-gold'
                    }`}
                    style={{ width: `${selectedFlight.fuelPercentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[8px] text-on-surface-variant/50 mt-1 uppercase">
                  <span>Captain In Command: {selectedFlight.captain}</span>
                  <span>EST BINGO FUEL: 45 MINS</span>
                </div>
              </div>
            </div>

            {/* Manual Autopilot Overrides */}
            <div className="bg-surface-container/30 border border-accent-gold/15 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4 text-accent-gold">
                <Sliders className="h-4.5 w-4.5" />
                <h4 className="font-sans text-xs uppercase tracking-wider font-bold">Hangar Autopilot Interventions</h4>
              </div>
              <p className="font-sans text-[11px] text-on-surface-variant mb-4 font-light">
                Override flight system parameters. Simulate flight control surface deviations and observe the radar telemetry response.
              </p>

              <div className="grid grid-cols-2 gap-3.5 font-sans">
                <button
                  onClick={() => handleModifyAltitude('climb')}
                  className="flex items-center justify-center gap-1.5 py-3 border border-blue-500/25 text-blue-400 bg-blue-500/5 hover:bg-blue-500/15 rounded-xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer"
                >
                  <ArrowUpRight className="h-4 w-4" />
                  Initiate Climb
                </button>

                <button
                  onClick={() => handleModifyAltitude('descend')}
                  className="flex items-center justify-center gap-1.5 py-3 border border-purple-500/25 text-purple-400 bg-purple-500/5 hover:bg-purple-500/15 rounded-xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer"
                >
                  <ArrowDownRight className="h-4 w-4" />
                  Initiate Descent
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-3.5">
                <button
                  onClick={handleToggleEmergency}
                  className={`flex items-center justify-center gap-2 py-3 border rounded-xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                    selectedFlight.status === 'Emergency'
                      ? 'bg-red-500 text-white border-transparent shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                      : 'border-red-500/25 text-red-500 bg-red-500/5 hover:bg-red-500/15'
                  }`}
                >
                  <ShieldAlert className="h-4.5 w-4.5" />
                  {selectedFlight.status === 'Emergency' ? 'Cancel Emergency' : 'Squawk Emergency'}
                </button>

                <button
                  onClick={handleResetAutopilot}
                  className="flex items-center justify-center gap-2 py-3 border border-accent-gold/25 text-accent-gold bg-accent-gold/5 hover:bg-accent-gold/15 rounded-xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset Autopilot
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
