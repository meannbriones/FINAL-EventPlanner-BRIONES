import type { Venue, Addon, MealOption } from "./types";

export const venues: Venue[] = [
  { id: "v1", name: "Birthday Hall", capacity: 100, price: 2500, image: "bdayhall.jpg" },
  { id: "v2", name: "Garden Party", capacity: 80, price: 1800, image: "gardenparty.jpg" },
  { id: "v3", name: "Kids Playroom", capacity: 50, price: 1200, image: "kids.jpg" },
];

export const addons: Addon[] = [
  { id: "a1", name: "Birthday Cake", price: 850, image: "cake.jpg" },
  { id: "a2", name: "Balloons", price: 350, image: "balloons.jpg" },
  { id: "a3", name: "Photographer", price: 1500, image: "photo.jpg" },
  { id: "a4", name: "Party Host", price: 900, image: "host.jpg" },
];

export const mealOptions: MealOption[] = [
  { id: "m1", name: "Snack Box", pricePerPerson: 180 },
  { id: "m2", name: "Lunch Buffet", pricePerPerson: 350 },
  { id: "m3", name: "Dinner Buffet", pricePerPerson: 420 },
  { id: "m4", name: "Drinks & Desserts", pricePerPerson: 120 },
];