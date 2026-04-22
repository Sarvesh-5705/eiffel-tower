import React from 'react';
import { History, Landmark, Ticket, MoveDown } from 'lucide-react';

export function EiffelContent() {
  return (
    <div className="relative z-10">
      {/* Scrollable Container (600vh to give each section clear space) */}
      <div className="h-[600vh]">
        
        {/* Section 1: Hero */}
        <section id="home" className="h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
          <div className="animate-fade-rise">
            <h1 className="text-7xl md:text-9xl font-display leading-none tracking-tighter text-white">
              THE IRON <br /> <span className="text-[var(--color-accent)] opacity-80">LADY</span>
            </h1>
            <p className="mt-8 text-lg text-white/90 max-w-xl mx-auto font-body uppercase tracking-[0.2em] font-medium">
              A silhouette of dreams rising through the Paris sky.
            </p>
          </div>
          <div className="mt-20 flex flex-col items-center animate-bounce text-[var(--color-accent)]">
            <span className="text-[10px] tracking-[0.3em] uppercase mb-4 font-bold">Scroll to Begin</span>
            <MoveDown size={16} />
          </div>
        </section>

        {/* Section 2: History */}
        <section id="history" className="min-h-screen py-40 flex items-center justify-center px-6">
          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="liquid-glass p-8 md:p-12 rounded-3xl border-l-4 border-[var(--color-accent)]">
              <History className="text-[var(--color-accent)] mb-6" size={32} />
              <h2 className="text-4xl font-display mb-6 text-white">The Birth of an Icon</h2>
              <div className="space-y-4 text-white/90 leading-relaxed">
                <p>
                  Completed in 1889 for the Exposition Universelle, the Eiffel Tower was initially 
                  met with skepticism by Paris's leading artists and intellectuals. Gustave Eiffel 
                  defied the critics to create what would become the global symbol of France.
                </p>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm">
                    <strong className="text-[var(--color-accent)]">1887:</strong> Construction begins on Jan 28.<br/>
                    <strong className="text-[var(--color-accent)]">1889:</strong> Inauguration on March 31.<br/>
                    <strong className="text-[var(--color-accent)]">1909:</strong> Saved from demolition by its radio antenna.
                  </p>
                </div>
              </div>
            </div>
            <div className="liquid-glass p-8 rounded-2xl flex flex-col gap-4 bg-black/40">
              <span className="text-xs tracking-widest text-[var(--color-accent)] uppercase font-bold">Construction Fact</span>
              <p className="text-white font-display text-xl leading-snug">"The assembly was a marvel of precision; every piece was designed and calculated to within a tenth of a millimeter."</p>
            </div>
          </div>
        </section>

        {/* Section 3: Architecture */}
        <section id="architecture" className="min-h-screen py-40 flex items-center justify-center px-6">
          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="liquid-glass p-8 rounded-2xl order-2 md:order-1 border-t-4 border-[var(--color-accent)]">
               <h3 className="text-[var(--color-accent)] text-xs tracking-widest uppercase mb-6 font-bold">Structural Specs</h3>
               <div className="grid grid-cols-2 gap-8">
                 <div>
                   <p className="text-3xl font-display text-white">10,100</p>
                   <p className="text-[10px] text-white/60 uppercase tracking-widest mt-1 font-bold">Total Tons</p>
                 </div>
                 <div>
                   <p className="text-3xl font-display text-white">18,038</p>
                   <p className="text-[10px] text-white/60 uppercase tracking-widest mt-1 font-bold">Iron Parts</p>
                 </div>
                 <div>
                   <p className="text-3xl font-display text-white">2.5M</p>
                   <p className="text-[10px] text-white/60 uppercase tracking-widest mt-1 font-bold">Rivets</p>
                 </div>
                 <div>
                   <p className="text-3xl font-display text-white">15cm</p>
                   <p className="text-[10px] text-white/60 uppercase tracking-widest mt-1 font-bold">Heat Expansion</p>
                 </div>
               </div>
            </div>
            <div className="liquid-glass p-8 md:p-12 rounded-3xl order-1 md:order-2 border-r-4 border-[var(--color-accent)]">
              <Landmark className="text-[var(--color-accent)] mb-6" size={32} />
              <h2 className="text-4xl font-display mb-6 text-white">Precision in Iron</h2>
              <p className="text-white/90 leading-relaxed mb-6">
                Standing at 330 meters, the tower was the tallest man-made structure in the 
                world for 41 years. Its unique puddled iron design allows it to sway only 6-7cm in strong winds.
              </p>
              <ul className="space-y-3 text-sm tracking-wide uppercase text-white font-medium">
                <li><span className="text-[var(--color-accent)] mr-2">•</span> 7,300 Tons of Puddled Iron</li>
                <li><span className="text-[var(--color-accent)] mr-2">•</span> 60 Tons of Paint</li>
                <li><span className="text-[var(--color-accent)] mr-2">•</span> 20,000 Flashing Bulbs</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4: Experience */}
        <section id="experience" className="min-h-screen py-40 flex items-center justify-center px-6">
          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="max-w-2xl text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-accent)] mb-8">
                <Ticket className="text-black" size={20} />
              </div>
              <h2 className="text-5xl font-display mb-8 text-white">Ascend to the Clouds</h2>
              <p className="text-white/90 text-lg mb-8 leading-relaxed">
                Experience the breathtaking 360-degree views of Paris. From the historic first 
                level to the summit where Gustave Eiffel kept his private office.
              </p>
              <button className="bg-[var(--color-accent)] text-black px-10 py-4 rounded-full text-xs tracking-[0.2em] uppercase font-bold hover:scale-105 transition-transform shadow-lg shadow-[var(--color-accent)]/20">
                Book Your Visit
              </button>
            </div>
            <div className="space-y-6">
              <div className="liquid-glass p-8 rounded-2xl border-b-4 border-[var(--color-accent)]">
                <h4 className="text-[var(--color-accent)] font-bold text-sm mb-3 uppercase tracking-widest">Local Tip: Champ de Mars</h4>
                <p className="text-white/90 text-sm leading-relaxed">The best spot for a picnic with a full view of the tower. Visit at night to see the sparkle every hour on the hour.</p>
              </div>
              <div className="liquid-glass p-8 rounded-2xl border-b-4 border-[var(--color-accent)]">
                <h4 className="text-[var(--color-accent)] font-bold text-sm mb-3 uppercase tracking-widest">Le Jules Verne</h4>
                <p className="text-white/90 text-sm leading-relaxed">A Michelin-starred restaurant on the 2nd floor, offering a private elevator and unparalleled dining experience above Paris.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Footer */}
        <section className="h-[40vh] flex flex-col items-center justify-center text-center px-6">
          <h3 className="text-[var(--color-accent)] text-xs tracking-[0.4em] uppercase mb-4 font-bold">Parisian Heritage</h3>
          <div className="w-12 h-[2px] bg-[var(--color-accent)]" />
          <p className="mt-8 text-white/60 text-[10px] tracking-widest uppercase font-bold">© 2026 EIFFEL TOWER EXPERIENCE — PARIS</p>
        </section>
      </div>
    </div>
  );
}
