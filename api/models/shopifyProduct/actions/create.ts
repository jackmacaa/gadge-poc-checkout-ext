import { applyParams, save, ActionOptions } from "gadget-server";
import { preventCrossShopDataAccess } from "gadget-server/shopify";

export const run: ActionRun = async ({ params, record }) => {
  applyParams(params, record);
  await preventCrossShopDataAccess(params, record);
  await save(record);
};

export const onSuccess: ActionOnSuccess = async ({ record, api }) => {
  // check to see if the product title or description has changed
  if (record.changes("title") || record.changes("body")) {
    // enqueue generateEmbedding action to background action queue
    await api.enqueue(api.shopifyProduct.generateEmbedding, { id: record.id });
  }
};

export const options: ActionOptions = { actionType: "create" };