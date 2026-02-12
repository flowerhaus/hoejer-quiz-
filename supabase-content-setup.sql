-- =============================================
-- TABEL 1: Spørgsmål og svar
-- =============================================

CREATE TABLE quiz_questions (
  id SERIAL PRIMARY KEY,
  sort_order INT NOT NULL,
  question TEXT NOT NULL,
  answers JSONB NOT NULL
);

-- Tillad alle at læse spørgsmål
ALTER TABLE quiz_questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read" ON quiz_questions FOR SELECT TO anon USING (true);

-- Indsæt spørgsmålene
INSERT INTO quiz_questions (sort_order, question, answers) VALUES
(1, '1️⃣ Hvordan lærer du bedst?', '[
  {"id": "1a", "text": "📚 Klassisk tavleundervisning", "profiles": ["theory"]},
  {"id": "1b", "text": "🛠️ Ved at bruge dine hænder", "profiles": ["practical"]},
  {"id": "1c", "text": "🎨 Ved at arbejde kreativt", "profiles": ["creative"]}
]'),

(2, '2️⃣ Hvordan arbejder du bedst?', '[
  {"id": "2a", "text": "🧘‍♀️ Alene og i mit eget tempo", "profiles": ["independent"]},
  {"id": "2b", "text": "🤝 Sammen med andre", "profiles": ["community"]},
  {"id": "2c", "text": "🔄 Lidt af begge dele", "profiles": ["flexible"]}
]'),

(3, '3️⃣ Hvad motiverer dig mest i hverdagen?', '[
  {"id": "3a", "text": "🎨 At skabe noget selv", "profiles": ["creative", "practical"]},
  {"id": "3b", "text": "📖 At lære nyt", "profiles": ["theory"]},
  {"id": "3c", "text": "🤝 At være en del af et fællesskab", "profiles": ["community"]},
  {"id": "3d", "text": "🌟 At prøve noget, jeg ikke har gjort før", "profiles": ["flexible"]}
]'),

(4, '4️⃣ Har du særlige behov i forhold til læring eller trivsel?', '[
  {"id": "4a", "text": "✅ Ja", "profiles": ["independent", "community"]},
  {"id": "4b", "text": "❌ Nej", "profiles": ["flexible"]},
  {"id": "4c", "text": "🤔 Ved ikke", "profiles": ["flexible"]}
]'),

(5, '5️⃣ Når du skal lære noget nyt, hvad hjælper dig mest?', '[
  {"id": "5a", "text": "👀 At få det vist", "profiles": ["theory"]},
  {"id": "5b", "text": "🛠️ At prøve selv", "profiles": ["practical"]},
  {"id": "5c", "text": "💬 At tale om det", "profiles": ["community"]},
  {"id": "5d", "text": "🔄 At fejle lidt først", "profiles": ["flexible", "practical"]},
  {"id": "5e", "text": "⏳ At få tid til at forstå det i mit tempo", "profiles": ["independent"]}
]'),

(6, '6️⃣ Hvordan har du det med faste rammer?', '[
  {"id": "6a", "text": "📋 Jeg har det bedst med klare regler", "profiles": ["theory", "independent"]},
  {"id": "6b", "text": "🦋 Jeg kan lide frihed", "profiles": ["flexible", "creative"]},
  {"id": "6c", "text": "⚖️ Jeg har brug for lidt af begge dele", "profiles": ["practical"]}
]'),

(7, '7️⃣ Hvad gør dig mest motiveret?', '[
  {"id": "7a", "text": "💪 Når nogen tror på mig", "profiles": ["community"]},
  {"id": "7b", "text": "🎯 Når jeg kan se mening med det, jeg laver", "profiles": ["theory"]},
  {"id": "7c", "text": "👑 Når jeg får ansvar", "profiles": ["independent"]},
  {"id": "7d", "text": "⭐ Når jeg får ros", "profiles": ["community"]},
  {"id": "7e", "text": "🏠 Når jeg føler mig tryg", "profiles": ["independent", "community"]}
]'),

(8, '8️⃣ Hvis du kunne vælge frit, hvad ville du helst arbejde med?', '[
  {"id": "8a", "text": "🎨 Design / kunst / håndværk", "profiles": ["creative", "practical"]},
  {"id": "8b", "text": "🎮 Teknologi / spil / medier", "profiles": ["practical", "creative"]},
  {"id": "8c", "text": "👥 Mennesker / fællesskab", "profiles": ["community"]},
  {"id": "8d", "text": "🌿 Natur / bæredygtighed", "profiles": ["practical"]},
  {"id": "8e", "text": "🌈 Lidt af det hele", "profiles": ["flexible"]}
]'),

