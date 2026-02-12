import { useState, useEffect } from 'react';
import { UserData, ProfileType, Profile, Question } from './types';
import { questions as fallbackQuestions } from './data/questions';
import { profiles as fallbackProfiles } from './data/profiles';
import { calculateScores, determineProfile } from './lib/scoring';
import { saveQuizResult, fetchQuestions, fetchProfiles } from './lib/supabase';
import WelcomeScreen from './components/WelcomeScreen';
import ProfileForm from './components/ProfileForm';
import QuestionComponent from './components/Question';
import ProgressBar from './components/ProgressBar';
import Result from './components/Result';

type Screen = 'loading' | 'welcome' | 'profile' | 'quiz' | 'result';

export default function App() {
  const [screen, setScreen] = useState<Screen>('loading');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [userData, setUserData] = useState<UserData>({ name: '', age: '', email: '' });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [resultProfile, setResultProfile] = useState<Profile | null>(null);
  const [scores, setScores] = useState<Record<ProfileType, number> | null>(null);

  // Load questions and profiles on mount
  useEffect(() => {
    async function loadContent() {
      const [loadedQuestions, loadedProfiles] = await Promise.all([
        fetchQuestions(),
        fetchProfiles()
      ]);

      // Use loaded data or fall back to static data
      setQuestions(loadedQuestions.length > 0 ? loadedQuestions : fallbackQuestions);
      setProfiles(loadedProfiles.length > 0 ? loadedProfiles : fallbackProfiles);
      setScreen('welcome');
    }

    loadContent();
  }, []);

  const handleRestart = () => {
    setScreen('welcome');
    setUserData({ name: '', age: '', email: '' });
    setCurrentQuestion(0);
    setAnswers({});
    setResultProfile(null);
    setScores(null);
  };

  if (screen === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-hoejer-cream to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🌿</div>
          <p className="text-gray-600">Indlæser quiz...</p>
        </div>
      </div>
    );
  }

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

  if (screen === 'quiz' && questions.length > 0) {
    const handleAnswer = (answerId: string) => {
      const newAnswers = { ...answers, [questions[currentQuestion].id]: answerId };
      setAnswers(newAnswers);

      if (currentQuestion < questions.length - 1) {
        setTimeout(() => {
          setCurrentQuestion(currentQuestion + 1);
        }, 300);
      } else {
        // Calculate results
        const calculatedScores = calculateScores(newAnswers, questions);
        const profile = determineProfile(calculatedScores, profiles);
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
            <QuestionComponent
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
