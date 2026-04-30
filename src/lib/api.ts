import { cacheTag, cacheLife } from "next/cache";
import type {
  ApiResponse,
  Cart,
  Category,
  Product,
  Promotion,
  StockInfo,
  StoreConfig,
} from "./types";

const API_URL = process.env.STORE_API_URL!;
const BYPASS_TOKEN = process.env.STORE_API_BYPASS_TOKEN!;

function headers(extra?: Record<string, string>): HeadersInit {
  return {
    "x-vercel-protection-bypass": BYPASS_TOKEN,
    ...extra,
  };
}

export async function getProducts(params?: {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  featured?: boolean;
}): Promise<ApiResponse<Product[]>> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const url = new URL(`${API_URL}/products`);
  if (params?.page) url.searchParams.set("page", String(params.page));
  if (params?.limit) url.searchParams.set("limit", String(params.limit));
  if (params?.category) url.searchParams.set("category", params.category);
  if (params?.search) url.searchParams.set("search", params.search);
  if (params?.featured !== undefined)
    url.searchParams.set("featured", String(params.featured));

  const res = await fetch(url.toString(), { headers: headers() });
  if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
  return res.json();
}

export async function getFeaturedProducts(): Promise<ApiResponse<Product[]>> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", "featured-products");

  const res = await fetch(`${API_URL}/products?featured=true&limit=6`, {
    headers: headers(),
  });
  if (!res.ok)
    throw new Error(`Failed to fetch featured products: ${res.status}`);
  return res.json();
}

export async function getProduct(idOrSlug: string): Promise<ApiResponse<Product>> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", `product-${idOrSlug}`);

  const res = await fetch(`${API_URL}/products/${encodeURIComponent(idOrSlug)}`, {
    headers: headers(),
  });
  if (!res.ok) throw new Error(`Failed to fetch product: ${res.status}`);
  return res.json();
}

export async function getCategories(): Promise<ApiResponse<Category[]>> {
  "use cache";
  cacheLife("days");
  cacheTag("categories");

  const res = await fetch(`${API_URL}/categories`, { headers: headers() });
  if (!res.ok) throw new Error(`Failed to fetch categories: ${res.status}`);
  return res.json();
}

export async function getStoreConfig(): Promise<ApiResponse<StoreConfig>> {
  "use cache";
  cacheLife("days");
  cacheTag("store-config");

  const res = await fetch(`${API_URL}/store/config`, { headers: headers() });
  if (!res.ok) throw new Error(`Failed to fetch store config: ${res.status}`);
  return res.json();
}

export async function getProductStock(
  idOrSlug: string
): Promise<ApiResponse<StockInfo>> {
  const res = await fetch(
    `${API_URL}/products/${encodeURIComponent(idOrSlug)}/stock`,
    { headers: headers(), cache: "no-store" }
  );
  if (!res.ok) throw new Error(`Failed to fetch stock: ${res.status}`);
  return res.json();
}

export async function getActivePromotion(): Promise<ApiResponse<Promotion>> {
  const res = await fetch(`${API_URL}/promotions`, {
    headers: headers(),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to fetch promotion: ${res.status}`);
  return res.json();
}

export async function searchProducts(params: {
  search?: string;
  category?: string;
  limit?: number;
}): Promise<ApiResponse<Product[]>> {
  const url = new URL(`${API_URL}/products`);
  if (params.search) url.searchParams.set("search", params.search);
  if (params.category) url.searchParams.set("category", params.category);
  url.searchParams.set("limit", String(params.limit ?? 5));

  const res = await fetch(url.toString(), {
    headers: headers(),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to search products: ${res.status}`);
  return res.json();
}

export async function createCart(): Promise<{ cart: Cart; token: string }> {
  const res = await fetch(`${API_URL}/cart/create`, {
    method: "POST",
    headers: headers(),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to create cart: ${res.status}`);
  const token = res.headers.get("x-cart-token");
  if (!token) throw new Error("No cart token returned");
  const body: ApiResponse<Cart> = await res.json();
  return { cart: body.data, token };
}

export async function getCart(cartToken: string): Promise<ApiResponse<Cart>> {
  "use cache";
  cacheLife("max");
  cacheTag("cart");

  const res = await fetch(`${API_URL}/cart`, {
    headers: headers({ "x-cart-token": cartToken }),
  });
  if (!res.ok) throw new Error(`Failed to fetch cart: ${res.status}`);
  return res.json();
}

export async function addToCart(
  cartToken: string,
  productId: string,
  quantity: number
): Promise<ApiResponse<Cart>> {
  const res = await fetch(`${API_URL}/cart`, {
    method: "POST",
    headers: headers({
      "x-cart-token": cartToken,
      "Content-Type": "application/json",
    }),
    body: JSON.stringify({ productId, quantity }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to add to cart: ${res.status}`);
  return res.json();
}

export async function updateCartItem(
  cartToken: string,
  itemId: string,
  quantity: number
): Promise<ApiResponse<Cart>> {
  const res = await fetch(`${API_URL}/cart/${encodeURIComponent(itemId)}`, {
    method: "PATCH",
    headers: headers({
      "x-cart-token": cartToken,
      "Content-Type": "application/json",
    }),
    body: JSON.stringify({ quantity }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to update cart item: ${res.status}`);
  return res.json();
}

export async function removeCartItem(
  cartToken: string,
  itemId: string
): Promise<ApiResponse<Cart>> {
  const res = await fetch(`${API_URL}/cart/${encodeURIComponent(itemId)}`, {
    method: "DELETE",
    headers: headers({ "x-cart-token": cartToken }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to remove cart item: ${res.status}`);
  return res.json();
}
