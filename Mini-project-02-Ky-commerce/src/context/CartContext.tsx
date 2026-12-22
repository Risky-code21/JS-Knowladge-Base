import { createContext, useContext, useReducer, type ReactNode } from "react";
import {
  cartReducer,
  initialCartState,
  type CartAction,
} from "../reducer/cartReducer";
import { cartService } from "../services/cartService";
import type { CartItem } from "../types/cart";

interface CartContextType {
  items: CartItem[];
  handleAdd: (item: CartItem) => void;
  handleUpdate: (productId: string, quantity: number) => void;
  handleDelete: (productId: string) => void;
  handleClear: () => void;
}

export const CartContext = createContext<CartContextType | null>(null);

export function CartContextProvider({ children }: { children: ReactNode }) {
  const initState = (): CartItem[] => {
    return cartService.getAllItems();
  };

  const [items, dispatch] = useReducer(
    cartReducer,
    initialCartState,
    initState,
  );

  const commitAction = (action: CartAction) => {
    const nextItems = cartReducer(items, action);
    dispatch(action);

    if (nextItems.length === 0) {
      cartService.clearCart();
    } else {
      cartService.saveItems(nextItems);
    }
  };

  const handleAdd = (item: CartItem) => {
    commitAction({ type: "ADD_ITEM", payload: item });
  };

  const handleUpdate = (productId: string, quantity: number) => {
    commitAction({ type: "UPDATE_QUANTITY", payload: { productId, quantity } });
  };

  const handleDelete = (productId: string) => {
    commitAction({ type: "REMOVE_ITEM", payload: { productId } });
  };

  const handleClear = () => {
    commitAction({ type: "CLEAR_CART" });
  };

  return (
    <CartContext.Provider
      value={{ items, handleAdd, handleUpdate, handleDelete, handleClear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("Harus digunakan didalam cart context");
  }
  return context;
}
