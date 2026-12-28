import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Tools from "../components/tools";
import Suite from "../components/suite";
import Questions from "../components/questions";
import Install from "../components/install";
import Footer from "../components/footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Tools />
        <Suite />
        <Questions />
        <Install />
      </main>
      <Footer />
    </>
  );
}
