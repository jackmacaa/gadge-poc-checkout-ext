import { GadgPocCheckoutExtClient } from "@gadget-client/gadg-poc-checkout-ext";
import { Provider, useGadget } from "@gadgetinc/shopify-extensions/react";
import {
  BlockStack,
  Divider,
  Heading,
  reactExtension,
  useApi,
} from "@shopify/ui-extensions-react/checkout";
import { useGlobalAction } from "@gadgetinc/react";
import { useEffect } from "react";

// initialize a new Client for your Gadget API
const client = new GadgPocCheckoutExtClient();

export default reactExtension("purchase.checkout.block.render", () => (
  <GadgetExtension />
));

// component to set up the Provider with the sessionToken from Shopify
function GadgetExtension() {
  console.log("GadgetExtension component started");
  const { sessionToken } = useApi();
  console.log("sessionToken obtained:", sessionToken ? "present" : "missing");

  return (
    <Provider api={client} sessionToken={sessionToken}>
      <Extension />
    </Provider>
  );
}

function Extension() {
  console.log("Extension component started");

  try {
    const { api } = useGadget<typeof client>();
    console.log("useGadget hook completed, api:", api);

    const [, getOffer] = useGlobalAction(api.recommendProduct);
    console.log("useGlobalAction hook completed");

    useEffect(() => {
      console.log("useEffect running");
      const fetchOffer = async () => {
        console.log("Calling getOffer...");
        await getOffer({ productIds: ["ssss"] });
        console.log("getOffer completed");
      };

      fetchOffer()
        // make sure to catch any error
        .catch((error) => {
          console.error("Error in fetchOffer:", error);
        });
    }, []);

    return (
      <BlockStack spacing="loose">
        <Divider />
        <Heading level={2}>GADGET CHECKOUT EXTENSION</Heading>
      </BlockStack>
    );
  } catch (error) {
    console.error("Error in Extension component:", error);
    return (
      <BlockStack spacing="loose">
        <Heading level={2}>Error loading extension</Heading>
      </BlockStack>
    );
  }
}
