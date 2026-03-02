import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    initialState: {
        searchResult: [],
    },
    reducers: {
        setSearchResult: (state, action) => {
            state.searchResult = action.payload;
        },
        clearSearchResult: (state) => {
            state.searchResult = [];
        },
    },
});

export const { setSearchResult, clearSearchResult } = searchSlice.actions;
export default searchSlice.reducer;