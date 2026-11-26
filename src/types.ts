export interface Venue {
  id: string;
  name: string;
  capacity: number;
  price: number;
  image: string;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface MealOption {
  id: string;
  name: string;
  pricePerPerson: number;
}

export interface PlannerState {
  selectedVenues: { id: string; quantity: number }[];
  selectedAddons: { id: string; quantity: number }[];
  selectedMeals: string[];
  guestCount: number;
  showModal: boolean;
}