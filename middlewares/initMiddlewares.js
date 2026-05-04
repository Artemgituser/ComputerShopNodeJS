import bodyParser from "body-parser";
import express from "express";
import { create } from "express-handlebars";
import { initApp, port, app } from "../initApp.js";
function initMiddlewares() {
  app.use(bodyParser.urlencoded({ extended: true }));
  app.use(express.static("./public"));
  app.use(bodyParser.json());
}
export { initMiddlewares };