(9, '9️⃣ Når du tænker på din fremtid, tænker du mest:', '[
  {"id": "9a", "text": "📍 Jeg har allerede en plan", "profiles": ["theory"]},
  {"id": "9b", "text": "🔍 Jeg er ved at finde den", "profiles": ["flexible"]},
  {"id": "9c", "text": "❓ Jeg er i tvivl", "profiles": ["independent"]},
  {"id": "9d", "text": "🚀 Jeg vil gerne prøve mig frem", "profiles": ["flexible", "practical"]}
]');


-- =============================================
-- TABEL 2: Resultatprofiler
-- =============================================

CREATE TABLE quiz_profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  emoji TEXT NOT NULL,
  types JSONB NOT NULL,
  tagline TEXT NOT NULL,
  description JSONB NOT NULL,
  strengths TEXT NOT NULL,
  growth TEXT NOT NULL,
  school_fit JSONB NOT NULL,
  cta TEXT NOT NULL
);

-- Tillad alle at læse profiler
ALTER TABLE quiz_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read" ON quiz_profiles FOR SELECT TO anon USING (true);

-- Indsæt profilerne
INSERT INTO quiz_profiles (id, name, emoji, types, tagline, description, strengths, growth, school_fit, cta) VALUES
(
  'creator',
  'Skaberen i Fællesskab',
  '🛠️🎨🤝',
  '["practical", "creative", "community"]',
  'Du lærer bedst, når du får lov at skabe sammen med andre.',
  '["Praktisk anlagt", "Kreativ", "Social", "Motiveres af at lave noget, der betyder noget"]',
  'Du lærer gennem handling og relationer.',
  'Hos os lærer du også at sætte ord på dine idéer og gøre dem bæredygtige.',
  '["Værkstedsarbejde", "Projekter", "Gruppearbejde", "Design & håndværk", "Produktion og formidling"]',
  'Højer Fri Fagskole passer rigtig godt til dig.'
),
(
  'deep-learner',
  'Den Fordybende Lærer',
  '📚🧘‍♀️',
  '["theory", "independent"]',
  'Du kan lide ro, struktur og mening.',
  '["Reflekterende", "Grundig", "Trives med fordybelse", "Foretrækker klare rammer"]',
  'Du går i dybden og tager ansvar for din læring.',
  'Hos os får du også mulighed for at bruge din viden praktisk.',
  '["Mindre hold", "Personlig vejledning", "Projektarbejde i eget tempo", "Trygge rammer"]',
  'Hos os kan du kombinere ro og virkelighedsnær læring.'
),
(
  'explorer',
  'Den Nysgerrige Opdager',
  '🔄🎨🛠️',
  '["flexible", "creative", "practical"]',
  'Du elsker at prøve nyt og hader at stå stille.',
  '["Idérig", "Hurtigt tænkende", "Bliver let rastløs", "Har mange interesser"]',
  'Du ser muligheder, hvor andre ser begrænsninger.',
  'Hos os lærer du at samle dine idéer til retning.',
  '["Fleksible forløb", "Projektuger", "Tværfaglige fag", "Eksperimenter"]',
  'Du vil føle dig hjemme i vores åbne og kreative miljø.'
),
(
  'community-seeker',
  'Den Tryghedssøgende Udvikler',
  '🤝🧘‍♀️💛',
  '["community", "independent"]',
  'Du vokser bedst, når du føler dig set og støttet.',
  '["Følsom over for stemning", "Bevidst om trivsel", "Har brug for tillid", "Trives i små fællesskaber"]',
  'Du skaber tryghed for dig selv og andre.',
  'Hos os får du plads til at vokse i dit eget tempo.',
  '["Mentorordning", "Tæt voksenkontakt", "Fællesskabsaktiviteter", "Individuel støtte"]',
  'Hos os er relationer lige så vigtige som fag.'
),
(
  'future-builder',
  'Den Søgende Fremtidsbygger',
  '🌍🔍',
  '["flexible", "independent"]',
  'Du er i gang med at finde din vej.',
  '["Usikker på næste skridt", "Nysgerrig", "Åben", "Reflekterende"]',
  'Du tør være ærlig om, at du er i proces.',
  'Hos os må du være i tvivl - vi hjælper dig med at finde retning.',
  '["Afklaringsforløb", "Praktik", "Brobygning", "Samtaler om fremtid"]',
  'Hos os må du være i proces.'
);
