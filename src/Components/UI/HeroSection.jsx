import { FaLocationArrow, FaLongArrowAltRight } from "react-icons/fa";

function HeroSection() {
  return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">
            Explore the world ,One Country at a time
          </h1>
          <p className="paragraph">
            Discover the history, culture, and beauty of every nation. sort, search, and filter through countries to find the details you
          </p>
          <button className="btn btn-darken btn-inline bg-white-box">
            Start Exploring <FaLongArrowAltRight />
          </button>
        </div>
        <div className="hero-image">
          <img src="/images/world.png"
            alt="world image"
            className="banner-image" />
        </div>
      </div>
    </main>
  );
};
export default HeroSection;