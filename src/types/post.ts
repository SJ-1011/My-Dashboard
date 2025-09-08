export interface Post {
  id: number;
  created_at: string;
  title: string;
  visible: boolean;
  exercise: boolean;
  study: boolean;
  work: boolean;
  user: number;
}
