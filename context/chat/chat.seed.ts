import { Chat, Message } from "./chat.types";

export const seedChats: Chat[] = [
  {
    id: "1",
    title: "Health tips for winter",
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: "2",
    title: "Workout & diet plan",
    createdAt: Date.now() - 1000 * 60 * 60 * 12,
  },
  {
    id: "3",
    title: "Mental health advice",
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
  },
];

export const seedMessages: Record<string, Message[]> = {
  "1": [
    {
      id: "m1",
      chatId: "1",
      role: "user",
      content: "Give me health tips for winter",
      createdAt: Date.now() - 1000 * 60 * 60 * 23,
    },
    {
      id: "m2",
      chatId: "1",
      role: "assistant",
      content:
        "During winter, focus on boosting immunity by eating seasonal fruits, staying hydrated, and maintaining light daily exercise.",
      createdAt: Date.now() - 1000 * 60 * 60 * 23 + 5000,
    },
    {
      id: "m3",
      chatId: "1",
      role: "user",
      content: "Which foods are best for immunity?",
      createdAt: Date.now() - 1000 * 60 * 60 * 22,
    },
    {
      id: "m4",
      chatId: "1",
      role: "assistant",
      content:
        "Citrus fruits, almonds, walnuts, ginger, turmeric, and warm soups are excellent for strengthening immunity in winter.",
      createdAt: Date.now() - 1000 * 60 * 60 * 22 + 4000,
    },
    {
      id: "m5",
      chatId: "1",
      role: "user",
      content: "Should I avoid cold water during winter?",
      createdAt: Date.now() - 1000 * 60 * 60 * 21,
    },
    {
      id: "m6",
      chatId: "1",
      role: "assistant",
      content:
        "If you frequently get sore throat or colds, prefer lukewarm water. Otherwise, normal water is fine as long as you stay hydrated.",
      createdAt: Date.now() - 1000 * 60 * 60 * 21 + 4000,
    },
  ],

  "2": [
    {
      id: "m7",
      chatId: "2",
      role: "user",
      content: "Create a workout and diet plan",
      createdAt: Date.now() - 1000 * 60 * 60 * 11,
    },
    {
      id: "m8",
      chatId: "2",
      role: "assistant",
      content:
        "A balanced plan includes strength training 4 days a week, light cardio on rest days, and a protein-rich diet.",
      createdAt: Date.now() - 1000 * 60 * 60 * 11 + 5000,
    },
    {
      id: "m9",
      chatId: "2",
      role: "user",
      content: "I am a beginner. Is strength training safe?",
      createdAt: Date.now() - 1000 * 60 * 60 * 10,
    },
    {
      id: "m10",
      chatId: "2",
      role: "assistant",
      content:
        "Yes, strength training is safe for beginners if you start with bodyweight exercises and focus on proper form.",
      createdAt: Date.now() - 1000 * 60 * 60 * 10 + 4000,
    },
    {
      id: "m11",
      chatId: "2",
      role: "user",
      content: "What should I eat post-workout?",
      createdAt: Date.now() - 1000 * 60 * 60 * 9,
    },
    {
      id: "m12",
      chatId: "2",
      role: "assistant",
      content:
        "Post-workout meals should include protein and carbs, such as eggs with toast, paneer with rice, or a protein smoothie.",
      createdAt: Date.now() - 1000 * 60 * 60 * 9 + 4000,
    },
  ],

  "3": [
    {
      id: "m13",
      chatId: "3",
      role: "user",
      content: "How can I improve mental health?",
      createdAt: Date.now() - 1000 * 60 * 60 * 1,
    },
    {
      id: "m14",
      chatId: "3",
      role: "assistant",
      content:
        "Improving mental health involves regular exercise, mindfulness, adequate sleep, and open communication.",
      createdAt: Date.now() - 1000 * 60 * 60 * 1 + 5000,
    },
    {
      id: "m15",
      chatId: "3",
      role: "user",
      content: "I often feel stressed at night. What can I do?",
      createdAt: Date.now() - 1000 * 60 * 50,
    },
    {
      id: "m16",
      chatId: "3",
      role: "assistant",
      content:
        "Try reducing screen time before bed, practicing deep breathing, and maintaining a consistent sleep schedule.",
      createdAt: Date.now() - 1000 * 60 * 50 + 4000,
    },
    {
      id: "m17",
      chatId: "3",
      role: "user",
      content: "Does meditation really help?",
      createdAt: Date.now() - 1000 * 60 * 40,
    },
    {
      id: "m18",
      chatId: "3",
      role: "assistant",
      content:
        "Yes, even 10 minutes of daily meditation can reduce stress, improve focus, and help regulate emotions over time.",
      createdAt: Date.now() - 1000 * 60 * 40 + 4000,
    },
  ],
};
