import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { Scrollytelling } from "./components/Scrollytelling";
import { EiffelContent } from "./components/EiffelContent";
import { LoadingScreen } from "./components/LoadingScreen";

export default function App() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadingProgress = (progress: number) => {
    setLoadingProgress(progress);
    if (progress >= 100) {
      setTimeout(() => setIsLoaded(true), 800); // Smooth transition after load
    }
  };

  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-white/20 selection:text-white overflow-x-hidden">
      {!isLoaded && <LoadingScreen progress={loadingProgress} />}
      
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navigation />
      </div>

      <Scrollytelling onLoadingProgress={handleLoadingProgress} />
      
      {isLoaded && <EiffelContent />}
    </main>
  );
}

