export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="relative z-10 px-8 py-12 w-full flex flex-col sm:flex-row justify-between items-center sm:items-end text-[10px] uppercase tracking-[0.2em] text-[#66666E]">
      <div className="mb-4 sm:mb-0">
        © {currentYear} VELORAH STUDIO — INTEGRITY IN DESIGN
      </div>
      <div className="flex gap-8">
        <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
        <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
        <a href="#" className="hover:text-foreground transition-colors">Vimeo</a>
      </div>
    </footer>
  );
}
