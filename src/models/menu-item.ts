// MenuItem from the class diagram in docs/uml/.

export type Category = 'Mains' | 'Soups' | 'Salads' | 'Samsa & bread' | 'Drinks';

// The order in which categories are shown on the Menu screen.
export const CATEGORIES: Category[] = ['Mains', 'Soups', 'Salads', 'Samsa & bread', 'Drinks'];

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  price: number; // whole UZS
  prepMinutes: number; // how long the kitchen needs to cook it
  ingredients: string; // main ingredients, shown in the menu list
  description: string;
  emoji: string; // stands in for a photo until real photos arrive
};
