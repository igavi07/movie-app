import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../axios";
import { useEffect, useState } from "react";
import { clearPopularData, setPopularData, setPopularHasMore } from "../Redux Store/popularSlice";

const usePopular = ({ category }) => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const popular = useSelector((store) => store.popular.popular);

  const refreshHandler = async () => {
      setPage(1);
      dispatch(clearPopularData());
      await getPopular(1);
  };

  const getPopular = async (currentPage) => {
    try {
      // Stop fetching if the length exceeds 250
      if (popular.length >= 250) {
        dispatch(setPopularHasMore(false));
        return;
      }

      const response = await axiosInstance.get(
        `/${category}/popular?page=${currentPage || page}`
      );

      if (response.data.results.length > 0) {
        dispatch(setPopularData(response.data.results));
        setPage((prevPage) => prevPage + 1);
      } else {
        dispatch(setPopularHasMore(false));
      }
    } catch (error) {
      console.error("Error fetching popular data:", error);
      dispatch(setPopularHasMore(false)); // Prevent infinite loading if error occurs
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  return { getPopular };
};

export default usePopular;
