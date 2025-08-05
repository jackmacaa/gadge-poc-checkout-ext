import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyGiftCard" model, go to https://gadg-poc-checkout-ext.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "DataModel-Shopify-GiftCard",
  fields: {},
  shopify: {
    fields: [
      "balance",
      "deactivatedAt",
      "enabled",
      "expiresOn",
      "initialValue",
      "lastCharacters",
      "maskedCode",
      "note",
      "shop",
      "shopifyCreatedAt",
    ],
  },
};
