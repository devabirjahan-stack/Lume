import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import CollectionPage from "../../../components/shop/CollectionPage";

export const metadata = {
  title: "Women's collection — lumé",
};

// Women's collection page (built from the design screenshot).
export default function WomenCollectionPage() {
  return (
    <>
      <Header activeLink="Shop" />
      <main>
        <CollectionPage />
      </main>
      <Footer wordmark="large" />
    </>
  );
}
