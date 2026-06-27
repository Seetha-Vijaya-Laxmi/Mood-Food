export interface Food {
  id: number;
  foodName: string;
  vegetarian: boolean;
  isVegetarian: boolean;
  imageUrl: string;
  instructions: string;
  mood: string;
  reason?: string;
}
