// Shared domain types for AfriWear.
// Kept in one place so the storefront, cart, and (later) the API all agree
// on the shape of a product.

export interface Product {
  id: number;
  name: string;
  country: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

// A product once it's in the cart, plus how many the buyer wants.
export interface CartItem extends Product {
  quantity: number;
}
