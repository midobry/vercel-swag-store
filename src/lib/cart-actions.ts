"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  createCart,
  addToCart as apiAddToCart,
  updateCartItem as apiUpdateCartItem,
  removeCartItem as apiRemoveCartItem,
  getCart as apiGetCart,
} from "./api";
import type { Cart } from "./types";

const CART_TOKEN_COOKIE = "cart-token";

async function getOrCreateCartToken(): Promise<string> {
  const cookieStore = await cookies();
  const existing = cookieStore.get(CART_TOKEN_COOKIE)?.value;
  if (existing) return existing;

  const { token } = await createCart();
  cookieStore.set(CART_TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });
  return token;
}

export async function getCartFromCookie(): Promise<Cart | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(CART_TOKEN_COOKIE)?.value;
  if (!token) return null;

  try {
    const res = await apiGetCart(token);
    return res.data;
  } catch {
    cookieStore.delete(CART_TOKEN_COOKIE);
    return null;
  }
}

export async function addToCartAction(
  productId: string,
  quantity: number
): Promise<{ success: boolean; error?: string }> {
  try {
    const token = await getOrCreateCartToken();
    await apiAddToCart(token, productId, quantity);
    revalidatePath("/", "layout");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to add to cart",
    };
  }
}

export async function updateCartItemAction(
  itemId: string,
  quantity: number
): Promise<{ success: boolean; error?: string }> {
  try {
    const token = await getOrCreateCartToken();
    await apiUpdateCartItem(token, itemId, quantity);
    revalidatePath("/", "layout");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to update item",
    };
  }
}

export async function removeCartItemAction(
  itemId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const token = await getOrCreateCartToken();
    await apiRemoveCartItem(token, itemId);
    revalidatePath("/", "layout");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to remove item",
    };
  }
}
