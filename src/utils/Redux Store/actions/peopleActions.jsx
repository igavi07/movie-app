import axiosInstance from "../../axios"
import { loadPeople } from "../peopleInfoSlice";

export const asyncLoadPeople = (id, category) => async(dispatch, getState) => {
    try {
        const details = await axiosInstance.get(`/person/${id}`);
        const credits = await axiosInstance.get(`/person/${id}/${category}_credits`);

        const wholePeopleData = {   
            details: details.data,
            credits: credits.data,
        }
        dispatch(loadPeople(wholePeopleData));
    } catch (error) {
        console.error(error);
    }
}