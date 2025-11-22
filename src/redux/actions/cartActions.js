// src/redux/actions/cartActions.js

// Add product to cart
export const addItem = (item) => ({
  type: "ADD_ITEM",
  payload: item,
});

// Increase quantity
export const incrementQty = (id) => ({
  type: "INCREMENT_QTY",
  payload: id,
});

// 🔻 Decrease quantity
export const decrementQty = (id) => ({
  type: "DECREMENT_QTY",
  payload: id,
});

// 🔻 Delete item completely
export const removeItem = (id) => ({
  type: "REMOVE_ITEM",
  payload: id,
});

// Clear all items
export const clearCart = () => ({
  type: "CLEAR_CART",
});
