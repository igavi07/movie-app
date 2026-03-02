import { createSlice } from "@reduxjs/toolkit";

const seasonInfoSlice = createSlice({
    name: "seasonInfo",
    initialState : {
        info: null,
    },
    reducers: {
        loadSeason: (state, action) => {
            state.info = action.payload;
        },
        removeSeason: (state, action) => {
            state.info = null;
        }
    }
})

export const {loadSeason, removeSeason} = seasonInfoSlice.actions;

export default seasonInfoSlice.reducer;