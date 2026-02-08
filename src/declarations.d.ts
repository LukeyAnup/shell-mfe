// src/declarations.d.ts
declare module "authMFE/LoginPage" {
  const LoginPage: React.ComponentType;
  export default LoginPage;
}

declare module "authMFE/RegisterPage" {
  const RegisterPage: React.ComponentType;
  export default RegisterPage;
}

declare module "authMFE/LoginPage" {
  const LoginPage: React.ComponentType;
  export default LoginPage;
}

// For productsMFE
declare module "productsMFE/ProductsPage" {
  const ProductsPage: React.ComponentType;
  export default ProductsPage;
}

declare module "productsMFE/ProductDetailPage" {
  const ProductDetailPage: React.ComponentType;
  export default ProductDetailPage;
}

declare module "productsMFE/CartPage" {
  const CartPage: React.ComponentType;
  export default CartPage;
}

declare module "productsMFE/CheckoutHistoryPage" {
  const CheckoutHistoryPage: React.ComponentType;
  export default CheckoutHistoryPage;
}

declare module "authMFE/AuthProvider" {
  import { ReactNode } from "react";

  export interface User {
    id: number;
    email: string;
    name: string;
  }

  export const AuthProvider: ({
    children,
  }: {
    children: ReactNode;
  }) => JSX.Element;

  export const useAuth: () => {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
  };
}

declare module "productsMFE/FavouritesProvider" {
  import { ReactNode } from "react";
  export const FavouritesProvider: ({
    children,
  }: {
    children: ReactNode;
  }) => JSX.Element;
  export function useFavourites(): {
    favourites: number[];
    toggleFavourite: (id: number) => void;
  };
}

declare module "authMFE/ProtectedRoute" {
  import { ComponentType } from "react";
  const ProtectedRoute: ComponentType;
  export default ProtectedRoute;
}

declare module "authMFE/PublicRoute" {
  import { ReactNode } from "react";
  export const PublicRoute: ({
    children,
  }: {
    children: ReactNode;
  }) => JSX.Element;
}
