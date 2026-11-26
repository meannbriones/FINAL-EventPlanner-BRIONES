import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { toggleMeal, setGuestCount } from "../features/plannerSlice";
import { mealOptions } from "../data";

const MealsSelection: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedMeals, guestCount } = useSelector((state: RootState) => state.planner);

  const totalFoodCost = selectedMeals.reduce((sum, id) => {
    const meal = mealOptions.find(m => m.id === id);
    return sum + (meal ? meal.pricePerPerson * guestCount : 0);
  }, 0);

  return (
    <div className="section-container">
      <h2 className="section-title">🍽️ Food & Drinks</h2>
      <div className="meal-card">
        <label className="guest-label">Number of People:</label>
        <input
          type="number"
          value={guestCount || ""}
          onChange={(e) => dispatch(setGuestCount(Number(e.target.value)))}
          className="guest-input"
          min="0"
          placeholder="Enter guests"
        />
        <div className="meal-options">
          {mealOptions.map(meal => (
            <label key={meal.id} className="meal-option">
              <input
                type="checkbox"
                checked={selectedMeals.includes(meal.id)}
                onChange={() => dispatch(toggleMeal(meal.id))}
              />
              {meal.name} — ₱{meal.pricePerPerson}/person
            </label>
          ))}
        </div>
        <h3 className="food-total">Total Food Cost: ₱{totalFoodCost.toLocaleString()}</h3>
      </div>
    </div>
  );
};

export default MealsSelection;