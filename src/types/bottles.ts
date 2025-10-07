export type BottleType = {
  id: number;
  name: string;
  country: string;
  description: string;
  categories: string[];
  avgRating: number;
  imageUrl: string;
  comments: {
    id: number;
    comment: string;
    userId: number;
    user: {
      pseudo: string;
      avatar?: string;
    };
  }[];
};
