import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdArrowBackIos } from "react-icons/md";
import InfiniteScroll from "react-infinite-scroll-component";
import Dropdown from "./Partials/Dropdown";
import TopNav from "./Partials/MainContainer/TopNav";
import CardsShimmer from "./CardsShimmer";
import Cards from "./Partials/Cards";
import useMovie from "../utils/hooks/useMovie";

const Movie = () => {
  document.title = "Movies | MovieDB ";

  const navigate = useNavigate();

  const [category, setCategory] = useState("now_playing");

  const { getMovie } = useMovie({ category });

  const movie = useSelector((store) => store.movie.movie);
  const hasMore = useSelector((store) => store.movie.movieHasMore);

  let isFetching = false; // Local variable to prevent duplicate calls

  const throttledGetMovie = () => {
    if (isFetching) return; // Prevent fetching if already in progress
    isFetching = true;

    setTimeout(() => {
      getMovie();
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
          <span className="font-semibold text-xl">Movies</span>
        </div>

        <div className="w-full">
          <TopNav />
        </div>

        <div className="flex gap-5">
          <Dropdown
            title="Category"
            options={["top_rated", "popular", "upcoming", "now_playing"]}
            func={setCategory}
          />
        </div>
      </div>

      {/* MAIN CONTENT */}
      {movie.length > 0 ? <InfiniteScroll
        dataLength={movie.length}
        next={throttledGetMovie} // Use the throttled version
        hasMore={hasMore}
        loader={<h1 className="text-center ">Loading.......</h1>}
        endMessage={<h1 className="text-center">No more Data</h1>}
      >
        <Cards data={movie} title="movie" />
      </InfiniteScroll> : <CardsShimmer />}
    </div>
  )
};

export default Movie;
