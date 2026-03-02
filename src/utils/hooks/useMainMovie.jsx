import { useEffect, useState } from "react";
import axiosInstance from "../axios";

const useMainMovie = () => {
    const [mainMovie, setMainMovie] = useState(null);
    const getMainMovie = async () => {
        const response = await axiosInstance.get("/trending/all/day");
        setMainMovie(response.data.results[Math.floor(Math.random() * response.data.results.length)]);
    };

    useEffect(() => {
        getMainMovie();
    }, []);

    return {mainMovie};
};  

export default useMainMovie;
