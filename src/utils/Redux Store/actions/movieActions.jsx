import axiosInstance from "../../axios"
import { loadMovie } from "../movieInfoSlice";

export const asyncLoadMovie = (id) => async(dispatch, getState) => {
    try {
        const details = await axiosInstance.get(`/movie/${id}`);
        const externalIds = await axiosInstance.get(`/movie/${id}/external_ids`);
        const recommendations = await axiosInstance.get(`/movie/${id}/recommendations`);
        const similar = await axiosInstance.get(`/movie/${id}/similar`);
        const videos = await axiosInstance.get(`/movie/${id}/videos`);

        const wholeMovieData = {
            details: details.data,
            externalIds: externalIds.data,
            recommendations: recommendations.data.results,
            similar: similar.data.results,
            videos: videos.data.results.find(movie => movie.type === "Trailer"),
        }
        dispatch(loadMovie(wholeMovieData));

    } catch (error) {
        console.error(error);
    }
}