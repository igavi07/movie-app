import axiosInstance from "../../axios"
import { loadSeason } from "../seasonInfoSlice";

export const asyncLoadSeason = (id, seasonNumber) => async(dispatch, getState) => {
    try {
        const details = await axiosInstance.get(`/tv/${id}/season/${seasonNumber}`);
        const videos = await axiosInstance.get(`/tv/${id}/season/${seasonNumber}/videos`);

        const wholeSeasonData = {
            details: details.data,
            videos: videos.data.results.find(video => video.type === "Trailer" || video.type === "Teaser" ),
        }
        dispatch(loadSeason(wholeSeasonData));
    } catch (error) {
        console.log("The error is "+ error);
    }
}