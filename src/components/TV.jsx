import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdArrowBackIos } from "react-icons/md";
import InfiniteScroll from "react-infinite-scroll-component";
import Dropdown from "./Partials/Dropdown";
import TopNav from "./Partials/MainContainer/TopNav";
import Cards from "./Partials/Cards";
import useTv from "../utils/hooks/useTv";
import CardsShimmer from "./CardsShimmer";

const TV = () => {
  document.title = "TV | MovieDB ";

  const navigate = useNavigate();

  const [category, setCategory] = useState("top_rated");

  const { getTv } = useTv({ category });

  const tv = useSelector((store) => store.tv.tv);
  const hasMore = useSelector((store) => store.tv.tvHasMore);

  let isFetching = false; // Local variable to prevent duplicate calls

  const throttledGetTv = () => {
    if (isFetching) return; // Prevent fetching if already in progress
    isFetching = true;

    setTimeout(() => {
      getTv();
      isFetching = false; // Allow next call
    }, 500); // Throttle calls to every 500ms
  };

  return (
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
          <span className="font-semibold text-xl whitespace-nowrap">TV Shows</span>
        </div>

        <div className="w-full">
          <TopNav />
        </div>

        <div className="flex gap-5">
          <Dropdown
            title="Category"
            options={["popular", "on_the_air", "airing_today","top_rated"]}
            func={setCategory}
          />
        </div>
      </div>

      {/* MAIN CONTENT */}
      {tv.length > 0 ? <InfiniteScroll
        dataLength={tv.length}
        next={throttledGetTv} // Use the throttled version
        hasMore={hasMore}
        loader={<h1 className="text-center ">Loading.......</h1>}
        endMessage={<h1 className="text-center">No more Data</h1>}
      >
        <Cards data={tv} title="tv" />
      </InfiniteScroll> : <CardsShimmer /> }
      
    </div>
  )
};

export default TV;
