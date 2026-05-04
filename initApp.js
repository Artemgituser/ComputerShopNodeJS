import express from "express";
import { create } from "express-handlebars";

export const app = express();
export const port = 8000;

function initApp() {
  const handlebars = create({
    helpers: {
      isHome: (value) => (value === "home" ? "active" : ""),
      isWhoweare: (value) => (value === "whoweare" ? "active" : ""),
      isContact: (value) => (value === "contact" ? "active" : ""),
      isProducts: (value) => (value === "products" ? "active" : ""),
      ifEquals: (a, b) => (a === b ? "btn-dark text-white" : ""),
      ifEmail: (a, b) => (a === b ? "" : "d-none"),
    },
  });

  app.engine("handlebars", handlebars.engine);
  app.set("view engine", "handlebars");
  app.set("views", "./views");
}
export { initApp };
