import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../axios";
import {
  clearTrendingData,
  setTrendingData,
  setTrendingHasMore,
} from "../Redux Store/trendingSlice";
import { useEffect, useState } from "react";

const useTrending = ({ category, time }) => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const trending = useSelector((store) => store.trending.trending);

  const refreshHandler = async () => {
    setPage(1);
    dispatch(clearTrendingData());
    await getTrending(1);
  };

  const getTrending = async (currentPage) => {
    try {
       // Stop fetching if the length exceeds 250
      if (trending.length >= 250) {
        dispatch(setTrendingHasMore(false));
        return;
      }

      const response = await axiosInstance.get(
        `/trending/${category}/${time}?page=${currentPage || page}`
      );

      if (response.data.results.length > 0) {
        dispatch(setTrendingData(response.data.results));
        setPage((prevPage) => prevPage + 1);
      } else {
        dispatch(setTrendingHasMore(false));
      }
    } catch (error) {
      console.error("Error fetching trending data:", error);
      dispatch(setTrendingHasMore(false)); // Prevent infinite loading if error occurs
    }
  };

  useEffect(() => {
    setPage(1);
    refreshHandler();
  }, [category, time]);

  return { getTrending };
};

export default useTrending;
