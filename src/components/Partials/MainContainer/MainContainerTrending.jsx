import { useSelector } from "react-redux";
import Dropdown from "../Dropdown";
import { useRef, useState, useEffect } from "react";
import MainContainerTrendingCard from "./MainContainerTrendingCard";

const MainContainerTrending = ({ func }) => {
  const { trending = [] } = useSelector((state) => state.mainContainerTrending);
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth || 240;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const checkScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } =
          scrollContainerRef.current;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
      }
    };

    const container = scrollContainerRef.current;

    // Ensure the container is not null before adding event listeners
    if (container) {
      container.addEventListener("scroll", checkScroll);
      checkScroll(); // Initial scroll check
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", checkScroll);
      }
    };
  }, [trending]);

  if (trending.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        No trending items available.
      </div>
    );
  }

  return (
    <div className="px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-white text-3xl font-bold">Trending</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={() => scroll("left")}
            className={`bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 ${
              !canScrollLeft && "opacity-50 cursor-not-allowed"
            }`}
            disabled={!canScrollLeft}
            aria-label="Scroll Left"
          >
            ←
          </button>
          <Dropdown
            func={func}
            title="Filter"
            options={["all", "movie", "tv"]}
          />
          <button
            onClick={() => scroll("right")}
            className={`bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 ${
              !canScrollRight && "opacity-50 cursor-not-allowed"
            }`}
            disabled={!canScrollRight}
            aria-label="Scroll Right"
          >
            →
          </button>
        </div>
      </div>
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto py-4 scrollbar-hide"
      >
        {trending.map((item) => (
          <MainContainerTrendingCard data={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default MainContainerTrending;
