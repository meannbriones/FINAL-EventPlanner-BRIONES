import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { setAddonQuantity } from "../features/plannerSlice";
import { addons } from "../data";

const AddonsSelection: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const selected = useSelector((state: RootState) => state.planner.selectedAddons);

  const getQuantity = (id: string) => selected.find(a => a.id === id)?.quantity || 0;

  return (
    <div className="section-container">
      <h2 className="section-title">✨ Party Add-ons</h2>
      <div className="grid">
        {addons.map(item => (
          <div key={item.id} className="card">
            <img src={item.image} alt={item.name} className="card-img" />
            <h3>{item.name}</h3>
            <p className="price">₱{item.price.toLocaleString()}</p>
            <div className="qty-controls">
              <button onClick={() => dispatch(setAddonQuantity({ id: item.id, quantity: getQuantity(item.id) - 1 }))}>-</button>
              <span>{getQuantity(item.id)}</span>
              <button onClick={() => dispatch(setAddonQuantity({ id: item.id, quantity: getQuantity(item.id) + 1 }))}>+</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddonsSelection;