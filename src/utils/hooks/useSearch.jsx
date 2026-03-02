import { useEffect, useState } from "react";
import axiosInstance from "../axios";
import { useDispatch } from "react-redux";
import { setSearchResult, clearSearchResult } from "../Redux Store/searchSlice";

const useSearch = ({ search }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    //controller if typing fast to abort the request
    const controller = new AbortController();

    //deboucing applied
    const timer = setTimeout(() => {
      const fetchData = async () => {
        if (!search || search.trim() === "") {
          dispatch(clearSearchResult());
          return;
        }

        try {
          const response = await axiosInstance.get(
            `/search/multi?query=${search}`,
            {
              signal: controller.signal,
            }
          );
          dispatch(setSearchResult(response.data.results));
        } catch (error) {
          if (error.name === "AbortError") {
            dispatch(clearSearchResult());
          } else {
            // console.log(error);
            dispatch(clearSearchResult());
          }
        }
      };

      fetchData();
    }, 300  );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);
};

export default useSearch;
