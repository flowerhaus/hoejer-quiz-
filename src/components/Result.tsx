import { Profile, ProfileType } from '../types';

interface ResultProps {
  profile: Profile;
  scores: Record<ProfileType, number>;
  userName: string;
  onRestart: () => void;
}

const typeLabels: Record<ProfileType, string> = {
  theory: 'Teori & struktur',
  practical: 'Praksis',
  creative: 'Kreativitet',
  community: 'Fællesskab',
  independent: 'Selvstændighed',
  flexible: 'Fleksibilitet'
};

export default function Result({ profile, scores, userName, onRestart }: ResultProps) {
  // Get top 3 scores for display
  const topScores = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  const maxScore = Math.max(...Object.values(scores));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Personal greeting */}
      <div className="text-center space-y-2">
        <p className="text-lg text-gray-600">
          Kære {userName}
        </p>
        <p className="text-gray-500">
          Ud fra dine svar har vi fundet din profil
        </p>
      </div>

      {/* Profile Card */}
      <div className="card space-y-6">
        {/* Profile header */}
        <div className="text-center space-y-3">
          <div className="text-5xl">{profile.emoji}</div>
          <h2 className="text-2xl md:text-3xl font-bold text-hoejer-green">
            {profile.name}
          </h2>
          <p className="text-xl text-gray-700 italic">
            "{profile.tagline}"
          </p>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800">Du er typisk:</h3>
          <ul className="grid grid-cols-2 gap-2">
            {profile.description.map((item, index) => (
              <li key={index} className="flex items-center gap-2 text-gray-600">
                <span className="text-hoejer-green">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* School fit */}
        <div className="bg-hoejer-green bg-opacity-5 rounded-xl p-6 space-y-3">
          <h3 className="font-semibold text-gray-800">På Højer vil du trives med:</h3>
          <div className="flex flex-wrap gap-2">
            {profile.schoolFit.map((item, index) => (
              <span
                key={index}
                className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Strengths and growth */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-yellow-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-800 mb-2">Din styrke</h4>
            <p className="text-gray-600">{profile.strengths}</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-800 mb-2">Din udvikling</h4>
            <p className="text-gray-600">{profile.growth}</p>
          </div>
        </div>

        {/* Score visualization */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-800">Dine top-træk:</h3>
          {topScores.map(([type, score]) => (
            <div key={type} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{typeLabels[type as ProfileType]}</span>
                <span className="text-gray-500">{score} point</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-hoejer-green rounded-full transition-all duration-1000"
                  style={{ width: `${(score / maxScore) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA message */}
        <div className="text-center py-4">
          <p className="text-xl font-medium text-hoejer-green">
            👉 {profile.cta}
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="card space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 text-center">
          Vil du opleve det i virkeligheden?
        </h3>
        <p className="text-gray-600 text-center">
          Kom og mærk stemningen på Højer Fri Fagskole
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://hoejerfrifagskole.dk/rundvisning"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-center"
          >
            Book en rundvisning
          </a>
          <a
            href="https://hoejerfrifagskole.dk/kontakt"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-center"
          >
            Kontakt os
          </a>
        </div>
      </div>

      {/* Restart */}
      <div className="text-center">
        <button
          onClick={onRestart}
          className="text-gray-500 hover:text-gray-700 underline"
        >
          Tag quizzen igen
        </button>
      </div>

      {/* Footer note */}
      <p className="text-center text-sm text-gray-500">
        🌱 Højer Fri Fagskole - Her må du være i proces
      </p>
    </div>
  );
}
