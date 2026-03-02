import { createSlice } from "@reduxjs/toolkit";

const peopleInfoSlice = createSlice({
    name: "peopleInfo",
    initialState : {
        info: null,
    },
    reducers: {
        loadPeople: (state, action) => {
            state.info = action.payload;
        },
        removePeople: (state, action) => {
            state.info = null;
        }
    }
})

export const {loadPeople, removePeople} = peopleInfoSlice.actions;

export default peopleInfoSlice.reducer;