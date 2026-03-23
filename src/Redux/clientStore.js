import { createStore } from "redux";
import { reducer } from "./Reducers/reducer";
import { applyMiddleware } from "redux";
import logger from "redux-logger";

export const ClientStore = createStore(reducer,applyMiddleware(logger));
