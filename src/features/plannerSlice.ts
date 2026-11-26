import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { PlannerState } from "../types";

const initialState: PlannerState = {
  selectedVenues: [],
  selectedAddons: [],
  selectedMeals: [],
  guestCount: 0,
  showModal: false,
};

const plannerSlice = createSlice({
  name: "planner",
  initialState,
  reducers: {
    setVenueQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const { id, quantity } = action.payload;
      const existing = state.selectedVenues.find(v => v.id === id);
      if (quantity <= 0) {
        state.selectedVenues = state.selectedVenues.filter(v => v.id !== id);
      } else if (existing) {
        existing.quantity = quantity;
      } else {
        state.selectedVenues.push({ id, quantity });
      }
    },
    setAddonQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const { id, quantity } = action.payload;
      const existing = state.selectedAddons.find(a => a.id === id);
      if (quantity <= 0) {
        state.selectedAddons = state.selectedAddons.filter(a => a.id !== id);
      } else if (existing) {
        existing.quantity = quantity;
      } else {
        state.selectedAddons.push({ id, quantity });
      }
    },
    toggleMeal: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.selectedMeals.includes(id)) {
        state.selectedMeals = state.selectedMeals.filter(m => m !== id);
      } else {
        state.selectedMeals.push(id);
      }
    },
    setGuestCount: (state, action: PayloadAction<number>) => {
      state.guestCount = action.payload;
    },
    toggleModal: (state) => {
      state.showModal = !state.showModal;
    },
  },
});

export const { setVenueQuantity, setAddonQuantity, toggleMeal, setGuestCount, toggleModal } = plannerSlice.actions;
export default plannerSlice.reducer;