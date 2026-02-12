import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    question: "1️⃣ Hvordan lærer du bedst?",
    answers: [
      { id: "1a", text: "📚 Klassisk tavleundervisning", profiles: ["theory"] },
      { id: "1b", text: "🛠️ Ved at bruge dine hænder", profiles: ["practical"] },
      { id: "1c", text: "🎨 Ved at arbejde kreativt", profiles: ["creative"] }
    ]
  },
  {
    id: 2,
    question: "2️⃣ Hvordan arbejder du bedst?",
    answers: [
      { id: "2a", text: "🧘‍♀️ Alene og i mit eget tempo", profiles: ["independent"] },
      { id: "2b", text: "🤝 Sammen med andre", profiles: ["community"] },
      { id: "2c", text: "🔄 Lidt af begge dele", profiles: ["flexible"] }
    ]
  },
  {
    id: 3,
    question: "3️⃣ Hvad motiverer dig mest i hverdagen?",
    answers: [
      { id: "3a", text: "🎨 At skabe noget selv", profiles: ["creative", "practical"] },
      { id: "3b", text: "📖 At lære nyt", profiles: ["theory"] },
      { id: "3c", text: "🤝 At være en del af et fællesskab", profiles: ["community"] },
      { id: "3d", text: "🌟 At prøve noget, jeg ikke har gjort før", profiles: ["flexible"] }
    ]
  },
  {
    id: 4,
    question: "4️⃣ Har du særlige behov i forhold til læring eller trivsel?",
    answers: [
      { id: "4a", text: "✅ Ja", profiles: ["independent", "community"] },
      { id: "4b", text: "❌ Nej", profiles: ["flexible"] },
      { id: "4c", text: "🤔 Ved ikke", profiles: ["flexible"] }
    ]
  },
  {
    id: 5,
    question: "5️⃣ Når du skal lære noget nyt, hvad hjælper dig mest?",
    answers: [
      { id: "5a", text: "👀 At få det vist", profiles: ["theory"] },
      { id: "5b", text: "🛠️ At prøve selv", profiles: ["practical"] },
      { id: "5c", text: "💬 At tale om det", profiles: ["community"] },
      { id: "5d", text: "🔄 At fejle lidt først", profiles: ["flexible", "practical"] },
      { id: "5e", text: "⏳ At få tid til at forstå det i mit tempo", profiles: ["independent"] }
    ]
  },
  {
    id: 6,
    question: "6️⃣ Hvordan har du det med faste rammer?",
    answers: [
      { id: "6a", text: "📋 Jeg har det bedst med klare regler", profiles: ["theory", "independent"] },
      { id: "6b", text: "🦋 Jeg kan lide frihed", profiles: ["flexible", "creative"] },
      { id: "6c", text: "⚖️ Jeg har brug for lidt af begge dele", profiles: ["practical"] }
    ]
  },
  {
    id: 7,
    question: "7️⃣ Hvad gør dig mest motiveret?",
    answers: [
      { id: "7a", text: "💪 Når nogen tror på mig", profiles: ["community"] },
      { id: "7b", text: "🎯 Når jeg kan se mening med det, jeg laver", profiles: ["theory"] },
      { id: "7c", text: "👑 Når jeg får ansvar", profiles: ["independent"] },
      { id: "7d", text: "⭐ Når jeg får ros", profiles: ["community"] },
      { id: "7e", text: "🏠 Når jeg føler mig tryg", profiles: ["independent", "community"] }
    ]
  },
  {
    id: 8,
    question: "8️⃣ Hvis du kunne vælge frit, hvad ville du helst arbejde med?",
    answers: [
      { id: "8a", text: "🎨 Design / kunst / håndværk", profiles: ["creative", "practical"] },
      { id: "8b", text: "🎮 Teknologi / spil / medier", profiles: ["practical", "creative"] },
      { id: "8c", text: "👥 Mennesker / fællesskab", profiles: ["community"] },
      { id: "8d", text: "🌿 Natur / bæredygtighed", profiles: ["practical"] },
      { id: "8e", text: "🌈 Lidt af det hele", profiles: ["flexible"] }
    ]
  },
  {
    id: 9,
    question: "9️⃣ Når du tænker på din fremtid, tænker du mest:",
    answers: [
      { id: "9a", text: "📍 Jeg har allerede en plan", profiles: ["theory"] },
      { id: "9b", text: "🔍 Jeg er ved at finde den", profiles: ["flexible"] },
      { id: "9c", text: "❓ Jeg er i tvivl", profiles: ["independent"] },
      { id: "9d", text: "🚀 Jeg vil gerne prøve mig frem", profiles: ["flexible", "practical"] }
    ]
  }
];
