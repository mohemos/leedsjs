import { Router } from "express";
import { joiValidator } from "@ineptai/utils";
import "./event.js";
import * as Controller from "./controller.js";
import validation from "./validation.js";

const route = Router();

route.post("/register", joiValidator(validation.register), Controller.register);
route.post("/login", joiValidator(validation.login), Controller.login);
route.patch("/update", joiValidator(validation.update), Controller.update);
route.post(
  "/verify-email",
  joiValidator(validation.verifyEmail),
  Controller.verifyEmail
);

export default route;
