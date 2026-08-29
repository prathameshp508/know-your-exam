export const questions = [
  {
    "id": 1,
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "difficulty": "Medium",
    "question": "Which Article of the Constitution of India guarantees equality before the law?",
    "options": [
      "Article 12",
      "Article 14",
      "Article 16",
      "Article 21"
    ],
    "answer": 1,
    "explanation": "Article 14 provides equality before the law and equal protection of the laws."
  },
  {
    "id": 2,
    "subject": "General Knowledge",
    "topic": "Modern History",
    "difficulty": "Medium",
    "question": "The Non-Cooperation Movement was launched in which year?",
    "options": [
      "1919",
      "1920",
      "1922",
      "1930"
    ],
    "answer": 1,
    "explanation": "The Non-Cooperation Movement was formally launched in 1920."
  },
  {
    "id": 3,
    "subject": "General Knowledge",
    "topic": "Geography",
    "difficulty": "Easy",
    "question": "Which line divides the Earth into Northern and Southern Hemispheres?",
    "options": [
      "Prime Meridian",
      "Tropic of Cancer",
      "Equator",
      "Arctic Circle"
    ],
    "answer": 2,
    "explanation": "The Equator is 0° latitude and divides the Northern and Southern Hemispheres."
  },
  {
    "id": 4,
    "subject": "General Knowledge",
    "topic": "Economy",
    "difficulty": "Medium",
    "question": "Which institution is responsible for monetary policy in India?",
    "options": [
      "SEBI",
      "RBI",
      "NITI Aayog",
      "Finance Commission"
    ],
    "answer": 1,
    "explanation": "The Reserve Bank of India conducts monetary policy."
  },
  {
    "id": 5,
    "subject": "Elementary Mathematics",
    "topic": "Algebra",
    "difficulty": "Easy",
    "question": "If 3x + 5 = 20, what is x?",
    "options": [
      "3",
      "5",
      "7",
      "10"
    ],
    "answer": 1,
    "explanation": "3x = 15, therefore x = 5."
  },
  {
    "id": 6,
    "subject": "Elementary Mathematics",
    "topic": "Arithmetic",
    "difficulty": "Medium",
    "question": "A number is increased by 20% and becomes 240. What was the original number?",
    "options": [
      "180",
      "190",
      "200",
      "220"
    ],
    "answer": 2,
    "explanation": "Original × 1.20 = 240, so the original number is 200."
  },
  {
    "id": 7,
    "subject": "Elementary Mathematics",
    "topic": "Geometry",
    "difficulty": "Medium",
    "question": "What is the sum of the interior angles of a triangle?",
    "options": [
      "90°",
      "180°",
      "270°",
      "360°"
    ],
    "answer": 1,
    "explanation": "The interior angles of a triangle sum to 180°."
  },
  {
    "id": 8,
    "subject": "Elementary Mathematics",
    "topic": "Trigonometry",
    "difficulty": "Medium",
    "question": "What is sin 30°?",
    "options": [
      "1/2",
      "√3/2",
      "1",
      "0"
    ],
    "answer": 0,
    "explanation": "sin 30° = 1/2."
  },
  {
    "id": 9,
    "subject": "English",
    "topic": "Vocabulary",
    "difficulty": "Easy",
    "question": "Choose the word closest in meaning to 'abundant'.",
    "options": [
      "Scarce",
      "Plentiful",
      "Hidden",
      "Ancient"
    ],
    "answer": 1,
    "explanation": "'Abundant' means plentiful."
  },
  {
    "id": 10,
    "subject": "English",
    "topic": "Grammar",
    "difficulty": "Medium",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "He don't know the answer.",
      "He doesn't knows the answer.",
      "He doesn't know the answer.",
      "He not knows the answer."
    ],
    "answer": 2,
    "explanation": "After 'doesn't', the main verb stays in its base form."
  }
] as const;

export const priority = {
  'General Knowledge': [['Indian Polity',92],['Modern History',87],['Geography',72],['Economy',64]],
  'Elementary Mathematics': [['Algebra',83],['Arithmetic',79],['Geometry',71],['Trigonometry',63]],
  English: [['Vocabulary',88],['Grammar',81],['Reading',74],['Usage',68]],
} as const;
