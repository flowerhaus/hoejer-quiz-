interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center">
      <div className="card max-w-lg mx-auto space-y-8">
        {/* Logo/Icon */}
        <div className="text-6xl">🌿</div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Er Højer Fri Fagskole<br />noget for dig?
        </h1>

        {/* Description */}
        <p className="text-lg text-gray-600 leading-relaxed">
          Denne quiz hjælper dig med at finde ud af,
          om vores skole matcher din måde at lære på.
        </p>

        {/* Info badges */}
        <div className="flex flex-wrap justify-center gap-3 text-sm">
          <span className="bg-hoejer-green bg-opacity-10 text-hoejer-green px-4 py-2 rounded-full">
            ⏱️ Ca. 3 minutter
          </span>
          <span className="bg-hoejer-green bg-opacity-10 text-hoejer-green px-4 py-2 rounded-full">
            ✨ Ingen forkerte svar
          </span>
        </div>

        {/* Subtle message */}
        <p className="text-gray-500 italic">
          Det handler kun om dig 🌱
        </p>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="btn-primary text-lg"
        >
          Start quizzen
        </button>
      </div>
    </div>
  );
}
