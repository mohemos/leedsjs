import { NextFunction, Request, Response } from "express";
import * as Service from "./service.js";
import { Controller } from "../../utils/type.js";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    res.status(201).json(await Service.eventRegistration(req.body));
  } catch (err) {
    next(err);
  }
};

export const login: Controller = async (req, res, next) => {
  try {
    res.status(200).json(await Service.login(req.body));
  } catch (err) {
    next(err);
  }
};

export const update: Controller = async (req, res, next) => {
  try {
    res.status(200).json(await Service.update(req.headers?.userid, req.body));
  } catch (err) {
    next(err);
  }
};

export const verifyEmail: Controller = async (req, res, next) => {
  try {
    res.status(200).json(await Service.verifyEmail(req.body));
  } catch (err) {
    next(err);
  }
};
