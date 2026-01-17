import { Schema, model } from "mongoose";
import bcrypt from "bcryptjs";
import { UserInt, USER_STATUS } from "./type.js";

const { hashSync, compare } = bcrypt;

const User = new Schema<UserInt>(
  {
    firstname: { type: String, required: true },
    surname: { type: String },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true, parse: true },
    status: {
      type: String,
      enum: Object.values(USER_STATUS),
      default: USER_STATUS.PENDING,
    },
    buyerProfileId: { type: Schema.Types.ObjectId, ref: "buyerProfile" },
    payerProfileId: { type: Schema.Types.ObjectId, ref: "payerProfile" },
  },
  {
    timestamps: true,
    collection: "users",
    collation: {
      locale: "en",
      strength: 1,
      caseLevel: true,
      numericOrdering: true,
    },
  }
);

User.pre("save", function (next) {
  if (this.isModified("password"))
    this.password = this.hashPassword(this.password);

  return next();
});

User.methods = {
  hashPassword(password) {
    return hashSync(password);
  },

  async isCorrectPassword(password) {
    return await compare(password, this.password);
  },
};

export default model("user", User);
