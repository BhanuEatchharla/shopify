
import { Header, Footer } from "@/components/Storefront";
import Chatbot from "@/components/Chatbot";

export default function StoreLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <Chatbot />
    </>
  );
}
