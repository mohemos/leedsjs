import {
  RegisterFunc,
  USER_STATUS,
  UpdateAccountFunc,
  VerifyEmailFunc,
} from "./type.js";
import User from "./model.js";
import { ResponseInt } from "../../utils/type.js";
import { AuthenticationError, ExistsError } from "@ineptai/utils";
import {
  ERROR_CODES,
  generateOtp,
  addAuthToken,
  validateOtp,
  sendOtp,
  formatUser,
  services,
  updateServiceProfileId,
} from "./utils.js";
import { kafka } from "../../utils/index.js";
import { EVENTS } from "../../utils/constants.js";

export const register: RegisterFunc = async (fields) => {
  const { email } = fields;

  let user = (await User.findOne({ email })) as any;

  if (user)
    throw new ExistsError(
      `${email} already taken. Kindly try using a different email address`,
      ERROR_CODES[210]
    );

  user = (await User.create(fields)).toJSON();

  const otp = await generateOtp(email);

  await sendOtp({ otp, firstName: user.firstname, email });

  const payerProfile = await services.payment.createPayerProfile({
    firstName: user.firstname,
    surname: user.surname,
    email: user.email,
    userId: user._id,
  });

  const buyerProfile = await services.order.buyerProfile.create({
    firstName: user.firstname,
    surname: user.surname,
    email: user.email,
    userId: user._id,
  });

  await updateServiceProfileId(user._id, {
    buyerProfileId: buyerProfile._id,
    payerProfileId: payerProfile._id,
  });

  return {
    message:
      "Registration successful, kindly check your email for verification code",
    success: true,
    data: formatUser(user),
  };
};

export const eventRegistration: RegisterFunc = async (fields) => {
  const { email } = fields;

  let user = (await User.findOne({ email })) as any;

  if (user)
    throw new ExistsError(
      `${email} already taken. Kindly try using a different email address`,
      ERROR_CODES[210]
    );

  user = (await User.create(fields)).toJSON();

  const otp = await generateOtp(email);

  await kafka.publish({
    topic: EVENTS.USER_CREATED,
    message: {
      otp,
      ...user,
    },
  });

  return {
    message:
      "Registration successful, kindly check your email for verification code",
    success: true,
    data: formatUser(user),
  };
};

export const login = async ({ email, password }): Promise<ResponseInt> => {
  let user = await User.findOne({ email });

  const message = "Email or password not correct";
  if (!user) throw new AuthenticationError(message, ERROR_CODES[213]);

  if (!(await user.isCorrectPassword(password)))
    throw new AuthenticationError(message, ERROR_CODES[214]);

  if (user.status !== USER_STATUS.ACTIVE)
    throw new AuthenticationError(
      "Kindly activate your account to continue",
      ERROR_CODES[215]
    );

  const data = await addAuthToken(user.toJSON());

  return {
    success: true,
    message: `Welcome ${user.firstname}`,
    data,
  };
};

export const verifyEmail: VerifyEmailFunc = async ({ otp, email }) => {
  await validateOtp(email, otp);

  let user = await User.exists({ email }).lean();
  if (!user)
    throw new AuthenticationError("User account not found", ERROR_CODES[219]);

  user = await User.findOneAndUpdate(
    { _id: user._id },
    { $set: { status: USER_STATUS.ACTIVE } },
    { returnOriginal: false }
  );

  return {
    success: true,
    message: "Email address verified successfully!",
    data: {},
  };
};

export const update: UpdateAccountFunc = async (_id, body) => {
  const user = await User.findOneAndUpdate(
    { _id },
    {
      $set: body,
    },
    { new: true }
  ).lean();

  return {
    success: true,
    message: "Account details updated successfully!",
    data: formatUser(user),
  };
};
