// Product detail page content. Only products listed here get a detail page.
//
// EVERYTHING HERE IS MADE UP FOR THE MOCKUP: model names and heights, the
// review breakdown, the reviewers and their quotes. Photos are AI-generated.
// Replace all of it before launch. See TODO_CONTENT.md.

export const DETAILS = {
  "downpour-hoodie": {
    intro:
      "Twelve ounces of brushed fleece with a cotton face. It is the heaviest thing we make and the one people stop taking off. Cut roomy through the body, with a deep hood and a pocket big enough for both hands.",
    gallery: [
      { file: "downpour-hoodie", alt: "Front view of the Downpour Hoodie in Slicker yellow", caption: "Lena is 5′8″ and wears a size M" },
      { file: "downpour-hoodie-4", alt: "Man wearing the Downpour Hoodie in Slicker yellow", caption: "Theo is 6′1″ and wears a size L" },
      { file: "downpour-hoodie-2", alt: "Side view of the Downpour Hoodie with the hood up", caption: "Lena is 5′8″ and wears a size M" },
      { file: "downpour-hoodie-3", alt: "Back view of the Downpour Hoodie", caption: "Lena is 5′8″ and wears a size M" },
      { file: "downpour-hoodie-5", alt: "Close-up of the fleece, cuff and front pocket", caption: "12 oz brushed fleece" },
      { file: "downpour-hoodie-home", alt: "Woman laughing in the Downpour Hoodie in an armchair by a rainy window", caption: "Lena is 5′8″ and wears a size M" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    soldOut: ["XS"],
    sections: [
      {
        title: "Details",
        items: [
          "12 oz (407 GSM) brushed fleece",
          "80% cotton, 20% polyester, with a 100% cotton face",
          "Double-needle stitching at the seams",
          "Rib cuffs and hem with a little stretch",
          "Front pouch pocket with reinforced openings",
        ],
      },
      {
        title: "Fit",
        items: [
          "Relaxed through the body and sleeves",
          "Take your usual size for a roomy fit",
          "Size up once for an oversized look",
        ],
      },
      {
        title: "Care",
        items: ["Machine wash cold with like colours", "Tumble dry low", "Do not bleach or iron"],
      },
      {
        title: "Shipping and returns",
        items: ["Free shipping on orders over $75", "Free returns for 30 days"],
      },
    ],
    pairsWith: ["squall-sweatpant", "thunder-hoodie", "downpour-zip", "forecast-set"],
    breakdown: [
      { stars: 5, count: 2610 },
      { stars: 4, count: 187 },
      { stars: 3, count: 31 },
      { stars: 2, count: 8 },
      { stars: 1, count: 5 },
    ],
    recommend: 98,
    mentioned: ["Weight", "Fit", "Softness", "Colour"],
    summary:
      "Customers talk most about the weight: thicker than they expected and warm without a jacket. Most say it runs roomy and that sizing up gives a properly oversized fit. Several mention that the colour holds after washing.",
    reviews: [
      { name: "Maya R.", when: "2 weeks ago", title: "Heavier than I expected", body: "I own four hoodies that cost twice as much and this is the one I actually wear. It has real weight to it.", size: "M", helpful: 64 },
      { name: "Devon K.", when: "1 month ago", title: "Bought a second one", body: "Got the yellow, went back for Storm a week later. Sized up for the oversized look and it is perfect.", size: "XL", helpful: 41 },
      { name: "Priya S.", when: "1 month ago", title: "Worth it", body: "Warm enough that I stopped turning the heating up on cold wet mornings. The hood is deep and the pocket is huge.", size: "S", helpful: 38 },
      { name: "Sam W.", when: "2 months ago", title: "Finally, one price", body: "Nice to not have to wait for a sale. It is thick, the stitching is clean, and it has not pilled after a dozen washes.", size: "L", helpful: 29 },
      { name: "Alina T.", when: "3 months ago", title: "My rainy day uniform", body: "I work from home and have basically lived in this since October. The yellow makes grey days better.", size: "M", helpful: 22 },
      { name: "Chris O.", when: "3 months ago", title: "Runs roomy", body: "Great hoodie. Took my usual size and it is on the relaxed side, which I like. Go true to size unless you want it big.", size: "L", helpful: 17 },
    ],
  },
};

export const DETAIL_SLUGS = Object.keys(DETAILS);
