// import AboutSection from "../components/about/AboutSection";
import HeroSlider from "../components/HeroSlider";

const HEADER_HEIGHT = 114;

const Home = () => {
  return (
    <div style={{ paddingTop: HEADER_HEIGHT }}>
      <div style={{ color: "red", fontSize: 40 }}>
      </div>
        <HeroSlider />
    </div>
  );
};

export default Home;
