export interface Lesson {
  id: string;
  category: string;
  title: string;
  content: string;
  example?: string;
  image_url?: string;
  difficulty?: number;
  duration_seconds?: number;
}

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  MainTabs: undefined; // This contains Home, Bookmarks, Profile
  Home: undefined; 
  LearningPath: { categoryId: string; categoryName: string };
  LessonView: { lessonId: string; title: string };
  QuizScreen: { lessonId: string };
};

// If you need to type the Bottom Tabs specifically later:
export type BottomTabParamList = {
  Home: undefined;
  Bookmarks: undefined;
  Profile: undefined;
};