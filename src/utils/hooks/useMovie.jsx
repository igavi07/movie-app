import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../axios";
import {
  clearMovieData,
  setMovieData,
  setMovieHasMore,
} from "../Redux Store/movieSlice";
import { useEffect, useState } from "react";

const useMovie = ({ category }) => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const movie = useSelector((store) => store.movie.movie);

  const refreshHandler = async () => {
      setPage(1);
      dispatch(clearMovieData());
      getMovie(1);
  };

  const getMovie = async (currentPage) => {
    try {
        console.log("page = " + page + "; currentPage = " + currentPage);

      // Stop fetching if the length exceeds 250
      if (movie.length >= 250) {
        dispatch(setMovieHasMore(false));
        return;
      }

      const response = await axiosInstance.get(
        `/movie/${category}?page=${currentPage || page}`
      );

      if (response.data.results.length > 0) {
        dispatch(setMovieData(response.data.results));
        setPage((prevPage) => prevPage + 1);
      } else {
        dispatch(setMovieHasMore(false));
      }
    } catch (error) {
      console.error("Error fetching movie data:", error);
      dispatch(setMovieHasMore(false)); // Prevent infinite loading if error occurs
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  return { getMovie };
};

export default useMovie;
