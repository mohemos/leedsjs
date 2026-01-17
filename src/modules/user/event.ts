import { kafka } from "../../utils/index.js";
import { EVENTS } from "../../utils/constants.js";
import { logger } from "@ineptai/utils";
import { updateServiceProfileId } from "./utils.js";

kafka.createConsumer({
  topic: EVENTS.BUYER_PROFILE_CREATED,
  fromBeginning: true,
  cb: async ({ message, getValue }) => {
    try {
      const { _id: buyerProfileId, userId } = getValue(message);
      await updateServiceProfileId(userId, {
        buyerProfileId,
      });
    } catch (error) {
      logger.error(error);
    }
  },
  groupId: `${process.env.SERVICE_NAME}-buyer-profile-created`,
});

kafka.createConsumer({
  topic: EVENTS.PAYER_PROFILE_CREATED,
  fromBeginning: true,
  cb: async ({ message, getValue }) => {
    try {
      const { _id: payerProfileId, userId } = getValue(message);
      await updateServiceProfileId(userId, {
        payerProfileId,
      });
    } catch (error) {
      logger.error(error);
    }
  },
  groupId: `${process.env.SERVICE_NAME}-payer-profile-created`,
});
