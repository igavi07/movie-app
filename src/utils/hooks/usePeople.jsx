import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../axios";
import {
  clearPeopleData,
  setPeopleData,
  setPeopleHasMore,
} from "../Redux Store/peopleSlice";
import { useEffect, useState } from "react";

const usePeople = ({ category }) => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const people = useSelector((store) => store.people.people);

  const refreshHandler = async () => {
      setPage(1);
      dispatch(clearPeopleData());
      getPeople(1);
  };

  const getPeople = async (currentPage) => {
    try {
        console.log("page = " + page + "; currentPage = " + currentPage);

      // Stop fetching if the length exceeds 250
      if (people.length >= 250) {
        dispatch(setPeopleHasMore(false));
        return;
      }

      const response = await axiosInstance.get(
        `/person/${category}?page=${currentPage || page}`
      );

      if (response.data.results.length > 0) {
        dispatch(setPeopleData(response.data.results));
        setPage((prevPage) => prevPage + 1);
      } else {
        dispatch(setPeopleHasMore(false));
      }
    } catch (error) {
      console.error("Error fetching people data:", error);
      dispatch(setPeopleHasMore(false)); // Prevent infinite loading if error occurs
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  return { getPeople };
};

export default usePeople;
