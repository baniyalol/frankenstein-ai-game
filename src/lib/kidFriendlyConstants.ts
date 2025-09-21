// Kid-friendly version of all game concepts

export const ROBOT_FRIENDS = {
  sparkles: {
    id: 'sparkles',
    name: 'Sparkles',
    emoji: '✨🤖',
    personality: 'Super smart but sometimes gets confused',
    greeting: "Hi! I'm Sparkles! Want to help me learn?",
    celebrateGood: "WOW! I got it right! You're an awesome teacher! 🎉",
    celebrateBad: "Oops! I made a silly mistake! Can you help me learn better? 😅",
  },
  buddy: {
    id: 'buddy',
    name: 'Buddy',
    emoji: '🤖💙',
    personality: 'Friendly but needs lots of practice',
    greeting: "Hey there! I'm Buddy! Let's play and learn together!",
    celebrateGood: "YES! High five! 🙌 I'm getting better at this!",
    celebrateBad: "Whoopsie! I mixed things up again! Help me try again? 🤔",
  },
  zoomie: {
    id: 'zoomie',
    name: 'Zoomie',
    emoji: '🚀🤖',
    personality: 'Super fast but sometimes too excited',
    greeting: "ZOOM ZOOM! I'm Zoomie! Ready to go FAST? ⚡",
    celebrateGood: "ZOOOOOM! Nailed it! I'm on fire! 🔥",
    celebrateBad: "Zoom... oops! I went too fast and messed up! Slow down time? 🐌",
  },
};

// Replace complex AI terms with kid language
export const KID_TERMS = {
  // Instead of "dataset"
  training_photos: {
    name: "Training Photos",
    description: "Photos that teach your robot friend what things look like",
    icon: "📸",
  },
  
  // Instead of "model complexity"
  robot_smartness: {
    name: "Robot Brain Power",
    description: "How smart you want your robot to be",
    icon: "🧠",
    levels: {
      1: "Super Simple (like a toddler)",
      5: "Pretty Smart (like you!)",
      10: "Genius Level (like Einstein!)",
    },
  },
  
  // Instead of "temperature"
  creativity_dial: {
    name: "Creativity Dial",
    description: "How creative vs careful your robot should be",
    icon: "🎨",
    levels: {
      low: "Super Careful (never takes risks)",
      medium: "Balanced (sometimes creative)",
      high: "Super Creative (lots of wild guesses!)",
    },
  },
  
  // Instead of "features"
  robot_senses: {
    name: "Robot Senses",
    description: "What your robot can notice about things",
    icon: "👀",
    options: [
      { id: 'color', name: 'Color Vision', emoji: '🌈', description: 'Can see different colors' },
      { id: 'age', name: 'Age Detector', emoji: '👶', description: 'Can tell if things are young or old' },
      { id: 'context', name: 'Context Spotter', emoji: '🔍', description: 'Can understand what\'s happening around things' },
      { id: 'background', name: 'Background Spotter', emoji: '🖼️', description: 'Can see what\'s behind things' },
    ],
  },
  
  // Instead of "safety toggle"
  helper_friend: {
    name: "Helper Friend",
    description: "A wise owl friend who double-checks your robot's answers",
    icon: "🦉",
    onMessage: "Hoot! I'll help catch mistakes!",
    offMessage: "Your robot is flying solo!",
  },
};

