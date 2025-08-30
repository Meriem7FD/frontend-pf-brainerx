

import Header from "../components/Header";
import Comapnies from "../components/Comapnies";
import Possibilities from "../components/Possibilities";
import Feature from "../components/Feature";
import Girle from "../components/Girle";

import CTA from "../components/CTA";
import Blog from "../components/Blog";
import Footer from "../components/Footer";


const Home = () => {
  return (
    <>
     
      <Header />
      <Comapnies/>
      <Possibilities/>
      <section className="px-6 md:px-16">
        <Feature />
        <Girle/>
        <CTA />
        <Blog/>
      </section>
      <Footer />
    </>
  );
};

export default Home;
