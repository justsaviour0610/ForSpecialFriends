import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import friendsLookup from "./friends";

const POLAROID_ROTATIONS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
const TAPE_STYLES = ["tape-pink", "tape-mint", "tape-butter"];
const CONFETTI_COLORS = ["#f472b6", "#fde047", "#34d399", "#c084fc", "#fb7185"];

function BackgroundDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      <span className="absolute top-[12%] left-[10%] text-xl text-[#f9a8d4] animate-twinkle">
        ✦
      </span>
      <span className="absolute top-[18%] right-[14%] text-lg text-[#fde047] animate-twinkle-slow">
        ★
      </span>
      <span className="absolute bottom-[16%] left-[14%] text-lg text-[#6ee7b7] animate-twinkle-slow">
        ✧
      </span>
      <span className="absolute bottom-[12%] right-[12%] text-2xl text-[#f9a8d4] animate-twinkle">
        ✦
      </span>
      <span className="absolute top-[52%] left-[6%] text-sm text-[#fde047]/60 animate-twinkle">
        •
      </span>
      <span className="absolute top-[44%] right-[7%] text-sm text-[#6ee7b7]/60 animate-twinkle-slow">
        •
      </span>
    </div>
  );
}

function formatMessage(text) {
  if (!text) return null;

  return text
    .split(/(\*\*\*[^*\n]+\*\*\*|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g)
    .map((part, index) => {
      if (part.startsWith("***") && part.endsWith("***") && part.length > 6) {
        return (
          <strong key={index} className="font-extrabold">
            <em className="italic">{part.slice(3, -3)}</em>
          </strong>
        );
      }
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        return (
          <strong key={index} className="font-extrabold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
        return (
          <em key={index} className="italic">
            {part.slice(1, -1)}
          </em>
        );
      }
      return part;
    });
}

export default function App() {
  const [nameInput, setNameInput] = useState("");
  const [currentFriend, setCurrentFriend] = useState(null);
  const [error, setError] = useState("");
  const [activePhoto, setActivePhoto] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isClosingPhoto, setIsClosingPhoto] = useState(false);

const closePhoto = () => {
  if (isClosingPhoto) return;
  setIsClosingPhoto(true);
  setTimeout(() => {
    setActivePhoto(null);
    setIsClosingPhoto(false);
  }, 180);
};

  useEffect(() => {
    if (!currentFriend) return;

    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.6 },
      colors: CONFETTI_COLORS,
      disableForReducedMotion: true,
    });

    const timer = setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [currentFriend]);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closePhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto, isClosingPhoto]);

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
      setError("Couldn't find that name. Try your first name or nickname!");
    }
  };

  const handleBack = () => {
    setCurrentFriend(null);
    setNameInput("");
    setError("");
    setActivePhoto(null);
    setIsClosingPhoto(false);
  };

  const getImageUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

  // Landing screen
  if (!currentFriend) {
    return (
      <main className="relative min-h-dvh flex items-center justify-center px-5 py-10 bg-kraft-dark overflow-hidden">
        <BackgroundDoodles />
        <div
          className={`relative z-10 w-full max-w-md rounded-2xl border-2 border-[#f3ece1]/20 bg-[#211d27] p-7 sm:p-9 shadow-[6px_6px_0px_#0b090e] transition-all duration-300 ${
            isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        >
          <div className="absolute -top-3.5 -left-5 w-20 h-6 -rotate-12 tape-pink shadow-xs" />
          <div className="absolute -bottom-3.5 -right-5 w-20 h-6 rotate-12 tape-mint shadow-xs" />

          <span className="absolute -top-4 right-5 bg-[#f9a8d4] border-2 border-[#16131a] text-[#16131a] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rotate-3 rounded-md shadow-[2px_2px_0px_#0b090e]">
            ★ Special Friend
          </span>

          <div className="text-center mb-6">
            <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#6ee7b7] mb-2">
              • New Year 2027 •
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#f3ece1] tracking-tight">
              Hey there! 💌
            </h1>
            <p className="text-sm text-[#b7adc4] font-medium mt-1.5">
              Enter your name to open your personal page.
            </p>
          </div>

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
              className="w-full rounded-xl border-2 border-[#f3ece1]/20 bg-[#16131a] px-4 py-3 text-base text-[#f3ece1] placeholder:text-[#7c728a] focus:border-[#f9a8d4] focus:outline-none transition-colors"
            />

            {error && (
              <p className="text-sm text-[#fda4af] font-semibold text-center">
                ✏️ {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#f9a8d4] border-2 border-[#0b090e] py-3.5 text-base font-extrabold text-[#16131a] shadow-[3px_3px_0px_#0b090e] transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none hover:bg-[#fbcfe8] cursor-pointer"
            >
              Open My Note! ✏️
            </button>
          </form>
        </div>
      </main>
    );
  }

  // Friend page
  return (
    <main className="relative min-h-dvh bg-kraft-dark px-4 py-8 sm:py-12 overflow-x-hidden">
      <BackgroundDoodles />
      <div className="relative z-10 mx-auto max-w-3xl animate-fade-up">
        <div className="mb-8 flex items-center justify-between gap-3">
          <button
            onClick={handleBack}
            className="rounded-xl border-2 border-[#f3ece1]/20 bg-[#211d27] px-4 py-1.5 text-sm font-bold text-[#f3ece1] shadow-[3px_3px_0px_#0b090e] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none hover:border-[#f9a8d4] cursor-pointer"
          >
            ← Back
          </button>
          <span className="rounded-full border-2 border-[#0b090e] bg-[#6ee7b7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#16131a] shadow-[2px_2px_0px_#0b090e] -rotate-1">
            For {currentFriend.displayName} ★
          </span>
        </div>

        <header className="text-center mb-12">
          <p className="inline-block font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#f9a8d4] bg-[#f9a8d4]/10 border border-[#f9a8d4]/30 rounded-full px-3 py-1 mb-3">
            Memory Box • 2027
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#ffffff] tracking-tight leading-tight">
            {currentFriend.title}
          </h1>
        </header>

        {/* 1. Main Letter Card */}
        <section className="relative mb-12 rounded-2xl border-2 border-[#f3ece1]/20 bg-notebook-dark p-6 sm:p-10 shadow-[6px_6px_0px_#0b090e]">
          <div className="absolute -top-3.5 left-6 w-20 h-6 -rotate-6 tape-butter shadow-xs" />
          <div className="absolute -top-3.5 right-6 w-20 h-6 rotate-6 tape-pink shadow-xs" />

          <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-[#f3ece1]/15 pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f9a8d4]">
              A Note For You 💌
            </span>
            <span className="font-mono text-xs font-bold text-[#9c91ab]">
              HNY 2027
            </span>
          </div>

          <div className="text-base sm:text-lg leading-[32px] text-[#f3ece1] font-normal whitespace-pre-line">
            {formatMessage(currentFriend.message)}
          </div>
        </section>

        {/* 2. Smaller Polaroid Gallery */}
        {currentFriend.photos?.length > 0 && (
          <section className="pb-6">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#f3ece1]/15" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#6ee7b7]">
                Snapshots 📸
              </span>
              <span className="h-px w-10 bg-[#f3ece1]/15" />
            </div>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 px-2">
              {currentFriend.photos.map((photo, index) => {
                const rotation =
                  POLAROID_ROTATIONS[index % POLAROID_ROTATIONS.length];
                const tape = TAPE_STYLES[index % TAPE_STYLES.length];
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    className={`relative w-[calc(50%-8px)] max-w-[165px] sm:w-44 group text-left bg-[#e8dfd1] p-2 pb-3.5 rounded-sm border-2 border-[#0b090e] shadow-[4px_4px_0px_#0b090e] transition-transform duration-200 hover:scale-[1.04] hover:rotate-0 focus:outline-none cursor-pointer ${rotation}`}
                  >
                    <div
                      className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 shadow-xs ${tape}`}
                    />
                    <div className="aspect-4/5 w-full overflow-hidden bg-[#d6cbb9] border border-black/15">
                      <img
                        src={getImageUrl(photo.src)}
                        alt={photo.caption || currentFriend.displayName}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {photo.caption && (
                      <p className="mt-2 font-hand text-l font-bold leading-tight text-center text-[#1e1a24] px-0.5">
                        {photo.caption}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {activePhoto && (
        <div
          onClick={closePhoto}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 ${
            isClosingPhoto
              ? "animate-backdrop-out pointer-events-none"
              : "animate-backdrop-in"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-w-xl w-full bg-[#211d27] border-2 border-[#f3ece1]/25 p-3 sm:p-4 rounded-xl shadow-[8px_8px_0px_#0b090e] flex flex-col items-center ${
              isClosingPhoto ? "animate-polaroid-out" : "animate-polaroid-in"
            }`}
          >
            <button
              type="button"
              onClick={closePhoto}
              aria-label="Close photo"
              className="self-end mb-2 rounded-lg border-2 border-[#0b090e] bg-[#f9a8d4] px-3 py-1 text-xs font-extrabold text-[#16131a] hover:bg-[#fbcfe8] cursor-pointer"
            >
              Close ✕
            </button>
            <img
              src={getImageUrl(activePhoto.src)}
              alt={activePhoto.caption || "Full view"}
              className="max-h-[70dvh] w-auto rounded-md border border-white/10 object-contain"
            />
            {activePhoto.caption && (
              <p className="mt-3 font-hand text-2xl sm:text-3xl font-bold text-center text-[#f3ece1]">
                {activePhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}