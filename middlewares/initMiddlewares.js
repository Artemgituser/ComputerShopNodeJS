import bodyParser from "body-parser";
import express from "express";
import { create } from "express-handlebars";
import { initApp, port, app } from "../initApp.js";
import errorHandler from "./errorHandler.js";

function initMiddlewares() {
  app.use(bodyParser.urlencoded({ extended: true }));
  app.use(express.static("./public"));
  app.use(express.json({ limit: "10mb" }));
}

function initErrorMiddleware() {
  app.use(errorHandler);
}

export { initMiddlewares, initErrorMiddleware };
