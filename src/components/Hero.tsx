import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Cinematic Gradient Background Layer */}
      <div className="cinematic-bg opacity-40" />

      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
          src="https://cdn.pixabay.com/video/2019/04/13/22759-330559792_large.mp4"
        />
        <div className="absolute inset-0 bg-background/20" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-32 pb-40 py-[90px] max-w-7xl mx-auto">
        <h1 
          className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] font-normal text-foreground animate-fade-rise"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where <em className="not-italic text-muted-foreground">dreams</em> rise <br className="hidden md:block" />
          <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
          We're designing tools for deep thinkers, bold creators, and quiet rebels. 
          Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>

        <Button 
          className="liquid-glass rounded-full px-14 py-5 text-base text-foreground mt-12 hover:scale-[1.03] transition-transform animate-fade-rise-delay-2 cursor-pointer bg-transparent border-none"
        >
          Begin Journey
        </Button>
      </div>
    </section>
  );
}
