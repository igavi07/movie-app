import { createSlice } from "@reduxjs/toolkit";

const tvSlice = createSlice({
  name: "tv",
  initialState: {
    tv: [],
    tvHasMore: true,
  },
  reducers: {
    setTvData: (state, action) => {
      const newData = action.payload;

      // Filter out existing items based on a unique 'id'
      const filteredData = newData.filter(
        (item) =>
          !state.tv.some((existingItem) => existingItem.id === item.id)
      );

      // Append the filtered data to the existing state
      state.tv = [...state.tv, ...filteredData];
    },
    clearTvData: (state) => {
      state.tv = [];
    },
    setTvHasMore: (state, action) => {
      state.tvHasMore = action.payload;
    },
  },
});

export const { setTvData, clearTvData, setTvHasMore } =
  tvSlice.actions;
export default tvSlice.reducer;
