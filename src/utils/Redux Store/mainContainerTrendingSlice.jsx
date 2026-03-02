import { createSlice } from "@reduxjs/toolkit";

const mainContainerTrendingSlice = createSlice({
    name: "mainContainerTrending",
    initialState: {
        trending: [],
    },
    reducers: {
        setTrending: (state, action) => {
            state.trending = action.payload;
        },
    },
});

export const { setTrending } = mainContainerTrendingSlice.actions;
export default mainContainerTrendingSlice.reducer;
