import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdArrowBackIos } from "react-icons/md";
import InfiniteScroll from "react-infinite-scroll-component";
import TopNav from "./Partials/MainContainer/TopNav";
import Cards from "./Partials/Cards";
import usePeople from "../utils/hooks/usePeople";
import CardsShimmer from "./CardsShimmer";

const people = () => {
  document.title = "People | MovieDB";

  const navigate = useNavigate();

  const [category, setCategory] = useState("popular");

  const { getPeople } = usePeople({ category });

  const people = useSelector((store) => store.people.people);
  const hasMore = useSelector((store) => store.people.peopleHasMore);

  let isFetching = false; // Local variable to prevent duplicate calls

  const throttledGetPeople = () => {
    if (isFetching) return; // Prevent fetching if already in progress
    isFetching = true;

    setTimeout(() => {
      getPeople();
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
          <span className="font-semibold text-xl whitespace-nowrap">
            Popular Peoples
          </span>
        </div>

        <div className="w-full">
          <TopNav />
        </div>
      </div>

      {/* MAIN CONTENT */}
      {people.length > 0 ? (
        <InfiniteScroll
          dataLength={people.length}
          next={throttledGetPeople} // Use the throttled version
          hasMore={hasMore}
          loader={<h1 className="text-center ">Loading.......</h1>}
          endMessage={<h1 className="text-center">No more Data</h1>}
        >
          <Cards data={people} title="person" />
        </InfiniteScroll>
      ) : (
        <CardsShimmer />
      )}
    </div>
  );
};

export default people;
