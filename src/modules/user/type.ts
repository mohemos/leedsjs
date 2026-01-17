import { Types } from "mongoose";

export enum OTP_CHANNEL {
  EMAIL = "EMAIL",
  PHONE_NUMBER = "PHONE_NUMBER",
}

export enum OTP_PURPOSE {
  CHANGE_EMAIL = "CHANGE_EMAIL",
  AUTHENTICATION = "AUTHENTICATION",
}

export enum USER_STATUS {
  ACTIVE = "ACTIVE",
  PENDING = "PENDING",
  BLOCKED = "BLOCKED",
  DELETED = "DELETED",
}
export interface UserCommonInt {
  firstname: string;
  surname: string;
  password: string;
  email: string;
}

type ObjectIdOrString = string | Types.ObjectId;

export interface UserInt extends UserCommonInt {
  _id: ObjectIdOrString;
  status: USER_STATUS;
  createdAt: Date;
  updatedAt: Date;
  isCorrectPassword: Function;
  getToken: Function;
  hashPassword: Function;
  buyerProfileId: ObjectIdOrString;
  payerProfileId: ObjectIdOrString;
}

interface CommonResponseInt {
  message: string;
  success: boolean;
}

interface ResponseInt extends CommonResponseInt {
  data: UserInt | Record<string, any>;
}

export declare type RegisterFunc = (
  fields: UserCommonInt
) => Promise<ResponseInt>;

export declare type GetUserFunc = (
  id: ObjectIdOrString
) => Promise<ResponseInt>;

export declare type UpdateUserFunc = (
  id: ObjectIdOrString,
  fields: Partial<UserCommonInt>
) => Promise<ResponseInt>;

export declare type DeleteUserFunc = (
  id: ObjectIdOrString
) => Promise<CommonResponseInt>;

export declare type LoginFunc = (fields: {
  email: string;
  password: string;
}) => Promise<ResponseInt>;

export declare type ResetPasswordFunc = (fields: {
  email: string;
  phoneNumber: string;
  otp: number;
  password: string;
}) => Promise<ResponseInt>;

export declare type LogoutFunc = (
  id: ObjectIdOrString
) => Promise<CommonResponseInt>;

export declare type SendEmailOtpFunc = (
  id: string
) => Promise<CommonResponseInt>;

export declare type SendPhoneNumberOtpFunc = (
  id: string
) => Promise<CommonResponseInt>;

export declare type ChangePasswordFunc = (
  _id: string,
  fields: {
    oldPassword: string;
    newPassword: string;
  }
) => Promise<ResponseInt>;

export declare type ChangeEmailFunc = (
  _id: string,
  fields: {
    email: string;
    otp: number;
  }
) => Promise<ResponseInt>;

export declare type ChangePhoneNumberFunc = (
  _id: string,
  fields: {
    phoneNumber: string;
    otp: number;
  }
) => Promise<ResponseInt>;

export declare type UpdateAccountFunc = (
  _id: string,
  fields: UserCommonInt
) => Promise<ResponseInt>;

export declare type SendOtpFunc = (
  _id: string,
  fields: {
    purpose: string;
    phoneNumber?: string;
    email?: string;
  }
) => Promise<CommonResponseInt>;

export declare type GenerateOtpFunc = (key: string) => Promise<number>;
export declare type ValidateOtpFunc = (
  key: string,
  otp: number
) => Promise<void>;

export declare type VerifyEmailFunc = (fields: {
  email: string;
  otp: number;
}) => Promise<CommonResponseInt>;

export declare type UpdatePreferenceFunc = (
  _id: string,
  fields: { interestCategoryIds: string[]; language: string }
) => Promise<ResponseInt>;

export declare type GetPreferenceFunc = (_id: string) => Promise<ResponseInt>;
