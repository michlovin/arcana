import { StrictMode, createElement } from "react";
import { createRoot } from "react-dom/client";
import "./index.scss";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  createElement(StrictMode, null, createElement(App)),
);
