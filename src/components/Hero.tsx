import { motion } from 'motion/react';

interface HeroProps {
  onJoinHangar: () => void;
  onExploreSpecs: () => void;
}

export default function Hero({ onJoinHangar, onExploreSpecs }: HeroProps) {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Modern luxury private jet flying above white clouds at sunset, cinematic lighting, high resolution photography, clean and professional aviation aesthetic."
          className="w-full h-full object-cover select-none pointer-events-none"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoqodyNcmBh1zQIygBw_gbNZjInRNrFnmVAOzcyZ7AKuEcmxYhpuhaoZaWEdtjjevYhUtzp_Hm1V_SUpJDTLpVqOJeBTUE9506_zvS6romiAQsAPbFZhNnlvgTa7f2F3fRDjaQeYbn6kHdSRCxMJyfWQVFxBotlwEPKZTErc25cGyJhDbgww07hVopHmQw8g2haLPfPTrQ6lCAF9h5mUSHZc2aLvMOZlzGeASslBqXygrAsOxCG2c8SQ"
          referrerPolicy="no-referrer"
        />
        {/* Soft atmospheric gradient */}
        <div className="absolute inset-0 hero-gradient"></div>
        {/* Bottom vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 md:px-16 max-w-screen-2xl mx-auto w-full">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-6 text-accent-gold"
          >
            <span className="h-[1px] w-16 bg-accent-gold"></span>
            <span className="font-sans text-xs md:text-sm uppercase tracking-[0.4em] font-semibold">
              The Premier Aviation Collective
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-4xl md:text-6xl font-extrabold text-on-surface mb-6 leading-tight"
          >
            Elevate Your <br />
            <span className="text-accent-gold text-glow">Aviation Passion</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-sm md:text-lg text-on-surface-variant mb-10 max-w-xl font-light leading-relaxed"
          >
            Connect with elite pilots, high-fidelity photographers, and enthusiasts. Gain exclusive access to technical specs, live flight telemetry, and the world's most detailed aircraft gallery.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={onJoinHangar}
              className="gold-gradient text-primary font-sans text-xs uppercase tracking-wider font-bold px-8 py-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Join the Hangar
            </button>
            <button
              onClick={onExploreSpecs}
              className="glass-panel text-on-surface font-sans text-xs uppercase tracking-wider font-semibold px-8 py-4 rounded-full border border-accent-gold/30 hover:bg-accent-gold/15 active:scale-95 transition-all cursor-pointer"
            >
              Explore Specs
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
