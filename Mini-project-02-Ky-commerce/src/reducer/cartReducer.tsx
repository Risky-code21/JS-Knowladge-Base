import type { CartItem } from "../types/cart";

export type CartAction =
  // Menambahkan union type, karena type ini akan digunakan didalam function reducer dengan masing-masing casenya
  | { type: "ADD_ITEM"; payload: CartItem }
  | {
      type: "UPDATE_QUANTITY";
      payload: { productId: string; quantity: number };
    }
  | { type: "REMOVE_ITEM"; payload: { productId: string } }
  | { type: "CLEAR_CART" };

export const initialCartState: CartItem[] = [];

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  // Melakukan pemfokusan action yang akan di trigger oleh dispatcher.
  // Memastikan pengelola state atau state management menggunakan pure function (function yang tidak melakukan efek samping atau mempengaruhi hal lain, selain tujuannya) tujuan reducer: memperbarui state.
  // Untuk efek samping ke local storage, akan di handle oleh useEffect atau manajemen effect lainnya dengan melakukan pemantauan reducer yang dilakukan disana.atau tanpa hal tersebut (Event handler).
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = state.find(
        (item) => item.productId === action.payload.productId,
      );

      if (existingItem) {
        return state.map((item) =>
          item.productId === action.payload.productId
            ? {
                ...item,
                productQuantity:
                  item.productQuantity + action.payload.productQuantity,
              }
            : item,
        );
      }

      return [...state, action.payload];
    }

    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        return state.filter(
          (item) => item.productId !== action.payload.productId,
        );
      }

      return state.map((item) =>
        item.productId !== action.payload.productId
          ? {
              ...item,
              productQuantity: item.productQuantity + action.payload.quantity,
            }
          : item,
      );
    }

    case "REMOVE_ITEM": {
      return state.filter(
        (item) => item.productId !== action.payload.productId,
      );
    }

    case "CLEAR_CART": {
      return [];
    }

    default: {
      return state;
    }
  }
}
