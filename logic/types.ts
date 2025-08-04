export type Game = {
  id: string; // uuid
  title: string;
  platforms: string[]; // ['PC', 'PS5']
  releaseDate: Date;
  imageUrl?: string;
  notes?: string;
  createdAt: Date;
};
