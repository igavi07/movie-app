import axiosInstance from "../../axios"
import { loadTv } from "../tvInfoSlice";

export const asyncLoadTv = (id) => async(dispatch, getState) => {
    try {
        const details = await axiosInstance.get(`/tv/${id}`);
        const recommendations = await axiosInstance.get(`/tv/${id}/recommendations`);
        const similar = await axiosInstance.get(`/tv/${id}/similar`);
        const videos = await axiosInstance.get(`/tv/${id}/videos`);

        const wholeTvData = {
            details: details.data,
            recommendations: recommendations.data.results,
            similar: similar.data.results,
            videos: videos.data.results.find(tv => tv.type === "Trailer"),
        }
        dispatch(loadTv(wholeTvData));

    } catch (error) {
        console.error(error);
    }
}