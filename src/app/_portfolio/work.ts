export const github = "https://github.com/Emjaay20";
export const nexusDomain = "nexus-integration.aetherhost.app";

export type Product = {
  name: string;
  domain: string;
  repo?: string;
  category: string;
  tech: string[];
  description: string;
  problem: string;
  decision: string;
  layers?: [string, string][];
  assistant?: {
    store: string;
    name: string;
    request: string;
    summary: string;
    title: string;
    steps: [string, string][];
  };
  showcase?: {
    cover: string;
    feature: string;
    label: string;
    path: string;
    title: string;
    detail: string;
    colour: string;
  };
};

export const products: Product[] = [
  {
    name: "AetherHost",
    showcase: {
      cover: "aetherhost",
      feature: "hosting-docs",
      label: "Architecture",
      path: "/docs",
      colour: "#d7dbda",
      title: "How do you ship an update without interrupting visitors?",
      detail:
        "I configured Traefik to send traffic to a new container only after it passes a health check. If the check fails, the current version keeps serving visitors.",
    },
    repo: "AetherHost",
    domain: "aetherhost.app",
    category: "Cloud hosting",
    description:
      "A single console for agencies to deploy client sites, manage domains and follow live build logs.",
    tech: ["NestJS", "Go", "Rust", "Docker"],
    problem:
      "An agency can have a WordPress site, a Python service and a Node.js app for the same client. Each needs a build process, a domain and a safe way to deploy changes.",
    decision:
      "I separated the account and deployment APIs from the build workers. The next container has to pass a health check before Traefik routes traffic to it. That takes more capacity during a rollout, but keeps the existing version available while the new one starts.",
    layers: [
      [
        "Control plane",
        "NestJS coordinates projects and permissions. PostgreSQL keeps quota checks and usage updates in one transaction.",
      ],
      [
        "Build workers",
        "Go workers build and start containers with Docker, then check that each new service responds.",
      ],
      [
        "Edge routing",
        "Traefik directs traffic to healthy containers. Rust services handle traffic metering and stream logs to the console.",
      ],
    ],
  },
  {
    name: "Abhieze Living & Work",
    showcase: {
      cover: "abhiezelimited.com",
      feature: "planner",
      label: "Room planner",
      path: "/spatial",
      colour: "#e8decd",
      title: "How can a shopper tell if a sofa will fit?",
      detail:
        "I mapped catalogue dimensions onto a 50 cm grid. Shoppers can move furniture around a floor plan, then use a phone to preview a piece at full scale.",
    },
    layers: [
      [
        "Catalogue",
        "The Next.js storefront reads furniture details from WooCommerce, including the measurements shoppers need for planning.",
      ],
      [
        "Room planner",
        "A 50 cm grid gives the furniture and the room a common scale. Change the room dimensions or move a piece to check the space around it.",
      ],
      [
        "Phone preview",
        "On a compatible phone, shoppers can place a supported piece in their space at full scale. The floor plan also works on a desktop.",
      ],
    ],
    domain: "abhiezelimited.com",
    category: "Spatial commerce",
    description:
      "A furniture storefront where shoppers can check how a piece fits their room before ordering.",
    tech: ["Next.js", "WooCommerce", "WebAR", "Catalogue RAG"],
    assistant: {
      store: "Abhieze",
      name: "Abhieze Store Advisor",
      request: "Which chairs can I preview in my office before I order?",
      title: "Retrieval-augmented generation (RAG)",
      summary:
        "I give the model a snapshot of the WooCommerce catalogue. The server selects the product cards separately, so the store controls the prices and links a shopper can click.",
      steps: [
        ["Retrieve.", "I read up to 40 catalogue entries with prices, stock and 3D preview support."],
        [
          "Generate.",
          "I send those records to a language model through Groq and ask it to recommend only listed items with their exact names and prices.",
        ],
        [
          "Check.",
          "The store builds the cards from product records. For a room preview, it prioritises furniture marked AR-ready.",
        ],
      ],
    },
    problem:
      "A product photo gives a sense of style, but shoppers still need to know whether a sofa fits their living room or a desk leaves enough space in an office.",
    decision:
      "The Next.js storefront reads product data from WooCommerce. The catalogue connects to a room planner and a true-scale AR preview on supported phones. A separate quote path lets office buyers enquire about a whole fit-out while individual shoppers can go straight to the cart.",
  },
  {
    name: "Elvara Skinlane",
    showcase: {
      cover: "elvaraskinlane.ng",
      feature: "sunscreen",
      label: "Product filters",
      path: "/category/sunscreen",
      colour: "#ebd8da",
      title: "How do shoppers find a product without knowing its name?",
      detail:
        "I gave collections their own URLs and combined search with brand and concern filters. A customer can go straight to sunscreen, then narrow the selection.",
    },
    layers: [
      [
        "Find a category",
        "The sunscreen collection has its own address. Shoppers can open it directly or return to it from a saved link.",
      ],
      [
        "Filter results",
        "Brand and skin concern filters sit alongside search. A visitor can start with a broad category and narrow it without leaving the shop.",
      ],
      [
        "Share a product",
        "Each item has a product page with its own URL, so a shopper can share a specific item without asking someone to recreate the search.",
      ],
    ],
    domain: "elvaraskinlane.ng",
    category: "Beauty retail",
    description: "A beauty store that lets shoppers find products by brand, category or skin concern.",
    tech: ["E-commerce", "Product search", "AI consultant"],
    assistant: {
      store: "Elvara",
      name: "Elvara Consultant",
      request: "I have dry skin. Where do I start with a routine?",
      title: "Product discovery by skin concern",
      summary:
        "I gave the store consultant two ways to start a conversation. Shoppers can describe their skin in their own words or choose a concern, then explore matching formulas.",
      steps: [
        [
          "Ask.",
          "A shopper can type a question or choose a starting point such as dry skin or dark spots.",
        ],
        ["Narrow.", "I use the concern to guide the shopper towards matching formulas in Elvara’s range."],
        [
          "Explore.",
          "Shoppers can follow up about a routine or compare the suggested products by brand and category.",
        ],
      ],
    },
    problem:
      "Someone restocking a favourite cleanser knows exactly what to search for. A first-time visitor may only know the skin concern they want to address.",
    decision:
      "The storefront gives both shoppers a starting point. They can browse brands, explore product categories or start from a concern. Search stays available across the catalogue for people who already know the product name.",
  },
  {
    name: "Gadgets Garden",
    repo: "Gadget-Garden",
    category: "Laptop retail",
    domain: "gadgetsgarden.aetherhost.app",
    description:
      "A laptop shop in Ikeja where customers can compare specifications and choose the exact unit they want.",
    tech: ["Next.js", "TypeScript", "AI assistant", "Laravel"],
    assistant: {
      store: "Gadgets Garden",
      name: "GG Assistant",
      request: "What can I get for ₦500,000 with 16 GB of RAM?",
      title: "Matching a request to individual laptops",
      summary:
        "I translate the request into stock filters, then fetch the actual laptops available for each model. If the Node.js service times out, Laravel can still recommend units.",
      steps: [
        ["Parse.", "I extract the budget, minimum RAM and intended use from the question."],
        [
          "Look up stock.",
          "The assistant fetches unit details for up to five models and skips unavailable laptops.",
        ],
        [
          "Handle failure.",
          "I give the Node.js service 3.5 seconds to respond. If it fails, a Laravel matcher takes over.",
        ],
      ],
    },
    showcase: {
      cover: "garden",
      feature: "laptops",
      label: "Laptop catalogue",
      path: "/shop?category=gaming",
      colour: "#d6e4db",
      title: "What if two shoppers choose the same laptop?",
      detail:
        "I track stock by individual laptop. The cart checks the current price and stock again when it opens, so shoppers can spot a sold unit before checkout.",
    },
    problem:
      "Two laptops with the same model name can differ in battery health, condition and price. A model number alone cannot tell a buyer which machine will arrive.",
    decision:
      "I kept product comparisons separate from the purchase. Shoppers can compare models, then pick an individual laptop. The storefront sends the cart back to the server to validate current stock and prices.",
    layers: [
      [
        "Search",
        "The shop keeps its filters in the URL. One link can reopen a list of gaming laptops with the same selection.",
      ],
      [
        "Compare",
        "The comparison view brings specifications, condition and warranty together so customers can weigh differences side by side.",
      ],
      [
        "Recheck stock",
        "The cart requests a fresh quote from the store before checkout. A unit that sold while the shopper was away can be flagged.",
      ],
    ],
  },
  {
    name: "Nexus Integration",
    repo: "Nexus-Integration",
    domain: nexusDomain,
    category: "Electronics sourcing",
    description:
      "Compare suppliers for a list of electronic parts and see why one option fits a project better.",
    problem:
      "While sourcing parts for my postgraduate research, I had to compare prices, availability and delivery costs across different suppliers. A low unit price could hide a costly shipment.",
    decision:
      "I built a pipeline that collects distributor offers in parallel, then scores parts in Rust. The interface shows the evidence behind each suggestion so a buyer can check the recommendation.",
    tech: ["Rust", "Go", "Next.js"],
    layers: [
      ["Parts list", "Start with a bill of materials, the list of parts and quantities the project needs."],
      [
        "Suppliers",
        "Go workers fetch offers from distributors in parallel. Each offer keeps its supplier details for comparison.",
      ],
      [
        "Decision",
        "The Rust service weighs part identity, cost and supporting evidence. The buyer can inspect the reasons for a recommendation.",
      ],
    ],
  },
  {
    name: "SmartCrawl",
    repo: "Smart-Crawler-II",
    domain: "smart-crawler.aetherhost.app",
    category: "Developer tools",
    description:
      "A web extraction tool that turns public pages into clean Markdown and structured JSON for developers.",
    tech: ["TypeScript", "Readability", "SQLite"],
    problem:
      "A browser is expensive to start for every URL. On a small hosting instance it can consume much of the memory before any content has been extracted.",
    decision:
      "SmartCrawl fetches HTML first and uses Readability to extract the article. SQLite keeps track of jobs between requests. The lightweight hosted version leaves out the browser, so some JavaScript-only sites need a separate Playwright-enabled deployment.",
  },
  {
    name: "FlowMeet",
    repo: "Flowmeet",
    domain: "flowmeet.aetherhost.app",
    category: "Sales automation",
    description:
      "A lead routing prototype that researches a company, qualifies an enquiry and finds the right sales team.",
    tech: ["Next.js", "Rust", "Go", "Python"],
    problem:
      "A sales team needs to test a routing rule without contacting a real lead or putting a meeting on someone’s calendar.",
    decision:
      "The read-only preview collects signals from an allowed company page with Rust, evaluates routing rules in Go and retrieves supporting documentation in Python. A Next.js gateway lets the same workflow run directly or through n8n.",
  },
];
