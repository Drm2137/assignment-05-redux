// src/redux/reducers/cartReducer.js

const initialState = {
  items: [],
};

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_ITEM":
      // If item exists, increase qty
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, qty: i.qty + 1 }
              : i
          ),
        };
      }

      // Add new item
      return {
        ...state,
        items: [...state.items, { ...action.payload, qty: 1 }],
      };

    case "INCREMENT_QTY":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        ),
      };

    // 🔻 NEW — decrement quantity
    case "DECREMENT_QTY":
      return {
        ...state,
        items: state.items
          .map((i) =>
            i.id === action.payload
              ? { ...i, qty: i.qty - 1 }
              : i
          )
          .filter((i) => i.qty > 0), // remove if qty hits 0
      };

    // 🔻 NEW — remove item entirely
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
}
