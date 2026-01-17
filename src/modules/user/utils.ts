import {
  AuthenticationError,
  NOTIFICATION_PURPOSE,
  rand,
  request,
} from "@ineptai/utils";
import { encodeJwt, redis } from "../../utils/index.js";
import { GenerateOtpFunc, OTP_PURPOSE, ValidateOtpFunc } from "./type.js";
import User from "./model.js";

export const services = {
  order: {
    buyerProfile: {
      create: async (fields) => {
        const userProfile: any = await request.post({
          url: `${process.env.ORDER_SERVICE_URL}/buyer-profile`,
          data: fields,
        });
        return userProfile;
      },
      get: async (id) => {
        const buyerProfile: any = await request.get({
          url: `${process.env.ORDER_SERVICE_URL}/buyer-profile/${id}`,
        });
        return buyerProfile;
      },
      update: async (id, fields) => {
        const buyerProfile: any = await request.patch({
          url: `${process.env.ORDER_SERVICE_URL}/buyer-profile/${id}`,
          data: fields,
        });
        return buyerProfile;
      },
    },
  },
  payment: {
    createPayerProfile: async (fields) => {
      const profile: any = await request.post({
        url: `${process.env.PAYMENT_SERVICE_URL}/payer`,
        data: fields,
      });
      return profile;
    },
  },
};

export const addAuthToken = async (userData) => {
  const token = await encodeJwt({
    data: { ...userData },
    duration: process.env.JWT_TOKEN_VALIDITY as string,
    secretKey: process.env.APP_KEY as string,
  });

  userData.token = token;

  delete userData.password;
  delete userData.buyerProfileId;
  delete userData.payerProfileId;

  return userData;
};

export const formatUser = (user) => {
  const { password, __v, ...rest } = user;
  return rest;
};

export const generateOtp: GenerateOtpFunc = async (key) => {
  const cacheKey = `OTP::${key}`;
  const otp = rand(100000, 999999);
  await redis.setEx(cacheKey, otp, 10, "Minute");
  return otp;
};

export const validateOtp: ValidateOtpFunc = async (key, suppliedOtp) => {
  const cacheKey = `OTP::${key}`;
  const otp = await redis.get(cacheKey);

  if (!otp || Number(otp) !== Number(suppliedOtp))
    throw new AuthenticationError("Provided OTP not valid");

  await redis.del(cacheKey);
};

export const ERROR_CODES = {
  "210": 210,
  "211": 211,
  "212": 212,
  "213": 213,
  "214": 214,
  "215": 215,
  "216": 216,
  "217": 217,
  "218": 218,
  "219": 219,
  "2110": 2110,
  "2111": 2111,
  "2112": 2112,
  "2113": 2113,
  "2114": 2114,
  "2115": 2115,
};

export const OTP_MESSAGE = {
  [OTP_PURPOSE.CHANGE_EMAIL]: {
    subject: "Inept AI email verification",
    message:
      "You have requested to change your email address, kindly use the OTP below to complete the process",
  },
  [OTP_PURPOSE.AUTHENTICATION]: {
    subject: "Inept AI account authentication",
    message:
      "A critical is about to happen on your account. Kindly use the code below to validate the request.",
  },
};

export const sendOtp = async ({ otp, firstName, email }) => {
  await request.post({
    url: `${process.env.NOTIFICATION_SERVICE_URL}/notification/email`,
    data: {
      purpose: NOTIFICATION_PURPOSE.REGISTRATION,
      to: email,
      variables: {
        otp,
        subject: "LeedsJS account verification",
        firstName,
      },
    },
  });
};

export const updateServiceProfileId = async (userId, userProfileIds) => {
  await User.updateOne(
    { _id: userId },
    {
      $set: userProfileIds,
    }
  );
};
