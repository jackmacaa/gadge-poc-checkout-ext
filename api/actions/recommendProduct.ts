export const run: ActionRun = async ({ params, api, connections }) => {
  // get passed in product ids
  const { productIds } = params;

  if (!productIds) {
    throw new Error("productIds is required");
  }

  const pIds = productIds.map((productId) => productId.split("/").pop()!);

  // generate an embedding for the contents of the current cart
  let cartContents =
    "This is a list of product titles and descriptions in a shopping cart. I want to find a product that can be recommended based on the similarity to these products: ";
  for (let id of pIds) {
    const product = await api.shopifyProduct.findOne(id, {
      select: { body: true, title: true },
    });
    // get product title and description for each product in cart and add to embedding input
    cartContents += product.body
      ? `${product.title}: ${product.body},`
      : `${product.title},`;
  }

  // use OpenAI to generate embedding for cart
  const response = await connections.openai.embeddings.create({
    input: cartContents,
    model: "text-embedding-3-small",
  });
  const embedding = response.data[0].embedding;

  // find the most closely-related product
  const productToRecommend = await api.shopifyProduct.findFirst({
    select: {
      id: true,
      title: true,
      // get variants from related productVariant model
      variants: {
        edges: {
          node: {
            id: true,
            price: true,
          },
        },
      },
      // get image from featured productMedia record
      featuredMedia: {
        file: {
          image: true,
        },
      },
      // get the currency for the shop
      shop: {
        currency: true,
      },
    },
    // use cosine similarity sort using the cart content embedding to find closest match
    sort: {
      embedding: {
        cosineSimilarityTo: embedding,
      },
    },
    // filter out products that are already in the cart
    filter: {
      id: {
        notIn: pIds,
      },
    },
  });

  // prep payload for response
  const { id, title, featuredMedia, variants, shop } = productToRecommend;
  const currency = shop?.currency;

  // increment offerCount atomically so count is always accurate in db
  await api.internal.shopifyProduct.update(id, {
    _atomics: {
      offerCount: { increment: 1 },
    },
  });

  // return the recommendation to the extension
  return {
    id,
    title,
    imgSrc: (featuredMedia?.file?.image as Record<string, any> | undefined)
      ?.originalSrc,
    variant: variants.edges[0].node,
    currency,
  };
};

// define custom param: an array of product ids
export const params = {
  productIds: {
    type: "array",
    items: {
      type: "string",
    },
  },
};