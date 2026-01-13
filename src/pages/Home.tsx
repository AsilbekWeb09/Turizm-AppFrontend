// import AboutSection from "../components/about/AboutSection";
import HeroSlider from "../components/HeroSlider";
import PackagesSection from "../components/packages/PackagesSection";

const HEADER_HEIGHT = 114;

const Home = () => {
  return (
    <div style={{ paddingTop: HEADER_HEIGHT }}>
      <div style={{ color: "red", fontSize: 40 }}>
      </div>
      
      <HeroSlider />
      <PackagesSection />
      {/* <AboutSection /> */}
    </div>
  );
};

export default Home;
