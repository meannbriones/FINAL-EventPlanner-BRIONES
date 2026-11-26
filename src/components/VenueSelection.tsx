import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { setVenueQuantity } from "../features/plannerSlice";
import { venues } from "../data";

const VenueSelection: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const selected = useSelector((state: RootState) => state.planner.selectedVenues);

  const getQuantity = (id: string) => selected.find(v => v.id === id)?.quantity || 0;

  return (
    <div className="section-container">
      <h2 className="section-title">🎪 Venue Selection</h2>
      <div className="grid">
        {venues.map(venue => (
          <div key={venue.id} className="card">
            <img src={venue.image} alt={venue.name} className="card-img" />
            <h3>{venue.name}</h3>
            <p>Capacity: {venue.capacity}</p>
            <p className="price">₱{venue.price.toLocaleString()}</p>
            <div className="qty-controls">
              <button onClick={() => dispatch(setVenueQuantity({ id: venue.id, quantity: getQuantity(venue.id) - 1 }))}>-</button>
              <span>{getQuantity(venue.id)}</span>
              <button onClick={() => dispatch(setVenueQuantity({ id: venue.id, quantity: getQuantity(venue.id) + 1 }))}>+</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VenueSelection;