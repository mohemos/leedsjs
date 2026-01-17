import jwt from "jsonwebtoken";
import { v1 as uuidV1, v4 as uuidV4, validate as UUIDValidaton } from "uuid";
import { Redis, Kafka } from "@ineptai/utils";
import fs from "fs";
export const redis = new Redis(process.env.REDIS_URL);

const kafkaConfig: any = {
  clientId: process.env.SERVICE_NAME,
  brokers: [process.env.KAFKA_BROKER],
  ssl: {
    ca: [
      fs.readFileSync(
        "/Users/mohemos/dev/sandbox/leedsjs/gateway/ca.pem",
        "utf-8"
      ),
    ],
  },

  sasl: {
    mechanism: "scram-sha-256",
    username: process.env.KAFKA_USERNAME,
    password: process.env.KAFKA_PASSWORD,
  },
};

export const kafka = new Kafka({
  config: kafkaConfig,
  overrideConfig: true,
});

export const uuid = {
  get: (version?: "v1" | "v4"): string => {
    const uuid = {
      v1: uuidV1(),
      v4: uuidV4(),
    };

    return uuid[version || "v1"];
  },
  isValid: (uuid: string): boolean => UUIDValidaton(uuid),
};

export const encodeJwt = ({
  data,
  secretKey = process.env.APP_KEY,
  duration = "24h",
}: {
  data: any;
  secretKey: string;
  duration: string;
}): Promise<any> => {
  return new Promise((ful, rej) => {
    if (!secretKey) return rej(new Error("Kindly supply secret key"));
    jwt.sign(data, secretKey, { expiresIn: duration }, (err, token) => {
      if (err) rej(err);
      ful(token);
    });
  });
};

export const decodeJwt = (token: string): Promise<any> => {
  token = token.split(" ").pop();
  return new Promise((ful, rej) => {
    jwt.verify(token, process.env.APP_KEY, (err: any, data: any) => {
      if (err) rej(err);
      return ful(data);
    });
  });
};
