export type MascotEmotion = 'happy' | 'excited' | 'proud' | 'encouraging' | 'sad' | 'thinking' | 'celebrating' | 'sleepy';

interface EmotionContext {
  isCorrect?: boolean;
  isQuestComplete?: boolean;
  streak?: number;
  level?: number;
  hearts?: number;
  isNewUser?: boolean;
}

interface MessageContext {
  emotion: MascotEmotion;
  streak?: number;
  level?: number;
  courseId?: string;
}

export function getMascotEmotion(context: EmotionContext): MascotEmotion {
  const {
    isCorrect,
    isQuestComplete,
    streak = 0,
    level = 1,
    hearts = 5,
    isNewUser = false
  } = context;

  if (isNewUser) return 'happy';

  if (isQuestComplete) {
    if (hearts >= 4) return 'celebrating';
    return 'proud';
  }

  if (isCorrect) {
    if (streak >= 7) return 'proud';
    if (streak >= 3) return 'excited';
    return 'happy';
  }

  if (!isCorrect && isCorrect !== undefined) {
    if (hearts <= 2) return 'sad';
    return 'encouraging';
  }

  if (streak >= 10) return 'proud';
  if (level >= 5) return 'proud';

  return 'happy';
}

const messages: Record<MascotEmotion, string[]> = {
  happy: [
    "Odogwu! Let's learn something amazing today!",
    "The wise owl says: knowledge is the currency of the future.",
    "You're doing great! Keep pushing forward.",
    "Every expert was once a beginner. You got this!",
    "Learning is a journey, not a destination. Enjoy the ride!",
    "The best time to learn was yesterday. The second best time is now.",
    "Your potential is limitless. Let's unlock it together!",
    "Small steps lead to big victories. Keep going!"
  ],
  excited: [
    "Odogwu! You're on a fire! Keep burning bright!",
    "That's the spirit! You're making the owl proud!",
    "Your brain is getting stronger with every answer!",
    "Yes! That's how champions are made!",
    "You're on a roll! Don't stop now!",
    "The ancestors are smiling at your progress!",
    "Knowledge is power, and you're becoming powerful!",
    "Your streak is fire! Keep it burning!"
  ],
  proud: [
    "Odogwu! Look at you go! The owl is impressed!",
    "You've earned your wings! Keep soaring!",
    "The wise owl says: 'A tree that grows in fertile ground grows strong.' You're that tree!",
    "Your dedication is paying off. Keep shining!",
    "You're not just learning—you're mastering!",
    "The owl sees your hard work. It's paying off!",
    "From small beginnings come great things. You're proof of that!",
    "Your commitment is inspiring. Keep leading the way!"
  ],
  encouraging: [
    "Don't worry, even the wisest owls stumble sometimes.",
    "The owl believes in you! Try again—you've got this!",
    "Every mistake is a lesson in disguise. Learn and grow!",
    "The journey of a thousand miles begins with a single step.",
    "Keep going! The best is yet to come.",
    "The wise owl says: 'Fall seven times, stand up eight.'",
    "Mistakes are proof that you're trying. Keep trying!",
    "You're closer than you think. Don't give up now!"
  ],
  sad: [
    "The owl understands. Take a deep breath—we'll get through this together.",
    "Even the strongest warriors face challenges. You're not alone.",
    "The wise owl says: 'After every storm comes a rainbow.'",
    "It's okay to feel this way. What matters is you keep going.",
    "Your hearts may be low, but your spirit is high!",
    "The owl is here for you. Let's take it one step at a time.",
    "Difficult roads often lead to beautiful destinations.",
    "Remember: every setback is a setup for a comeback."
  ],
  thinking: [
    "Hmm, interesting question! Let's think about this together.",
    "The wise owl says: 'Think twice before you speak, but once you speak, act thrice.'",
    "Take your time. Good things come to those who think!",
    "Let's break this down step by step.",
    "The owl is pondering with you. What do you think?",
    "Sometimes the best answer takes a moment to find.",
    "Think carefully—you're closer to the answer than you realize.",
    "The owl sees your wheels turning. Keep thinking!"
  ],
  celebrating: [
    "Odogwu! You did it! The owl is doing a happy dance!",
    "This calls for celebration! You've earned it!",
    "The wise owl says: 'Success is not final, failure is not fatal—it's the courage to continue that counts.'",
    "You're a star! Keep shining bright!",
    "Level up! Your hard work paid off!",
    "The ancestors are proud of you today!",
    "This is just the beginning. Many more victories await!",
    "Your dedication has been rewarded. Enjoy this moment!"
  ],
  sleepy: [
    "The wise owl says: 'Rest is not idleness.' Take a break!",
    "Even owls need their sleep. Rest well, learn better!",
    "Your brain needs rest to process all that knowledge.",
    "The owl suggests: a well-rested mind learns faster!",
    "Take a power nap—you've earned it!",
    "Sleep is the best meditation. Rest up!",
    "The owl will be here when you're ready. No rush!",
    "Dreams today, achievements tomorrow. Get some rest!"
  ]
};

export function getMascotMessage(context: MessageContext): string {
  const { emotion, streak = 0, level = 1 } = context;
  const emotionMessages = messages[emotion];

  if (streak >= 10 && emotion === 'proud') {
    return "Odogwu! With a streak like that, you're unstoppable!";
  }

  if (level >= 5 && emotion === 'celebrating') {
    return "Level " + level + "! The wise owl sees your mastery!";
  }

  const randomIndex = Math.floor(Math.random() * emotionMessages.length);
  return emotionMessages[randomIndex];
}
