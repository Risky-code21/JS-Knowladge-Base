export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  images: string[];
  shortDescription: string;
  description: string;
  specifications: Record<string, string>;
}
