import {
  BenefitsBar,
  BestSellers,
  CategoryGrid,
  Footer,
  Header,
  Hero,
  SaleBanner,
} from "../components/home";

// The homepage. It just puts all the sections in order.
export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <CategoryGrid />
      <BestSellers />
      <SaleBanner />
      <BenefitsBar />
      <Footer />
    </main>
  );
}
