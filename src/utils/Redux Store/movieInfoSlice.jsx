import { createSlice } from "@reduxjs/toolkit";

const movieInfoSlice = createSlice({
    name: "movieInfo",
    initialState : {
        info: null,
    },
    reducers: {
        loadMovie: (state, action) => {
            state.info = action.payload;
        },
        removeMovie: (state, action) => {
            state.info = null;
        }
    }
})

export const {loadMovie, removeMovie} = movieInfoSlice.actions;

export default movieInfoSlice.reducer;