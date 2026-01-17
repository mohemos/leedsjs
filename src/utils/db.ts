import mongoose from "mongoose";
import { connect } from "mongoose";

mongoose.set("strictPopulate", false);

export default async () => {
  await connect(process.env.MONGO_DB_URI);

  console.log("===MongoDB Connected");
};
