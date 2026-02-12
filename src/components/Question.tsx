import { Question as QuestionType } from '../types';

interface QuestionProps {
  question: QuestionType;
  selectedAnswer?: string;
  onAnswer: (answerId: string) => void;
}

export default function Question({ question, selectedAnswer, onAnswer }: QuestionProps) {
  return (
    <div className="card space-y-6 animate-fade-in">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800 text-center">
        {question.question}
      </h2>

      <div className="space-y-3">
        {question.answers.map((answer) => (
          <button
            key={answer.id}
            onClick={() => onAnswer(answer.id)}
            className={`option-card ${selectedAnswer === answer.id ? 'selected' : ''}`}
          >
            <span className="text-gray-700">{answer.text}</span>
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-gray-500">
        Vælg det svar, der passer bedst til dig
      </p>
    </div>
  );
}
