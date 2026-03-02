import { createSlice } from "@reduxjs/toolkit";

const trendingSlice = createSlice({
  name: "trending",
  initialState: {
    trending: [],
    trendingHasMore: true,
  },
  reducers: {
    setTrendingData: (state, action) => {
      const newData = action.payload;

      // Filter out existing items based on a unique 'id'
      const filteredData = newData.filter(
        (item) =>
          !state.trending.some((existingItem) => existingItem.id === item.id)
      );

      // Append the filtered data to the existing state
      state.trending = [...state.trending, ...filteredData];
    },
    clearTrendingData: (state) => {
      state.trending = [];
    },
    setTrendingHasMore: (state, action) => {
      state.trendingHasMore = action.payload;
    },
  },
});

export const { setTrendingData, clearTrendingData, setTrendingHasMore } =
  trendingSlice.actions;
export default trendingSlice.reducer;
