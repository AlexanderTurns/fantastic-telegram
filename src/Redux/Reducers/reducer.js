import { ClientReducer } from "./clientReducer";
import { productReducer } from "./productReducer";
import { combineReducers } from "redux";
export const reducer = combineReducers({
    client:ClientReducer,
    product:productReducer,
})