import { create } from "zustand";

type Comment = {
  user: string;
  text: string;
};

type Post = {
  id: number;
  user: string;
  content: string;
  likes: number;
  comments: Comment[];
};

type Story = {
  id: number;
  user: string;
  text: string;
};

type CircleStore = {
  posts: Post[];
  stories: Story[];
  points: Record<string, number>;

  addPost: (post: Post) => void;
  likePost: (id: number, user: string) => void;
  addComment: (id: number, comment: Comment) => void;
  addStory: (story: Story) => void;
};

export const useCircleStore = create<CircleStore>((set) => ({
  posts: [],
  stories: [],
  points: {},

  addPost: (post) =>
    set((state) => {
      const pts = state.points[post.user] || 0;
      return {
        posts: [post, ...state.posts],
        points: { ...state.points, [post.user]: pts + 10 },
      };
    }),

  likePost: (id, user) =>
    set((state) => {
      const pts = state.points[user] || 0;

      return {
        posts: state.posts.map((p) =>
          p.id === id ? { ...p, likes: p.likes + 1 } : p
        ),
        points: { ...state.points, [user]: pts + 2 },
      };
    }),

  addComment: (id, comment) =>
    set((state) => {
      const pts = state.points[comment.user] || 0;

      return {
        posts: state.posts.map((p) =>
          p.id === id
            ? { ...p, comments: [...p.comments, comment] }
            : p
        ),
        points: { ...state.points, [comment.user]: pts + 3 },
      };
    }),

  addStory: (story) =>
    set((state) => ({
      stories: [story, ...state.stories],
    })),
}));