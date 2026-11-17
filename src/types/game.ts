export interface Game {
  id: number;
  slug: string;
  name: string;
  released: string;
  updated: string;
  background_image: string;
  platforms: string[];
}
export interface UserGame extends Game {
  personalRating: number;
  display_order: number;
}