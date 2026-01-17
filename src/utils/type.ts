import { NextFunction, Response } from "express";

export interface CommonResponseInt {
  success: boolean;
  message: string;
}
export interface ResponseInt extends CommonResponseInt {
  data: any;
}

export declare type Controller = (
  req: any,
  res: Response,
  next: NextFunction
) => Promise<any>;

export declare type RpcController = (
  call: Record<string, any>,
  callback: Function
) => Promise<any>;
