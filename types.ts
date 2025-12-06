
export interface VocabItem {
  id: string;
  word: string;
  translation: string;
  image: string;
  color: string;
}

export interface SentenceItem {
  id: string;
  speaker: 'Teacher' | 'Student';
  text: string;
  translation?: string;
  avatar: string;
}

export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  colorTheme: 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'orange' | 'pink';
  vocab: VocabItem[];
  sentences: SentenceItem[];
}

export enum ViewMode {
  HOME = 'HOME',
  TOPIC_MENU = 'TOPIC_MENU',
  VOCABULARY = 'VOCABULARY',
  SENTENCES = 'SENTENCES',
  EXERCISES_MENU = 'EXERCISES_MENU',
  LIVE_PRACTICE = 'LIVE_PRACTICE',
  LISTEN_FILL_GAME = 'LISTEN_FILL_GAME',
  MATCHING_GAME = 'MATCHING_GAME',
  PRONUNCIATION_GAME = 'PRONUNCIATION_GAME'
}

export enum ExerciseType {
  PRONUNCIATION = 'PRONUNCIATION',
  LISTEN_FILL = 'LISTEN_FILL',
  MATCHING = 'MATCHING',
  UNSCRAMBLE = 'UNSCRAMBLE',
  READING = 'READING'
}
