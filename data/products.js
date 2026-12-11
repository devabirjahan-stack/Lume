// One product catalogue shared by the home page and the collection page.
// bgClass is the colour behind the product photo.

export const products = [
  {
    id: "isla-linen-shirt",
    name: "Isla Linen Shirt",
    category: "Apparel",
    detail: "4 colors",
    price: 98,
    rating: "4.8",
    reviews: 301,
    image: "/images/category-apparel.png",
    bgClass: "bg-sand",
    badge: "New in",
    badgeClass: "bg-lime text-ink",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    id: "fjord-chunky-knit",
    name: "Fjord Chunky Knit",
    category: "Apparel",
    detail: "3 colors",
    price: 145,
    rating: "4.9",
    reviews: 188,
    image: "/images/category-apparel.png",
    bgClass: "bg-[#8FA08A]",
    badge: "Best seller",
    badgeClass: "bg-lime text-ink",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    id: "mara-leather-tote",
    name: "Mara Leather Tote",
    category: "Bags",
    detail: "2 colors",
    price: 189,
    salePrice: 151,
    rating: "4.8",
    reviews: 164,
    image: "/images/product-tote.png",
    bgClass: "bg-[#D9A97F]",
    badge: "-20%",
    badgeClass: "bg-sale text-white",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    id: "cloud-runner-sneaker",
    name: "Cloud Runner Sneaker",
    category: "Footwear",
    detail: "3 colors",
    price: 129,
    rating: "4.9",
    reviews: 212,
    image: "/images/product-sneaker.png",
    bgClass: "bg-[#8FA08A]",
    badge: "Best seller",
    badgeClass: "bg-lime text-ink",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    id: "riva-cat-eye-shades",
    name: "Riva Cat-Eye Shades",
    category: "Accessories",
    detail: "3 tints",
    price: 85,
    rating: "4.7",
    reviews: 77,
    image: "/images/category-accessories.png",
    bgClass: "bg-[#B5CFE3]",
    badge: "-15%",
    badgeClass: "bg-sale text-white",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    id: "solo-classic-36mm",
    name: "Sōlo Classic 36mm",
    category: "Watches",
    detail: "4 straps",
    price: 159,
    rating: "4.9",
    reviews: 96,
    image: "/images/product-watch.png",
    bgClass: "bg-[#F2C9CF]",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    id: "halo-anc-headphones",
    name: "Halo ANC Headphones",
    category: "Audio",
    detail: "3 colors",
    price: 249,
    rating: "4.7",
    reviews: 389,
    image: "/images/product-headphones.png",
    bgClass: "bg-[#B5CFE3]",
    badge: "New in",
    badgeClass: "bg-lime text-ink",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    id: "terra-speckled-vase",
    name: "Terra Speckled Vase",
    category: "Home & Living",
    shortCategory: "Home",
    detail: "2 sizes",
    price: 64,
    rating: "4.8",
    reviews: 58,
    image: "/images/category-home-living.png",
    bgClass: "bg-[#C9A27E]",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
];

// Returns the products whose ids are in the list, in that order.
export function getProductsByIds(ids) {
  const result = [];
  for (let i = 0; i < ids.length; i++) {
    for (let j = 0; j < products.length; j++) {
      if (products[j].id === ids[i]) {
        result.push(products[j]);
      }
    }
  }
  return result;
}

// Returns only the products in one category. "All" returns everything.
export function filterByCategory(list, category) {
  if (category === "All") {
    return list;
  }
  const matches = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].category === category) {
      matches.push(list[i]);
    }
  }
  return matches;
}
