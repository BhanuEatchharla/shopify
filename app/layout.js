import "./globals.css";
import StoreProvider from "@/components/StoreProvider";

export const metadata = {
  title: "SHOPIFY — Good finds. Great everyday living.",
  description: "Discover considered essentials across technology, fashion, home and lifestyle."
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><StoreProvider>{children}</StoreProvider></body></html>;
}
