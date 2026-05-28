import { Metadata } from "next";
import ContactForm from "./components/ContactForm";
import Companies from "./components/home/companies";
import Faq from "./components/home/faq";
import Features from "./components/home/features";
import Banner from "./components/home/hero";
import Simple from "./components/home/simple";
import Table from "./components/home/table";
import Trade from "./components/home/trade";
import Work from "./components/home/work";

export const metadata: Metadata = {
  title: "Tao Boost",
};

export default function Home() {
  return (
    <main>
      <Banner />
      <Companies />
      <Work />
      <Table />
      <Features />
      <Simple />
      <Trade />
      <Faq />
      <ContactForm />
    </main>
  );
}
