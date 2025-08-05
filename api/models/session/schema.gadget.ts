import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "session" model, go to https://gadg-poc-checkout-ext.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "PuJFUGuRtTV-",
  fields: {
    roles: {
      type: "roleList",
      default: ["unauthenticated"],
      storageKey: "Dl4nXGKA2YzM",
    },
  },
  shopify: { fields: ["shop", "shopifySID"] },
};
