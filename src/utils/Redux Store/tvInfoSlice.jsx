import { createSlice } from "@reduxjs/toolkit";

const tvInfoSlice = createSlice({
    name: "tvInfo",
    initialState : {
        info: null,
        seasonId: null,
    },
    reducers: {
        loadTv: (state, action) => {
            state.info = action.payload;
        },
        removeTv: (state, action) => {
            state.info = null;
        },
        setSeasonId: (state, action) => {
            state.seasonId = action.payload;
        }
    }
})

export const {loadTv, removeTv, setSeasonId} = tvInfoSlice.actions;

export default tvInfoSlice.reducer;