import { useEffect } from "react";
import axiosInstance from "../axios";
import { useDispatch } from "react-redux";
import { setTrending } from "../Redux Store/mainContainerTrendingSlice";

const useMainTrending = ({category}) => {
    const dispatch = useDispatch();
    const getTrending = async () => {
        const response = await axiosInstance.get(`/trending/${category}/day`);
        dispatch(setTrending(response.data.results));   
    };

    useEffect(() => {
        getTrending();
    }, [category]);
};

export default useMainTrending;
