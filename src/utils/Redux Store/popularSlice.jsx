import { createSlice } from "@reduxjs/toolkit";

const popularSlice = createSlice({
  name: "popular",
  initialState: {
    popular: [],
    popularHasMore: true,
  },
  reducers: {
    setPopularData: (state, action) => {
      const newData = action.payload;

      // Filter out existing items based on a unique 'id'
      const filteredData = newData.filter(
        (item) =>
          !state.popular.some((existingItem) => existingItem.id === item.id)
      );

      // Append the filtered data to the existing state
      state.popular = [...state.popular, ...filteredData];
    },
    clearPopularData: (state) => {
      state.popular = [];
    },
    setPopularHasMore: (state, action) => {
      state.popularHasMore = action.payload;
    },
  },
});

export const { setPopularData, clearPopularData, setPopularHasMore } =
  popularSlice.actions;
export default popularSlice.reducer;
