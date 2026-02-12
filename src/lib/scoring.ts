import { ProfileType, Profile } from '../types';
import { profiles } from '../data/profiles';
import { questions } from '../data/questions';

export function calculateScores(answers: Record<number, string>): Record<ProfileType, number> {
  const scores: Record<ProfileType, number> = {
    theory: 0,
    practical: 0,
    creative: 0,
    community: 0,
    independent: 0,
    flexible: 0
  };

  // Go through each answer and add points to the relevant profiles
  Object.entries(answers).forEach(([questionId, answerId]) => {
    const question = questions.find(q => q.id === parseInt(questionId));
    if (!question) return;

    const answer = question.answers.find(a => a.id === answerId);
    if (!answer) return;

    // Add 1 point to each profile type associated with this answer
    answer.profiles.forEach(profileType => {
      scores[profileType] += 1;
    });
  });

  return scores;
}

export function determineProfile(scores: Record<ProfileType, number>): Profile {
  // Calculate match score for each profile
  const profileScores = profiles.map(profile => {
    const matchScore = profile.types.reduce((sum, type) => sum + scores[type], 0);
    return { profile, matchScore };
  });

  // Sort by match score (highest first)
  profileScores.sort((a, b) => b.matchScore - a.matchScore);

  // Return the best matching profile
  return profileScores[0].profile;
}

export function getTopTypes(scores: Record<ProfileType, number>, count: number = 3): ProfileType[] {
  return Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, count)
    .map(([type]) => type as ProfileType);
}
