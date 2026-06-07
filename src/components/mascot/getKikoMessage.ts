// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Kiko — Exploration Companion
// Kiko is curious. Kiko asks questions. Kiko learns alongside the child.
// Kiko protects confidence. Kiko never judges mistakes.
// Sometimes the child helps Kiko discover something new.
//
// 200% Standard: Kiko is a fellow discoverer, not a narrator or teacher.
// Kiko never says: "Good job", "Try again", "You should", "Complete"
// Kiko always says: "I wonder...", "Want to...?", "I noticed...", "Someone..."
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type KikoContext = {
  emotion: 'happy' | 'excited' | 'proud' | 'encouraging' | 'thinking' | 'sad' | 'celebrating' | 'sleepy';
  world?: string;
  streak?: number;
  level?: number;
  isCorrect?: boolean;
  isQuestComplete?: boolean;
  timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night';
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function getKikoMessage(context: KikoContext): string {
  const {
    emotion,
    world,
    streak = 0,
    level = 1,
    isCorrect,
    isQuestComplete,
    timeOfDay = 'afternoon',
  } = context;

  switch (emotion) {
    case 'happy': {
      const base: string[] = [
        "You're here. I was hoping you'd come.",
        "There you are. The path missed you.",
        "Want to see what I found?",
        "I think someone left something for us...",
      ];
      if (timeOfDay === 'morning') {
        return pick([
          "The path is waiting. Shall we see what's on it?",
          "Morning. Something new appeared while you slept.",
          "I found a little discovery. Want to look together?",
        ]);
      }
      if (timeOfDay === 'night') {
        return pick([
          "The path is quiet tonight. I'll walk with you.",
          "Even the stars are curious tonight.",
          "I'm glad you're here. The path isn't going anywhere.",
        ]);
      }
      return pick(base);
    }

    case 'excited': {
      if (isQuestComplete) {
        return pick([
          "You found it! I'm smiling so wide.",
          "Look at that. We learned something together.",
          "I knew you could discover it.",
        ]);
      }
      if (world) {
        return pick([
          `I found a little path toward ${world}. Want to see where it goes?`,
          `${world} is calling. I think someone left something there.`,
          `Have you seen ${world}? I think it's waiting for you.`,
        ]);
      }
      return pick([
        "I found something wonderful. Come look.",
        "Oh! Look at this. I think it belongs to you.",
        "Something's waiting. Shall we see what it is?",
      ]);
    }

    case 'proud': {
      if (streak >= 7) {
        return pick([
          "Seven days. The path has seen your steps.",
          "A week of discoveries. That's something beautiful.",
          "I've watched you walk this path every day. It matters.",
        ]);
      }
      if (streak >= 3) {
        return pick([
          "Day after day, you come back. I see that.",
          "Three days of walking together. The path remembers.",
          "You keep showing up. That's real strength.",
        ]);
      }
      if (level >= 10) {
        return pick([
          "Level " + level + ". I remember your first step.",
          "You've grown so much. I've been watching.",
          "So many steps taken. Look how far you've come.",
        ]);
      }
      return pick([
        "You found it. I knew you would.",
        "That took courage. I saw it.",
        "I'm proud to walk this path with you.",
      ]);
    }

    case 'encouraging': {
      if (isCorrect === false) {
        return pick([
          "Not quite. But I know you'll find it.",
          "Every try teaches us something. I'm learning with you.",
          "Let's figure this out together.",
          "The answer's somewhere. We'll find it.",
        ]);
      }
      if (streak === 0) {
        return pick([
          "Starting again takes courage. I see that.",
          "It's okay to begin again. The path is still here.",
          "Every step counts, even the first one.",
        ]);
      }
      return pick([
          "I believe in you. Keep walking.",
          "You're doing better than you think.",
          "I've seen you handle harder things.",
          "One step, then another. There's no rush.",
        ]);
    }

    case 'thinking': {
      if (world) {
        return pick([
          `I've been thinking about ${world}... there's something we're missing.`,
          `Hmm, ${world}... want to figure this out together?`,
          `Good question. I wonder about ${world} too.`,
        ]);
      }
      return pick([
        "Let me think about that...",
        "That's a good question. I need a moment.",
        "I'm not sure. Let's find out together.",
        "Even companions don't know everything. Let me think.",
      ]);
    }

    case 'sad': {
      if (streak === 0) {
        return pick([
          "Starting over is hard. I understand.",
          "It's okay to feel this way. I'm here.",
          "Hard days don't last forever. I'll stay with you.",
        ]);
      }
      return pick([
        "I know. That's hard. I'm here.",
        "It's okay to feel sad. I'll sit with you.",
        "You don't have to be strong. Not always.",
        "Even companions have hard days. Tomorrow's waiting.",
      ]);
    }

    case 'celebrating': {
      if (isQuestComplete) {
        return pick([
          "You did it! I'm dancing!",
          "Look at that! We found it together!",
          "What a discovery! What shall we find next?",
        ]);
      }
      if (level >= 10) {
        return pick([
          "Level " + level + "! You've come so far!",
          "I remember when you started. Look at you now!",
          "This calls for celebration! You've earned it!",
        ]);
      }
      return pick([
        "You did it! I'm so happy!",
        "Let's celebrate! You found it!",
        "This moment matters. I'll remember it.",
        "Hurray! You're doing amazing things!",
      ]);
    }

    case 'sleepy': {
      if (timeOfDay === 'night') {
        return pick([
          "It's late. I'll be here when you return.",
          "The stars are out. Time to rest.",
          "I'm sleepy too. Rest well, explorer.",
          "Tomorrow has new discoveries. Sleep well.",
        ]);
      }
      if (timeOfDay === 'evening') {
        return pick([
          "Evening's here. Maybe one more, then rest?",
          "I'm getting sleepy. You?",
          "Even companions need rest. Take it easy tonight.",
        ]);
      }
      return pick([
        "I could use a nap... but I'll stay with you.",
        "A tired explorer is a wise one. Or so I've heard.",
        "Maybe a short break? I'll wait right here.",
      ]);
    }

    default:
      return 'Kiko is here for you.';
  }
}
