import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdArrowBackIos } from "react-icons/md";
import InfiniteScroll from "react-infinite-scroll-component";
import Dropdown from "./Partials/Dropdown";
import TopNav from "./Partials/MainContainer/TopNav";
import Cards from "./Partials/Cards";
import useTrending from "../utils/hooks/useTrending";
import CardsShimmer from "./CardsShimmer";

const Trending = () => {
  document.title = "Trending | MovieDB";

  const navigate = useNavigate();

  const [category, setCategory] = useState("all");
  const [time, setTime] = useState("day");

  const { getTrending } = useTrending({ category, time });

  const trending = useSelector((store) => store.trending.trending);
  const hasMore = useSelector((store) => store.trending.trendingHasMore);

  let isFetching = false; // Local variable to prevent duplicate calls

  const throttledGetTrending = () => {
    if (isFetching) return; // Prevent fetching if already in progress
    isFetching = true;

    setTimeout(() => {
      getTrending();
      isFetching = false; // Allow next call
    }, 500); // Throttle calls to every 500ms
  };

  return  (
    <div className="h-full w-full px-10 py-3">
      {/* TOP BAR */}
      <div className="flex items-center">
        <div className="flex items-center gap-3">
          <span
            onClick={() => navigate(-1)}
            className="px-[0.6rem] py-[0.7rem] mt-1 duration-300 cursor-pointer hover:bg-zinc-600 rounded-full"
          >
            <MdArrowBackIos className="ml-1" />
          </span>
          <span className="font-semibold text-xl">Trending</span>
        </div>

        <div className="w-full">
          <TopNav />
        </div>

        <div className="flex gap-5">
          <Dropdown
            title="Category"
            options={["all", "movie", "tv"]}
            func={setCategory}
          />
          <Dropdown title="Time" options={["week", "day"]} func={setTime} />
        </div>
      </div>

      {/* MAIN CONTENT */}
      {trending.length > 0 ? <InfiniteScroll
        dataLength={trending.length}
        next={throttledGetTrending} // Use the throttled version
        hasMore={hasMore}
        loader={<h1 className="text-center ">Loading.......</h1>}
        endMessage={<h1 className="text-center">No more Data</h1>}
      >
        <Cards data={trending} title={category} />
      </InfiniteScroll> : <CardsShimmer />}
      
    </div>
  ) 
};

export default Trending;
