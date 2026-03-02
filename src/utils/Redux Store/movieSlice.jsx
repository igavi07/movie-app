import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
  name: "movie",
  initialState: {
    movie: [],
    movieHasMore: true,
  },
  reducers: {
    setMovieData: (state, action) => {
      const newData = action.payload;

      // Filter out existing items based on a unique 'id'
      const filteredData = newData.filter(
        (item) =>
          !state.movie.some((existingItem) => existingItem.id === item.id)
      );

      // Append the filtered data to the existing state
      state.movie = [...state.movie, ...filteredData];
    },
    clearMovieData: (state) => {
      state.movie = [];
    },
    setMovieHasMore: (state, action) => {
      state.movieHasMore = action.payload;
    },
  },
});

export const { setMovieData, clearMovieData, setMovieHasMore } =
  movieSlice.actions;
export default movieSlice.reducer;
