import { createRoot } from "react-dom/client";
import "./tw.css";
import HomePage from "./Pages/HomePage";
import ShopPage from "./Pages/ShopPage";
import Contact from "./Layout/Contact";
import TeamPage from "./Pages/TeamPage";
import SignUpPage from "./Pages/SignUpPage";
import { combineReducers } from "redux";
import ProductDetail from "./Layout/ProductDetail";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./Pages/LoginPage";
import { Provider } from "react-redux";
import { ClientStore } from "./Redux/clientStore.js";
const router = createBrowserRouter([
  { path: "/", element: <HomePage className="font-noto"></HomePage> },
  { path: "/shop", element: <ShopPage></ShopPage> },
  { path: "/product", element: <ProductDetail></ProductDetail> },
  { path: "/contact", element: <Contact></Contact> },
  { path: "/team", element: <TeamPage></TeamPage> },
  { path: "/login", element: <LoginPage></LoginPage> },
  { path: "/signup", element: <SignUpPage></SignUpPage> },
]);

createRoot(document.getElementById("root")).render(
  <>
    <Provider store={ClientStore}>
      <RouterProvider router={router} />
    </Provider>
  </>,
);
