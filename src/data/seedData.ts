import { Product, Review } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "obsidian-sculpted-chanderi-angrakha",
    title: "The Obsidian Sculpted Chanderi Angrakha",
    subtitle: "Architectural adaptation of the Mughal Angrakha in certified handspun silk",
    category: "kurtas",
    categoryLabel: "Sculpted Kurtas",
    craft: "Chanderi",
    craftLabel: "Zardozi Accent",
    price: 24500,
    edition: "Drop 04 // Monsoon Pret",
    origin: "Chanderi, MP",
    weaveCode: "MP-CHD-2024-918",
    rating: 4.9,
    reviewCount: 34,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBIqWvf-W5n2jrznP6GO3fdUCFMJcG3WXPGbcgL4Jqqg3hvF5uM2B5wQRIHIHnHS8-rmgJAxEgJZnX7ErsVhk58Yl_Lnegjd83Ga_Of8YtS8I1c5U1d96UluoHWrvzsvbkuSi4mVTEwgPlaDvqVfZrrGYqaXHxW6ULYU8djN51diqfFwuaEgVeyMKAth6pFgtQ7y1_2288m1XHnpj93mSUVtt_9dlvgwFoEx7EtGupPCXHcltkj9H5oGg",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDo6KDJV8U0gJOpE0TFX_53rvh7lanjBbIPuLD9l5IftvYFWDBlWbYlTGFmjyhkR66lqkyxDvR_UIGcYAHu1D7U76GXa-MN_EnWxFPEYmxTPNt9XjwJJ5pWc-PMa0ppKzqhgqU1TVrkiKXxSsgGoCS0TbePr_B4VoZwHTgD6Eg0EblPpRZECNgiue8bnZ46yWyJlZawaKrtYA7XJfw14_LS2dijwvflAuaR4nUdYlJFjdXBV2h0dhh-dQ",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC2RqfVe2Zbxmk0AdffF-Pyzx_ehdpZ_9HJJ7eQ4BEgOSXfZkSU7VqsSzd-CLmQvsJIiDSgnWYLtuLr0rqedxbYVMRk4YzNfUy6iqTbVJoDmS31YtWNwi0iJkD5b02m75nHv_l6s37AKum69bt2etq28zYL67y0lIPfxPP233ftL0hNdQYuTN3PPlM4anP9BOtq_OKizuit5I2q3y3gkz97H5mqFHLQaISSyWPU5yU5KTa-TXPxWgWI6Q",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDj3XTf6_S5pGwvw5BgTTeF5N_0CZRflVWyAEn_gPUxBZ3aVbXAmoW19cKBq3WwML7OKByCkCf4KH6gbExf7nnzj_JbQJ8ywJn_T7CLCYEk3PqPw2Adnh6VzHpyfehNyYYRdHXtvdzxAOGTWeZFAROFrJGSEt-c4D2VaV7TMR814vaPSYEbxJ5mQZ-XdkzkOfPDF_UNP8PzPezqRjVyyLkgAmGAhy3pB0CPuxbrlFdGHt8Xs1Ts43inTg"
    ],
    colors: [
      { name: "Obsidian Noir", hex: "#1c1c19" },
      { name: "Kora Raw Ivory", hex: "#f6f3ee" },
      { name: "Terracotta Dust", hex: "#fe9e72" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Bespoke"],
    description: "An architectural adaptation of the Mughal Angrakha in sheer handspun Chanderi silk. Structured pleats and a sharp crossover front are counterbalanced by delicate unbleached cotton lining for fluid, lightweight luxury.",
    provenance: {
      title: "Craft Provenance & Weave",
      text: "Woven in the ancient artisan cluster of Chanderi, Madhya Pradesh. Handcrafted using certified 70/30 Mulberry silk warp and unbleached organic cotton weft, finished with refined micro-dobby patterns.",
      certifiedCraft: "Government Certified GI Craft",
      authCode: "Authenticated Weave Code: MP-CHD-2024-918"
    },
    designNotes: {
      title: "Design & Silhouette Notes",
      text: "An architectural adaptation of the Mughal Angrakha. Featuring a sharp bias-cut crossover panel, structured high-rise shoulder lines, hand-chiseled raw brass interior toggles, and lined in featherweight organic mulmul for year-round breathability."
    },
    careInstructions: {
      title: "Garment Care & Longevity",
      text: "Preserve this heirloom piece via delicate chemical-free dry clean only. Steam iron at low silk temperatures. Always store flat inside the unbleached organic cotton dust bag included with your atelier package."
    },
    completeTheLookIds: ["hammered-brass-choker", "draped-chanderi-pants", "sculpted-terracotta-mule"],
    stock: 14,
    featured: true,
    isNew: true
  },
  {
    id: "ochre-handloom-overlay",
    title: "Ochre Handloom Overlay",
    subtitle: "Relaxed tailored silhouette crafted from handspun wild tussar silk",
    category: "pret",
    categoryLabel: "Handloom Prêt",
    craft: "Maheshwar",
    craftLabel: "Handspun Silk",
    price: 14500,
    edition: "Made to Measure",
    origin: "Maheshwar, MP",
    weaveCode: "MP-MAH-2024-112",
    rating: 4.8,
    reviewCount: 19,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDSm65ckK8NaLVpIVXAnfttNUMJfI0GRIqkhk4GGZM07l3w-Xn9vDMTYZ_R0O4GgRRf6RPTRXHKg7jzVu5qVhZs9u30erD552jPTmVH4kmPApKJuiEvGQNWhGNEf0fto_9Se-vdUHtWNrHZMD6pV2epcCphFEiIU7DyRtNUWVdgiarsNzKz7RIOo2rsdcw734HWdUpwwWpQj8xV-A_ptAhZEP1Nf56CdKuVvcmNHvK8Nrf5sj2fS4nHKA"
    ],
    colors: [
      { name: "Ochre Gold", hex: "#c4883a" },
      { name: "Sand Alabaster", hex: "#f0ede9" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Bespoke"],
    description: "Styled over relaxed ivory raw silk trousers. Warm earthy studio lighting, minimalist gallery setting with textured warm white walls.",
    provenance: {
      title: "Maheshwar Riverbed Weaving",
      text: "Spun along the sacred Narmada banks by multigenerational weavers specializing in reversible gold zari bugdi borders.",
      certifiedCraft: "Maheshwari GI Certification",
      authCode: "MP-MAH-2024-112"
    },
    designNotes: {
      title: "Silhouette & Proportions",
      text: "Dropped shoulders with razor-cut split sleeves, enabling seamless pairing over slips or contemporary separates."
    },
    careInstructions: {
      title: "Care Guidelines",
      text: "Dry clean only. Roll in acid-free muslin paper to protect metallic borders from moisture."
    },
    stock: 8,
    featured: true
  },
  {
    id: "obsidian-draped-sari",
    title: "Obsidian Draped Sari",
    subtitle: "Structured pre-pleated sari with architectural shoulder pallu",
    category: "chanderi",
    categoryLabel: "Raw Chanderi",
    craft: "Varanasi",
    craftLabel: "Pleated Organza",
    price: 28900,
    edition: "Chapter IV",
    origin: "Varanasi, UP",
    weaveCode: "UP-VAR-2024-704",
    rating: 5.0,
    reviewCount: 22,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBQnM0tpa5a_rkGfj9Ahl5EBR1sZU9WUk1HeZdwT7ZoVKR-bdq2ZZNB2jnVCbz0-lOgZFcaXt5hl6lEStUQYYe9lrQKc4PI4Nowxyu3OB9x9DokS9ryXfH2Ao--nIdA2GFPiIP8UcEmExRKgAuC5Nv49Byf_SVSfbvV2Egm4yaXkS6heMeZ9utBRBH7vNZU6JpXQSx59PN9yn6ygQ5p1aFWMwnAnzF8lL7duPpEm3KaGDSu1n1xlru9Sw"
    ],
    colors: [
      { name: "Obsidian Noir", hex: "#1c1c19" },
      { name: "Midnight Charcoal", hex: "#31302d" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Bespoke"],
    description: "Full length luxury fashion sculpted pre-draped sari with architectural pleated shoulder pallu. Posed in an airy modernist sandstone pavilion, soft rim highlights on pure mulberry silk organza.",
    provenance: {
      title: "Ghats of Varanasi Weave",
      text: "Crafted on 80-year-old pit looms in Madanpura, Varanasi using untwisted mulberry silk yarns.",
      certifiedCraft: "Varanasi Silk GI Weave",
      authCode: "UP-VAR-2024-704"
    },
    designNotes: {
      title: "Architectural Drape",
      text: "Pre-stitched pleating with internal waistband and hidden fastenings, securing within 45 seconds."
    },
    careInstructions: {
      title: "Preservation",
      text: "Specialist dry clean. Store suspended on padded wooden hangers."
    },
    stock: 5,
    featured: true,
    isRare: true
  },
  {
    id: "ivory-chanderi-angrakha",
    title: "Ivory Chanderi Angrakha",
    subtitle: "Fine geometric bullion stitch zardozi craft with asymmetrical ties",
    category: "chanderi",
    categoryLabel: "Raw Chanderi",
    craft: "Chanderi",
    craftLabel: "Zardozi Accent",
    price: 22400,
    edition: "Limited [18]",
    origin: "Chanderi, MP",
    weaveCode: "MP-CHD-2024-411",
    rating: 4.9,
    reviewCount: 16,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAso6j8jcWHB8QOFgMzQpBkbBUfF_8nMWWmnzj4jRGoqOulkHkM2AoizytaX8hkd69FPe8VVQR3w89hjLgitF6_INQSEbP4mxMl49bs3T9splKQbChNszJNwdL9Eb9i9Jn0Yv-jj51FgM0PSQxZwLvI2tzHP0knbO_qG80LP-oa-3b9aTqX9AgStBslM9AK27YftQRNLLTm2vNus0kmknKbksuRaTTid5b-v4DkK703hpK_-zdOBnqCFg"
    ],
    colors: [
      { name: "Raw Ivory", hex: "#fcf9f4" },
      { name: "Pale Alabaster", hex: "#ebe8e3" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Bespoke"],
    description: "Delicate Ivory Chanderi Angrakha jacket with asymmetrical ties and fine geometric bullion stitch zardozi craft.",
    provenance: {
      title: "Chanderi Heritage",
      text: "Woven by the Ansari weavers collective with delicate real silver zari and soft mulmul lining.",
      certifiedCraft: "Chanderi Handloom Mark",
      authCode: "MP-CHD-2024-411"
    },
    designNotes: {
      title: "Asymmetric Fastening",
      text: "Side tie-closure with hand-cast brass toggles."
    },
    careInstructions: {
      title: "Dry Clean Only",
      text: "Protect bullion metallic embroidery from moisture and sprays."
    },
    stock: 18,
    featured: true
  },
  {
    id: "neo-bandhani-sculpted-kurta",
    title: "Neo-Bandhani Sculpted Kurta",
    subtitle: "Raw indigo and vermillion terracotta resist-dyed pure tussar tunic",
    category: "bandhani",
    categoryLabel: "Neo-Bandhani",
    craft: "Kutch",
    craftLabel: "Resist Dye",
    price: 18200,
    edition: "Pure Tussar",
    origin: "Kutch, Gujarat",
    weaveCode: "GJ-KUT-2024-302",
    rating: 4.7,
    reviewCount: 11,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtLUfRy9CrG8M9mfo3Vlkf-YglAqCGwa0J90Ff8_DDURv3c2OIv_7l1Q_8Kb3ffThz0kcthdJqeENoAl0Q-d0_O-oPcmskFHXiiw6fBnmXMQThlHzOuK9BPqYsYdK7XCqxC0I9aX3xhLPQ-AlJ3SMnARC7ZiWjwEmfyD_1x0yAy0Gx9EMv7ujbqX7rSG_mXCBqNr2nB_fgKuUCliN0Gn6Wxbe5B4ZKLzR-VoWiqfpGFo1Kk5_QQ_LhMA"
    ],
    colors: [
      { name: "Indigo & Terracotta", hex: "#944924" },
      { name: "Midnight Obsidian", hex: "#1c1c19" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Bespoke"],
    description: "Raw indigo and vermillion terracotta Neo-Bandhani tunic kurta with dropped shoulders and architectural sleeve slits. Dramatic angled daylight, minimal brutalist concrete architecture.",
    provenance: {
      title: "Kutch Desert Resist Dyeing",
      text: "Hand-pinched and tied using natural madder root and indigo vat fermentation.",
      certifiedCraft: "Kutch Traditional Bandhani",
      authCode: "GJ-KUT-2024-302"
    },
    designNotes: {
      title: "Contemporary Minimalist Cut",
      text: "Geometric square sleeve block with hidden in-seam pockets."
    },
    careInstructions: {
      title: "Natural Dye Care",
      text: "Cold gentle handwash or dry clean with mild enzyme detergent."
    },
    stock: 9,
    featured: true
  },
  {
    id: "kala-cotton-trench-robe",
    title: "Kala Cotton Trench Robe",
    subtitle: "Organic rain-fed indigenous desert cotton with structural belt cinch",
    category: "pret",
    categoryLabel: "Handloom Prêt",
    craft: "Kala Cotton",
    craftLabel: "Indigenous Weave",
    price: 24500,
    edition: "New Edition",
    origin: "Kutch, Gujarat",
    weaveCode: "GJ-KUT-2025-081",
    rating: 4.9,
    reviewCount: 14,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJbR41rWLPg66svkhGHjWr75MTRD8akM9Y8_VGKnEvLoVzLFWFIqWask1hLaZBw4ZgDf4DMC2kYfEucGMFgA-KsVMJj78ZaPQG2945KlTTt8eti4NDfDZptNXQjIGdFZeEmj0r7FibvUMFFH8gRsHwNeJ0i9Y_xd3hWYhxADBjG6entJ2RA0r_imKw6iapEh8oDvqGa2-qhIdXwOId4xFZOyAp9GcL0fZmM5m246i9dp3_hyf0_whiEA"
    ],
    colors: [
      { name: "Desert Sand", hex: "#dcdad5" },
      { name: "Raw Earth", hex: "#7c766f" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Bespoke"],
    description: "Architectural trench coat tailored from pure indigenous, rain-fed Kala cotton in warm desert tones. Wide storm flaps and minimal unadorned hardware.",
    provenance: {
      title: "Kala Cotton Revival",
      text: "Grown without synthetic pesticides in arid Kutch soil, spun on solar-powered ambar charkhas.",
      certifiedCraft: "100% Rainfed Organic GI Cotton",
      authCode: "GJ-KUT-2025-081"
    },
    designNotes: {
      title: "Trench Architecture",
      text: "Unlined, French-seamed interior with a relaxed wide lapel."
    },
    careInstructions: {
      title: "Care",
      text: "Gentle wash, line dry in shade."
    },
    stock: 12,
    isNew: true
  },
  {
    id: "asymmetric-chanderi-tunic",
    title: "Asymmetric Chanderi Tunic",
    subtitle: "Ethereal translucent ivory silk tunic with pale gold micro-borders",
    category: "chanderi",
    categoryLabel: "Raw Chanderi",
    craft: "Chanderi",
    craftLabel: "Chanderi Sheer",
    price: 18200,
    edition: "Low Stock",
    origin: "Chanderi, MP",
    weaveCode: "MP-CHD-2024-812",
    rating: 4.8,
    reviewCount: 9,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBnPfSuEjUmgZZHOtYeXv0Mtv0ytQakYKhhZ4iCvgcw0GCAf2JkMPHu0hK8SRIHv7Ang2GX2dJBzO0ZAp27YklBt-eatFVR2OTtSrC5x9DddRkhbhYhpXYADJxTOAuFKTFGdHY7vsiRgyiy5ZI74NG9lD5zBrAR2-NsNQYdplFDg7YfRcC-ZrWC-dfJLcdZI7nMc6Wi92NZyaO-gVaLm7eexjlkGug0Qwe-DFO8QtRg9A-KO0b_4Obexw"
    ],
    colors: [
      { name: "Kora Ivory", hex: "#fcf9f4" }
    ],
    sizes: ["S", "M", "L"],
    description: "Ethereal translucent Chanderi silk tunic in ivory and pale gold accents with an asymmetric hem.",
    provenance: {
      title: "Artisanal Cluster MP",
      text: "Mulberry silk warp with handspun organic cotton weft.",
      certifiedCraft: "Certified GI Craft",
      authCode: "MP-CHD-2024-812"
    },
    designNotes: {
      title: "Fluid Silhouettes",
      text: "High side-slits tailored for effortless layering."
    },
    careInstructions: {
      title: "Care",
      text: "Dry clean only."
    },
    stock: 3,
    isLowStock: true
  },
  {
    id: "ajrakh-structured-kimono",
    title: "Ajrakh Structured Kimono",
    subtitle: "Indigo and madder hand-blocked overlay with sharp shoulder lines",
    category: "kurtas",
    categoryLabel: "Sculpted Kurtas",
    craft: "Ajrakh",
    craftLabel: "Ajrakh Block",
    price: 21800,
    edition: "Curated Edition",
    origin: "Dhamadka, Kutch",
    weaveCode: "GJ-KUT-2024-219",
    rating: 4.9,
    reviewCount: 18,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCY2B2S6dcZhl4_tgFhUVtyW6wi8D2qiel5p18x0qZ0uwlLmKqAR0j1zhiNh1lRFoPzMrFITFJf6ZgSPECt8ZORLCrO_GARu6joI43v1GbljArA40ah9A4F-u9Q_Ui8vAUjR5XuBcC-ObySgLmLcLsyjLTwHdel8M7C5up-8dfm5ZlRJCK9oFo6ea9JV85t63BkenAYYjgIUuaarWV7SWgmKHljpBeSou3nrxGzh7SgYYD8ah-gEu6SlA"
    ],
    colors: [
      { name: "Dhamadka Indigo", hex: "#2b3e52" },
      { name: "Madder Terracotta", hex: "#944924" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "Bespoke"],
    description: "Indigo and madder red Ajrakh handblocked overlay jacket with sharp structured shoulders and ivory wall framing.",
    provenance: {
      title: "14-Day Desert River Printing",
      text: "Hand-blocked through 14 chemical-free steps using harda, indigo, and river sun-baking.",
      certifiedCraft: "Kutch Ajrakh Geographical Indication",
      authCode: "GJ-KUT-2024-219"
    },
    designNotes: {
      title: "Architectural Cut",
      text: "Kimono-inspired flat collar band with box pleat back detail."
    },
    careInstructions: {
      title: "Care",
      text: "Gentle eco dry clean."
    },
    stock: 10
  },
  {
    id: "draped-sandstone-dhoti",
    title: "Draped Sandstone Dhoti",
    subtitle: "Sculptural pre-pleated trousers in handspun raw tussar silk",
    category: "dhotis",
    categoryLabel: "Handloom Prêt",
    craft: "Raw Tussar",
    craftLabel: "Raw Tussar",
    price: 16800,
    edition: "Chapter IV",
    origin: "Bhagalpur, Bihar",
    weaveCode: "BR-BHA-2024-515",
    rating: 4.8,
    reviewCount: 7,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCSq6Z0GAbI9p8v2vDnaGhDumHYoCjs5xJbMnI45MyiP3C9iA6J4ELbxeZfvI5oTpUWrQXqqO9uFg8TyvPQ2_Jc_ffu0pyIiuhYjlyCraoYK_rBKR1QHyjn5K7TG0XBayn_FafqBJZN1_7gkTMceMNs2Y2dj4E-WbnzKtxoD0qHTR8e8VdyeFRVj5-_2njzADpa1d3GKVy3_8lKdCzt0UMv8KY7mR7_cZOOunwwN2UZmMdJarW_5u5YMA"
    ],
    colors: [
      { name: "Warm Terracotta", hex: "#944924" },
      { name: "Obsidian Noir", hex: "#1c1c19" }
    ],
    sizes: ["XS", "S", "M"],
    description: "Warm terracotta draped dhoti trousers styled with clean tailoring. Pre-constructed drape for fluid architectural movement.",
    provenance: {
      title: "Wild Silk Heritage",
      text: "Handloom spun wild tussar silk woven in historic Bhagalpur weaver clusters.",
      certifiedCraft: "Tussar Silk Certification",
      authCode: "BR-BHA-2024-515"
    },
    designNotes: {
      title: "Sculptural Drape",
      text: "Pre-formed cowls that preserve crisp geometry without shifting."
    },
    careInstructions: {
      title: "Care",
      text: "Dry clean only."
    },
    stock: 6
  },
  {
    id: "pleated-angrakha-slip",
    title: "Pleated Angrakha Slip",
    subtitle: "Gossamer ivory mulmul slip with asymmetric side-tie gathering",
    category: "pret",
    categoryLabel: "Handloom Prêt",
    craft: "Fine Mulmul",
    craftLabel: "Fine Mulmul",
    price: 14900,
    edition: "Essentials",
    origin: "Chanderi, MP",
    weaveCode: "MP-CHD-2024-601",
    rating: 4.7,
    reviewCount: 15,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDYkZEGwOAXh8fqZ-hMmBlty7p4cPam6GzgEi8gNcIBZUw_LWjC0KCjHiikrXd-kv_EhD4RGuBFU6tyBkkMI0Gww-JstuM_PeKyGtcZgujJj2xBAKuLwljswTmkM5ue1xm5eg_SllqdxnOK7O2rXc-i6GoJ1NTSXvoQVKYCiVEgK3X64bGYMJFFY2_9jr4HWpEgeI6O231I2FGB59FkIQS_TGAeXDGY9KfqyioMNyuzL6MCGWP_g_T5Cw"
    ],
    colors: [
      { name: "Gossamer Raw Ivory", hex: "#fcf9f4" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Flowing pleated Mulmul Angrakha dress with gossamer texture in ivory. Pure artisanal textile weave catching soft ambient sunlight.",
    provenance: {
      title: "Heritage Mulmul",
      text: "High thread-count unbleached organic cotton mulmul, breathable and cloud-weight.",
      certifiedCraft: "Organic Handloom GI",
      authCode: "MP-CHD-2024-601"
    },
    designNotes: {
      title: "Micro-Pleating",
      text: "Dense hand-tucked micro-pleats cascading from high empire waistline."
    },
    careInstructions: {
      title: "Care",
      text: "Hand wash in cool water with gentle detergent."
    },
    stock: 14
  },
  {
    id: "maheshwari-zari-co-ord",
    title: "Maheshwari Zari Co-ord",
    subtitle: "Charcoal black handloom blazer and trouser set with gilded lapel trim",
    category: "kurtas",
    categoryLabel: "Sculpted Kurtas",
    craft: "Maheshwari",
    craftLabel: "Maheshwari",
    price: 28600,
    edition: "Rare Micro-batch",
    origin: "Maheshwar, MP",
    weaveCode: "MP-MAH-2024-998",
    rating: 5.0,
    reviewCount: 8,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCF6HuQ5XNH7gXEhntjlE5xE9VJCCZjU1z4P7i0JfbimgucnMcHx-b3Vh4eixnqzPuM91QM-Sd0wdWZh9wGUFOUzPRdA6O2jooGMVUNAbbfxgkp1VIXdZqMHxn7bQZBltMoRU1Ge4DL6vkdGKoApDNxePP5rtc9ewPHVzncSSCkWJADV6g3KJIsgCGT98oLpWtOKigY4a_q55JByw2i26D7mUVbVhBHTBGWVSd2Db_LdBs-cQdueKErBA"
    ],
    colors: [
      { name: "Charcoal & Gold", hex: "#1c1c19" }
    ],
    sizes: ["S", "M", "L", "XL", "Bespoke"],
    description: "Contemporary co-ord set crafted from Maheshwari Silk featuring subtle geometric zari threads along the lapel.",
    provenance: {
      title: "Reversible Maheshwari Weaving",
      text: "Incorporates the Ahilya Bai royal court weaving motifs with pure gold thread borders.",
      certifiedCraft: "Maheshwari Geographical Indication",
      authCode: "MP-MAH-2024-998"
    },
    designNotes: {
      title: "Sharp Modern Silhouette",
      text: "Double-breasted tailored jacket with cigarette leg trousers."
    },
    careInstructions: {
      title: "Care",
      text: "Specialist dry clean only."
    },
    stock: 4,
    isRare: true
  },
  {
    id: "hammered-brass-choker",
    title: "Hammered Brass Choker",
    subtitle: "Hand-chiseled brutalist neck collar in raw untamed brass",
    category: "jewelry",
    categoryLabel: "Heirloom Jewelry",
    craft: "Raw Brass",
    craftLabel: "Heirloom Craft",
    price: 8200,
    edition: "Heirloom",
    origin: "Moradabad, UP",
    weaveCode: "UP-MOR-2024-041",
    rating: 4.9,
    reviewCount: 12,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0Cz2PWcpY5tcOwBhxwwoQI0sq5vGmHdk-EcC8ESyV7G7K2bP1mXT02llI7MvDQEwtHK_kFbh7pXW2b-20xrb6gjjqxp7vkW-FXVpUxlt0dJvacKSvlygBRMWn2fRDEweGPQmONX82_2vXTJc-jorzGC-f7l1TFlylJaaWqdknipz0klRGcnz3gcgyBAq-hQFbcRbMZZD1gBafpl9kG3tMU7JtB1CKbH50--rlSfu6W2gxQj2PYCzbnA"
    ],
    colors: [
      { name: "Antique Raw Brass", hex: "#9B7A46" }
    ],
    sizes: ["One Size", "Bespoke"],
    description: "Sculptural hammered hand-carved raw brass collar choker necklace. Modern brutalist Indian jewelry with ambient fine art tactile texture.",
    provenance: {
      title: "Hand-Forged Metalcraft",
      text: "Chiseled by hereditary metalsmiths in Moradabad using reclaimed bell metal.",
      certifiedCraft: "Handmade Bell Metal GI",
      authCode: "UP-MOR-2024-041"
    },
    designNotes: {
      title: "Ergonomic Neckline Curve",
      text: "Flexible tension design gently sits along clavicles."
    },
    careInstructions: {
      title: "Metal Longevity",
      text: "Wipe with microfiber cloth. Keep away from harsh chemicals."
    },
    stock: 15
  },
  {
    id: "draped-chanderi-pants",
    title: "Draped Chanderi Pants",
    subtitle: "Tailored sheer ivory Chanderi cigarette trousers with mulmul underlay",
    category: "pret",
    categoryLabel: "Handloom Prêt",
    craft: "Chanderi",
    craftLabel: "Pure Silk-Cotton",
    price: 14900,
    edition: "Drop 04",
    origin: "Chanderi, MP",
    weaveCode: "MP-CHD-2024-331",
    rating: 4.8,
    reviewCount: 9,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDZgQBx-7fPB5gxVhqZxNHKmRZU4TFQ6kv4iWdogzBhgB4cVhsxjqGh8Ng0UQA0tnbGddrHrRSNilgA3_axSb5BGVUfw_tm0nIC0FA8VlFkBu0VXcwoIRY-kBpEd15sLN_HLedlyIQNjiPApXAMQ04PGc_58i9fh_ywXtXjp-JKItN1CMcE2EPQtAqHHrJ8gT_CTH_hv0DeHcwzo3iq9s3CQoAvJL7AuRdCEe2P-A8peyj8w6thui4GBg"
    ],
    colors: [
      { name: "Ivory Silk", hex: "#fcf9f4" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Tailored draped sheer ivory Chanderi cigarette trousers on minimalist model, studio aesthetic, neutral clean styling.",
    provenance: {
      title: "Chanderi Weavers Guild",
      text: "Handspun silk warp and cotton weft.",
      certifiedCraft: "Chanderi GI",
      authCode: "MP-CHD-2024-331"
    },
    designNotes: {
      title: "Cigarette Fit",
      text: "High waist with concealed zipper and soft mulmul lining."
    },
    careInstructions: {
      title: "Care",
      text: "Delicate dry clean."
    },
    stock: 11
  },
  {
    id: "sculpted-terracotta-mule",
    title: "Sculpted Terracotta Mule",
    subtitle: "Pointed mule crafted with hand-carved teak wood architectural heel",
    category: "jewelry",
    categoryLabel: "Heirloom Footwear",
    craft: "Handmade Leather",
    craftLabel: "Vegetable Tan",
    price: 11500,
    edition: "Artisanal",
    origin: "Kolhapur, Maharashtra",
    weaveCode: "MH-KOL-2024-118",
    rating: 4.9,
    reviewCount: 6,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDt1A3bz0PrO_7vWm1U4wBpLQwjlWYqZEuXYPIaGxb93EpEJH82Phqxabh6qC3YDg3l10_sY2mPaC6LaiJbAJfw77ZNOfrwkCjvX4_RH4fIUF55Sg-4EKGQ8B_9yAoPBR_i1chSTNZhSJj2R5Zhw9Gb0mfLAy77by31d9Ne-A7Wuqi-lpMgsmCx5RlxXYiRWOzh37ECgvYZznG1wyh51jq7MxnKoy95_xiUiYoA3de-JnfKVBpI-1PVeQ"
    ],
    colors: [
      { name: "Terracotta Earth", hex: "#944924" }
    ],
    sizes: ["36", "37", "38", "39", "40", "41"],
    description: "Minimalist handmade raw leather pointed mules in rich deep terracotta with carved wood architectural heel, resting on limestone pedestal.",
    provenance: {
      title: "Kolhapur Leather Guild",
      text: "Crafted with vegetable-tanned full-grain leather and hand-carved teak heels.",
      certifiedCraft: "Kolhapur Footwear GI",
      authCode: "MH-KOL-2024-118"
    },
    designNotes: {
      title: "Sculptural Heel",
      text: "2-inch angled architectural block heel."
    },
    careInstructions: {
      title: "Leather Maintenance",
      text: "Buff with organic leather balm."
    },
    stock: 7
  },
  {
    id: "hammered-brass-heirloom-ring",
    title: "Hammered Brass Heirloom Ring",
    subtitle: "Artisan hammered antique brass cocktail ring with architectural setting",
    category: "jewelry",
    categoryLabel: "Heirloom Jewelry",
    craft: "Raw Brass",
    craftLabel: "Antique Finish",
    price: 4200,
    edition: "Heirloom Edition",
    origin: "Jaipur, Rajasthan",
    weaveCode: "RJ-JAI-2024-772",
    rating: 4.9,
    reviewCount: 26,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDowK2njkE8HmHU1UMT-H3OuBNbodUC1bzG_tdtTqAGeUQZssJyQAOLZTDNqgVOt9XZWc0I83ShxvyWPqXPy26phk4eiXsjBXpk1pzAkOBwNxXfuxq7NoKU6JZQ770jkRA7B5qc2mhSgMK5G71npMF8JKVA8wl-yYl2zL-Nnmj61YKxVIgSCYwS0H5bsYqX5vhI_I5gKTsdMxHzn7dpgVRh2kDjxWu9aEvk1LAalFYouWCFpyeErW3nTw"
    ],
    colors: [
      { name: "Antique Gold Finish", hex: "#9B7A46" }
    ],
    sizes: ["One Size"],
    description: "Editorial macro still life photography of an artisan hammered antique brass heirloom cocktail ring resting on aged raw silk textile, warm dramatic chiaroscuro illumination with architectural shadows.",
    provenance: {
      title: "Jaipur Metalsmiths",
      text: "Hand-beaten recycled brass finished in antique warm gold patina.",
      certifiedCraft: "Jaipur Kundan & Metal Heritage",
      authCode: "RJ-JAI-2024-772"
    },
    designNotes: {
      title: "Chiaroscuro Silhouette",
      text: "Solid substantial weight with gentle ergonomic finger taper."
    },
    careInstructions: {
      title: "Care",
      text: "Store in soft jewelry pouch away from water."
    },
    stock: 20
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    productId: "obsidian-sculpted-chanderi-angrakha",
    authorName: "Ananya Krishnamurthy",
    verifiedPatron: true,
    rating: 5,
    quote: "The sculptural drape is breathtaking in person. You feel the weight of authentic Chanderi weaving yet it floats effortlessly. The concealed brass accents give it an unmistakably modern silhouette.",
    orderDetail: "Ordered Bespoke Fit · Delivered in Delhi NCR",
    createdAt: "September 2026"
  },
  {
    id: "rev-2",
    productId: "ochre-handloom-overlay",
    authorName: "Meera Sen",
    verifiedPatron: true,
    rating: 5,
    quote: "A quiet triumph. The Maheshwar weave texture catches the light in ways photographs can't fully capture. Perfect balance between heritage and razor-sharp minimalism.",
    orderDetail: "Size M · Delivered in Mumbai",
    createdAt: "August 2026"
  },
  {
    id: "rev-3",
    productId: "obsidian-draped-sari",
    authorName: "Rhea Singhania",
    verifiedPatron: true,
    rating: 5,
    quote: "The pre-stitched pleating is a masterpiece of garment engineering. Took me under a minute to drape, and stayed immaculate through an entire evening gala.",
    orderDetail: "Chapter IV Edition · Delivered in Bengaluru",
    createdAt: "September 2026"
  }
];
