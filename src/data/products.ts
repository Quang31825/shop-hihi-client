export type Product = {
  id: number;
  name: string;
  price: number;
  image: string | null;
  category: string;
  stock: number;
  categoryId?: number;
  description?: string | null;
};
