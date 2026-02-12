# Højer Fri Fagskole Quiz

En interaktiv quiz der hjælper unge med at finde ud af, om Højer Fri Fagskole passer til dem.

## Quick Start

```bash
# Installer dependencies
npm install

# Start development server
npm run dev
```

Quizzen virker uden database - resultater gemmes bare ikke.

---

## Supabase Setup (for at gemme deltagere)

### 1. Opret Supabase projekt

1. Gå til [supabase.com](https://supabase.com)
2. Klik **Start your project** og log ind (GitHub er nemmest)
3. Klik **New project**
4. Vælg navn (fx `hoejer-quiz`) og en stærk password
5. Vælg region **Frankfurt (eu-central-1)** for bedst hastighed i DK
6. Vent 1-2 minutter mens projektet oprettes

### 2. Opret database-tabel

1. Gå til **SQL Editor** i venstre menu
2. Klik **New query**
3. Indsæt denne SQL:

```sql
-- Opret tabel til quiz-resultater
CREATE TABLE quiz_results (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  age TEXT,
  email TEXT,
  answers JSONB NOT NULL,
  scores JSONB NOT NULL,
  profile_id TEXT NOT NULL,
  profile_name TEXT NOT NULL
);

-- Tillad anonym insert (til quizzen)
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous insert" ON quiz_results
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Tillad læsning for authenticated users (til admin)
CREATE POLICY "Allow authenticated read" ON quiz_results
  FOR SELECT
  TO authenticated
  USING (true);
```

4. Klik **Run** (eller Cmd+Enter)

### 3. Hent API keys

1. Gå til **Project Settings** (tandhjul nederst i venstre menu)
2. Klik **API** i venstre side
3. Under **Project URL** - kopiér URL'en
4. Under **Project API keys** - kopiér `anon` `public` nøglen

### 4. Konfigurer projektet

1. Kopiér `.env.example` til `.env`:
```bash
cp .env.example .env
```

2. Indsæt dine værdier i `.env`:
```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
```

3. Genstart dev server:
```bash
npm run dev
```

---

## Se deltagere i Supabase

1. Gå til dit Supabase projekt
2. Klik **Table Editor** i venstre menu
3. Vælg `quiz_results`
4. Her kan du se alle deltagere, filtrere, og eksportere til CSV

### Eksporter til Excel/CSV

1. I Table Editor, klik **Export** knappen (øverst til højre)
2. Vælg CSV format
3. Åbn i Excel eller Google Sheets

---

## Deployment

### Vercel (anbefalet)

1. Push projektet til GitHub
2. Gå til [vercel.com](https://vercel.com)
3. Import projektet
4. Tilføj environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy!

### Netlify

1. Push projektet til GitHub
2. Gå til [netlify.com](https://netlify.com)
3. "Add new site" → "Import an existing project"
4. Tilføj environment variables i Site settings
5. Deploy!

---

## Projektstruktur

```
quiz/
├── src/
│   ├── components/       # React komponenter
│   │   ├── WelcomeScreen.tsx
│   │   ├── ProfileForm.tsx
│   │   ├── Question.tsx
│   │   ├── ProgressBar.tsx
│   │   └── Result.tsx
│   ├── data/            # Quiz data
│   │   ├── questions.ts # 10 spørgsmål
│   │   └── profiles.ts  # 5 resultatprofiler
│   ├── lib/             # Utilities
│   │   ├── supabase.ts  # Database connection
│   │   └── scoring.ts   # Scoring logik
│   ├── types/           # TypeScript types
│   ├── App.tsx          # Hoved-app
│   ├── main.tsx         # Entry point
│   └── index.css        # Tailwind styles
├── .env.example         # Environment template
└── README.md
```

---

## Tilpasning

### Ændre spørgsmål
Rediger `src/data/questions.ts`

### Ændre profiler
Rediger `src/data/profiles.ts`

### Ændre farver
Rediger `tailwind.config.js` under `colors.hoejer`

### Ændre CTA links
Rediger links i `src/components/Result.tsx`
