import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../axios";
import {
  clearTvData,
  setTvData,
  setTvHasMore,
} from "../Redux Store/tvSlice";
import { useEffect, useState } from "react";

const useTv = ({ category }) => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const tv = useSelector((store) => store.tv.tv);

  const refreshHandler = async () => {
      setPage(1);
      dispatch(clearTvData());
      getTv(1);
  };

  const getTv = async (currentPage) => {
    try {
        console.log("page = " + page + "; currentPage = " + currentPage);

      // Stop fetching if the length exceeds 250
      if (tv.length >= 250) {
        dispatch(setTvHasMore(false));
        return;
      }

      const response = await axiosInstance.get(
        `/tv/${category}?page=${currentPage || page}`
      );

      if (response.data.results.length > 0) {
        dispatch(setTvData(response.data.results));
        setPage((prevPage) => prevPage + 1);
      } else {
        dispatch(setTvHasMore(false));
      }
    } catch (error) {
      console.error("Error fetching tv data:", error);
      dispatch(setTvHasMore(false)); // Prevent infinite loading if error occurs
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  return { getTv };
};

export default useTv;
