import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { toggleModal } from "../features/plannerSlice";
import { venues, addons, mealOptions } from "../data";

const DetailsModal: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedVenues, selectedAddons, selectedMeals, guestCount, showModal } = useSelector(
    (state: RootState) => state.planner
  );

  if (!showModal) return null;

  const items: { name: string; unitCost: number; quantity: number; totalCost: number }[] = [];

  selectedVenues.forEach(v => {
    const venue = venues.find(x => x.id === v.id);
    if (venue) items.push({ name: venue.name, unitCost: venue.price, quantity: v.quantity, totalCost: venue.price * v.quantity });
  });

  selectedAddons.forEach(a => {
    const addon = addons.find(x => x.id === a.id);
    if (addon) items.push({ name: addon.name, unitCost: addon.price, quantity: a.quantity, totalCost: addon.price * a.quantity });
  });

  selectedMeals.forEach(m => {
    const meal = mealOptions.find(x => x.id === m);
    if (meal) items.push({ name: `${meal.name} (${guestCount} pax)`, unitCost: meal.pricePerPerson * guestCount, quantity: 1, totalCost: meal.pricePerPerson * guestCount });
  });

  const grandTotal = items.reduce((sum, i) => sum + i.totalCost, 0);

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>🎀 Total Cost Summary</h2>
        <h3>Total: ₱{grandTotal.toLocaleString()}</h3>
        <table className="summary-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Unit Cost</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan={4} className="empty-text">No items selected yet</td></tr>
            ) : items.map((item, i) => (
              <tr key={i}>
                <td>{item.name}</td>
                <td>₱{item.unitCost.toLocaleString()}</td>
                <td>{item.quantity}</td>
                <td>₱{item.totalCost.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="btn-primary" onClick={() => dispatch(toggleModal())}>Close</button>
      </div>
    </div>
  );
};

export default DetailsModal;