// Replace error modes with kid-friendly concepts
export const SILLY_MISTAKES = {
  // Instead of "bias"
  playing_favorites: {
    emoji: "😅",
    title: "Playing Favorites!",
    kidExplanation: "Your robot learned to like one thing more than others!",
    analogy: "Like if you only ate pizza for a month, you'd think ALL food should be pizza!",
    fix: "Show your robot more different examples!",
    story: "Your robot saw mostly one type of thing, so now it thinks everything is that type!",
  },
  
  // Instead of "hallucination"
  wild_imagination: {
    emoji: "🌈",
    title: "Wild Imagination!",
    kidExplanation: "Your robot is making up crazy answers!",
    analogy: "Like when you're daydreaming and see a cloud that looks like a dragon!",
    fix: "Turn down the creativity dial to make it more careful!",
    story: "Your robot is being SO creative that it's seeing things that aren't really there!",
  },
  
  // Instead of "overfitting"
  memorizing_answers: {
    emoji: "📝",
    title: "Answer Memorizer!",
    kidExplanation: "Your robot memorized the practice test instead of learning!",
    analogy: "Like memorizing spelling words but not knowing how to spell new words!",
    fix: "Make your robot less smart or give it more practice photos!",
    story: "Your robot is too smart for the simple photos, so it just memorized them!",
  },
  
  // Instead of "underfitting"
  too_simple: {
    emoji: "🤷",
    title: "Robot Needs More Brain Power!",
    kidExplanation: "Your robot isn't smart enough for this challenge!",
    analogy: "Like trying to do high school math when you only know addition!",
    fix: "Give your robot more brain power!",
    story: "This puzzle is too hard for your robot's current brain level!",
  },
  
  // Instead of "noise"
  confusing_photos: {
    emoji: "😵",
    title: "Confusing Photos!",
    kidExplanation: "The practice photos are mixed up and confusing!",
    analogy: "Like trying to learn from a book where half the answers are wrong!",
    fix: "Get cleaner photos or ask your owl friend to help!",
    story: "The photos you showed your robot had too many mistakes in them!",
  },
};

// Missions as fun challenges
export const FUN_CHALLENGES = {
  pet_detective: {
    name: "Pet Detective Challenge",
    emoji: "🕵️‍♀️",
    story: "Help your robot become a pet detective! Can it tell different cats apart?",
    reward: "🏆 Pet Expert Badge",
  },
  homework_helper: {
    name: "Homework Helper Challenge", 
    emoji: "📚",
    story: "Train your robot to be the best homework helper ever!",
    reward: "🏆 Study Buddy Badge",
  },
  book_buddy: {
    name: "Book Buddy Challenge",
    emoji: "📖",
    story: "Your robot wants to recommend the perfect books to kids!",
    reward: "🏆 Librarian Badge",
  },
  weather_wizard: {
    name: "Weather Wizard Challenge",
    emoji: "🌤️",
    story: "Can your robot predict the weather like a wizard?",
    reward: "🏆 Weather Expert Badge",
  },
  emoji_expert: {
    name: "Emoji Expert Challenge",
    emoji: "😊",
    story: "Teach your robot to understand feelings through emojis!",
    reward: "🏆 Emotion Reader Badge",
  },
};

// Progress and rewards
export const REWARDS_SYSTEM = {
  badges: [
    { id: 'first_try', name: 'First Try!', emoji: '🌟', description: 'Built your first robot!' },
    { id: 'mistake_fixer', name: 'Mistake Fixer', emoji: '🔧', description: 'Fixed a robot mistake!' },
    { id: 'perfect_score', name: 'Perfect Score!', emoji: '🏆', description: 'Got 100% on a challenge!' },
    { id: 'helper_user', name: 'Teamwork!', emoji: '🤝', description: 'Used your owl helper friend!' },
    { id: 'experimenter', name: 'Mad Scientist', emoji: '⚗️', description: 'Tried 5 different robot builds!' },
  ],
  
  celebrations: [
    "🎉 AWESOME JOB! 🎉",
    "🌟 YOU'RE A STAR! 🌟", 
    "🚀 TO THE MOON! 🚀",
    "🦄 MAGICAL! 🦄",
    "⚡ SUPER POWERED! ⚡",
  ],
  
  encouragements: [
    "No worries! Even real robots make mistakes! 😊",
    "That's okay! Learning is all about trying again! 💪",
    "Oops! But now you know what to fix! 🔍",
    "Good try! Every mistake teaches us something! 📚",
    "Almost there! You're getting better! 🎯",
  ],
};
