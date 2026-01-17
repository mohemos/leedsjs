import Joi from "joi";

const passwordValidation = Joi.string()
  .regex(/^(?=.*\d)(?=.*[a-z])(?=.*[a-zA-Z]).{6,50}$/)
  .min(6)
  .max(100)
  .required()
  .messages({
    "string.pattern.base":
      "Your password combinations must contain atleast a number, an alphabet, and the length must be between 6 to 50 characters",
  });

export const objectIdValidation = Joi.string().alphanum().length(24);

const headersValidation = {
  schema: Joi.object({
    userid: objectIdValidation.required(),
  }),
  options: {
    allowUnknown: true,
  },
};

const commonFields = {
  firstname: Joi.string().max(30),
  surname: Joi.string().max(30),
  email: Joi.string().email().lowercase(),
};

export default {
  register: {
    body: {
      schema: Joi.object({
        firstname: commonFields.firstname.required(),
        surname: commonFields.surname.optional(),
        email: commonFields.email.required(),
        password: passwordValidation.required(),
      }),
    },
  },
  update: {
    body: {
      schema: Joi.object({
        firstname: commonFields.firstname.optional(),
        surname: commonFields.surname.optional(),
      }),
    },
    headers: headersValidation,
  },
  login: {
    body: {
      schema: Joi.object({
        email: commonFields.email.required().messages({
          "string.email": "Kindly provide a valid email address",
          "string.empty": "Kindly enter your email address to login",
        }),
        password: Joi.string().required().messages({
          "string.empty": "Kindly enter your password to login",
        }),
      }),
    },
  },
  verifyEmail: {
    body: {
      schema: Joi.object({
        otp: Joi.number().required(),
        email: Joi.string().email().required(),
      }),
    },
  },
};
