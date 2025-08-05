import { AutoTable } from "@gadgetinc/react/auto/polaris";
import { Card, Layout, Page } from "@shopify/polaris";
import { api } from "../api";

export default function () {
  return (
    <Page title="Products offered in checkout">
      <Layout>
        <Layout.Section>
          <Card>
            <AutoTable
              model={api.shopifyProduct}
              columns={["title", "offerCount"]}
              initialSort={{ offerCount: "Descending" }}
              actions={[]}
              live
            />
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}