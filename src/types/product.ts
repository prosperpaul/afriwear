// Shared domain types for AfriWear.
// Kept in one place so the storefront, cart, and (later) the API all agree
// on the shape of a product.

export interface Product {
  id: number;
  slug: string; // used in the product page URL, e.g. "ghana-kente-cloth"
  name: string;
  country: string;
  price: number;
  image: string;
  category: string;
  description: string;
  region: string; // region slug, e.g. "west" (see data/regions.ts)
  // True when the photo is an AI illustration, not a photo of the real piece.
  illustration?: boolean;
  // True when public/products/ has a photo for this piece.
  hasPhoto?: boolean;
}

// A product once it's in the cart, plus how many the buyer wants.
export interface CartItem extends Product {
  quantity: number;
  size?: string; // undefined = to be confirmed with the customer
  lineId: string; // product id + size, so each size is its own bag line
}
