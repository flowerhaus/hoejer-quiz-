import { useState } from 'react';
import { UserData } from '../types';

interface ProfileFormProps {
  onSubmit: (data: UserData) => void;
}

export default function ProfileForm({ onSubmit }: ProfileFormProps) {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    age: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const isValid = formData.name.trim() !== '';

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center">
      <div className="card max-w-md mx-auto w-full space-y-6">
        <div className="text-center space-y-2">
          <div className="text-4xl">👋</div>
          <h2 className="text-2xl font-bold text-gray-800">
            Lad os lære dig at kende
          </h2>
          <p className="text-gray-600">
            Fortæl os lidt om dig selv, så vi kan give dig et personligt resultat.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name - Required */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Hvad hedder du? *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Dit navn"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-hoejer-green focus:outline-none transition-colors"
              required
            />
          </div>

          {/* Age - Optional */}
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
              Hvor gammel er du?
            </label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Din alder"
              min="10"
              max="99"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-hoejer-green focus:outline-none transition-colors"
            />
          </div>

          {/* Email - Optional */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Din email (så vi kan sende dit resultat)
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="din@email.dk"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-hoejer-green focus:outline-none transition-colors"
            />
          </div>

          <p className="text-xs text-gray-500 text-center">
            * Kun navn er påkrævet. Vi bruger dine oplysninger til at personliggøre dit resultat og eventuelt kontakte dig.
          </p>

          <button
            type="submit"
            disabled={!isValid}
            className={`w-full btn-primary ${!isValid ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Fortsæt til quizzen →
          </button>
        </form>
      </div>
    </div>
  );
}
