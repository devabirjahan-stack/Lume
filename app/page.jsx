import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/home/Hero";
import CategoryGrid from "../components/home/CategoryGrid";
import BestSellers from "../components/home/BestSellers";
import SaleBanner from "../components/home/SaleBanner";
import BenefitsBar from "../components/home/BenefitsBar";

// Home page: just puts the sections in order.
export default function HomePage() {
  return (
    <>
      <Header activeLink="Shop" />
      <main>
        <Hero />
        <CategoryGrid />
        <BestSellers />
        <SaleBanner />
        <BenefitsBar />
      </main>
      <Footer />
    </>
  );
}
