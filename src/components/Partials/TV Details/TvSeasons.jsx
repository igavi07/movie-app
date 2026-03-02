import { useEffect, useRef, useState } from "react";
import MainContainerTrendingCard from "../MainContainer/MainContainerTrendingCard";
import TvSeasonCard from "./TvSeasonCard";

const TvSeasons = ({ data, seriesId }) => {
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
  }, []);
  
  return (
    data ? (
      <>
        <div className="flex items-center justify-between mt-10 px-10">
          <h1 className="text-white text-3xl font-bold">Seasons</h1>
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
        <div ref={scrollContainerRef} className="w-full h-full flex overflow-x-scroll scrollbar-hide gap-8 p-10">
          {data.map((card, index) => (
            <TvSeasonCard key={card.id} data={card} title="tv" seriesId={seriesId} number={index} />
          ))}
        </div>
      </>
    ) : <h1 className="text-center py-10"> 404 : No Seasons Available</h1>
  );
};

export default TvSeasons;
