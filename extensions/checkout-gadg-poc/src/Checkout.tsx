import { GadgPocCheckoutExtClient } from "@gadget-client/gadg-poc-checkout-ext";
import { useGlobalAction } from "@gadgetinc/react";
import { Provider, useGadget } from "@gadgetinc/shopify-extensions/react";
import {
  Banner,
  BlockStack,
  Button,
  Divider,
  Heading,
  Image,
  InlineLayout,
  reactExtension,
  SkeletonImage,
  SkeletonText,
  Text,
  useApi,
  useApplyCartLinesChange,
  useCartLines,
} from "@shopify/ui-extensions-react/checkout";
import { useEffect, useState } from "react";

// initialize a new Client for your Gadget API
const client = new GadgPocCheckoutExtClient();

export default reactExtension("purchase.checkout.block.render", () => (
  <GadgetExtension />
));

// component to set up the Provider with the sessionToken from Shopify
function GadgetExtension() {
  const { sessionToken } = useApi();

  return (
    <Provider api={client} sessionToken={sessionToken}>
      <Extension />
    </Provider>
  );
}

function Extension() {
  return (
    <BlockStack spacing="loose">
      <Divider />
      <Heading level={2}>HEYYY You might also like</Heading>
    </BlockStack>
  );
}
