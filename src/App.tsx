import { useState } from 'react';
import { UserData, ProfileType, Profile } from './types';
import { questions } from './data/questions';
import { calculateScores, determineProfile } from './lib/scoring';
import { saveQuizResult } from './lib/supabase';
import WelcomeScreen from './components/WelcomeScreen';
import ProfileForm from './components/ProfileForm';
import Question from './components/Question';
import ProgressBar from './components/ProgressBar';
import Result from './components/Result';

type Screen = 'welcome' | 'profile' | 'quiz' | 'result';

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [userData, setUserData] = useState<UserData>({ name: '', age: '', email: '' });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [resultProfile, setResultProfile] = useState<Profile | null>(null);
  const [scores, setScores] = useState<Record<ProfileType, number> | null>(null);

  const handleRestart = () => {
    setScreen('welcome');
    setUserData({ name: '', age: '', email: '' });
    setCurrentQuestion(0);
    setAnswers({});
    setResultProfile(null);
    setScores(null);
  };

  if (screen === 'welcome') {
    return <WelcomeScreen onStart={() => setScreen('profile')} />;
  }

  if (screen === 'profile') {
    return (
      <ProfileForm
        onSubmit={(data) => {
          setUserData(data);
          setScreen('quiz');
        }}
      />
    );
  }

  if (screen === 'quiz') {
    const handleAnswer = (answerId: string) => {
      const newAnswers = { ...answers, [questions[currentQuestion].id]: answerId };
      setAnswers(newAnswers);

      if (currentQuestion < questions.length - 1) {
        setTimeout(() => {
          setCurrentQuestion(currentQuestion + 1);
        }, 300);
      } else {
        // Calculate results
        const calculatedScores = calculateScores(newAnswers);
        const profile = determineProfile(calculatedScores);
        setScores(calculatedScores);
        setResultProfile(profile);
        setScreen('result');

        // Save to database (async, don't block UI)
        saveQuizResult({
          name: userData.name,
          age: userData.age,
          email: userData.email,
          answers: newAnswers,
          scores: calculatedScores,
          profile_id: profile.id,
          profile_name: profile.name
        });
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-b from-hoejer-cream to-white">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <div className="space-y-6">
            <ProgressBar
              current={currentQuestion + 1}
              total={questions.length}
            />
            <Question
              question={questions[currentQuestion]}
              selectedAnswer={answers[questions[currentQuestion].id]}
              onAnswer={handleAnswer}
            />
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'result' && resultProfile && scores) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-hoejer-cream to-white">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <Result
            profile={resultProfile}
            scores={scores}
            userName={userData.name}
            onRestart={handleRestart}
          />
        </div>
      </div>
    );
  }

  return null;
}
