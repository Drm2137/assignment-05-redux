import { combineReducers } from "redux";
import cartReducer from "./cartReducer";
import todoReducer from "./todoReducer";

const rootReducer = combineReducers({
  addCart: cartReducer,
  todo: todoReducer,
});

export default rootReducer;
