import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdArrowBackIos } from "react-icons/md";
import InfiniteScroll from "react-infinite-scroll-component";
import Dropdown from "./Partials/Dropdown";
import TopNav from "./Partials/MainContainer/TopNav";
import Cards from "./Partials/Cards";
import usePopular from "../utils/hooks/usePopular";
import CardsShimmer from "./CardsShimmer";

const Popular = () => {
  document.title = "Popular | MovieDB";

  const navigate = useNavigate();

  const [category, setCategory] = useState("movie");

  const { getPopular } = usePopular({ category });

  const popular = useSelector((store) => store.popular.popular);
  const hasMore = useSelector((store) => store.popular.popularHasMore);

  let isFetching = false; // Local variable to prevent duplicate calls

  const throttledGetPopular = () => {
    if (isFetching) return; // Prevent fetching if already in progress
    isFetching = true;

    setTimeout(() => {
      getPopular();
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
          <span className="font-semibold text-xl">Popular</span>
        </div>

        <div className="w-full">
          <TopNav />
        </div>

        <div className="flex gap-5">
          <Dropdown
            title="Movie"
            options={["movie", "tv"]}
            func={setCategory}
          />
        </div>
      </div>

      {/* MAIN CONTENT */}
      {popular.length > 0 ? (
        <InfiniteScroll
          dataLength={popular.length}
          next={throttledGetPopular} // Use the throttled version
          hasMore={hasMore}
          loader={<h1 className="text-center ">Loading.......</h1>}
          endMessage={<h1 className="text-center">No more Data</h1>}
        >
          <Cards data={popular} title={category} />
        </InfiniteScroll>
      ) : (
        <CardsShimmer />
      )}
    </div>
  );
};

export default Popular;
