import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import friendsLookup from "./friends";

const POLAROID_ROTATIONS = [
  "-rotate-2",
  "rotate-1",
  "-rotate-1",
  "rotate-2",
];

export default function App() {
  const [nameInput, setNameInput] = useState("");
  const [currentFriend, setCurrentFriend] = useState(null);
  const [error, setError] = useState("");
  const [activePhoto, setActivePhoto] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (!currentFriend) return;

    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.6 },
      disableForReducedMotion: true,
    });

    const timer = setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        disableForReducedMotion: true,
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [currentFriend]);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto]);

  const handleSubmit = (e) => {
  e.preventDefault();
  const cleaned = nameInput.trim().toLowerCase().replace(/\s+/g, " ");

  if (!cleaned) {
    setError("Type your name first!");
    return;
  }

  const match = friendsLookup[cleaned];
  if (match) {
    setError("");
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentFriend(match);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 300);
  } else {
    setError("Couldn't find that name. Who are you bro ._.");
  }
};

  const handleBack = () => {
    setCurrentFriend(null);
    setNameInput("");
    setError("");
    setActivePhoto(null);
  };

  const getImageUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

  if (!currentFriend) {
    return (
     <main className="min-h-dvh flex items-center justify-center px-4 py-10 bg-new-year">
        <div
          className={`w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900/80 backdrop-blur-sm p-6 sm:p-8 shadow-2xl transition-all duration-300 ${
            isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-amber-300/90 text-center mb-2">
            New Year 2027
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-2">
            Hey there!
          </h1>
          <p className="text-sm text-zinc-400 text-center mb-6">
            Enter your name to open your personal page.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (error) setError("");
              }}
              placeholder="Your first name or nickname..."
              autoComplete="off"
              className="w-full rounded-xl border border-white/15 bg-zinc-950/90 px-4 py-3 text-base text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
            />

            {error && (
              <p className="text-sm text-rose-400 text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-amber-400 py-3 text-base font-semibold text-zinc-950 transition active:scale-[0.98] hover:bg-amber-300 cursor-pointer"
            >
              Open My Note
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-linear-to-b from-zinc-950 via-slate-950 to-zinc-950 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl animate-fade-up">
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="rounded-full border border-white/15 bg-zinc-900/75 backdrop-blur-xs px-4 py-1.5 text-sm text-zinc-200 transition hover:bg-zinc-800 cursor-pointer"
          >
            ← Back
          </button>
          <span className="text-xs uppercase tracking-widest text-amber-300/80">
            For {currentFriend.displayName}
          </span>
        </div>

        <header className="text-center mb-10">
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            {currentFriend.title}
          </h1>
        </header>

        {currentFriend.photos?.length > 0 && (
          <section className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 px-2">
              {currentFriend.photos.map((photo, index) => {
                const rotation =
                  POLAROID_ROTATIONS[index % POLAROID_ROTATIONS.length];
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    className={`group text-left bg-zinc-100 p-2.5 pb-5 rounded-sm shadow-xl transition-transform duration-200 hover:scale-[1.03] hover:rotate-0 focus:outline-none cursor-pointer ${rotation}`}
                  >
                    <div className="aspect-4/5 w-full overflow-hidden bg-zinc-200">
                      <img
                        src={getImageUrl(photo.src)}
                        alt={photo.caption || currentFriend.displayName}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {photo.caption && (
                      <p className="mt-3 text-center text-sm font-medium text-zinc-800 px-1">
                        {photo.caption}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-white/10 bg-zinc-900/85 backdrop-blur-xs p-6 sm:p-8 shadow-xl">
          <div className="space-y-4 text-base sm:text-lg leading-relaxed text-zinc-200 whitespace-pre-line">
            {currentFriend.message}
          </div>
        </section>
      </div>

      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo"
              className="self-end mb-3 rounded-full bg-zinc-900/90 border border-white/20 px-3.5 py-1.5 text-sm text-white hover:bg-zinc-800 cursor-pointer"
            >
              Close ✕
            </button>
            <img
              src={getImageUrl(activePhoto.src)}
              alt={activePhoto.caption || "Full view"}
              className="max-h-[75dvh] w-auto rounded-lg object-contain shadow-2xl"
            />
            {activePhoto.caption && (
              <p className="mt-3 text-center text-sm sm:text-base text-zinc-200">
                {activePhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}