import { configureStore } from "@reduxjs/toolkit";
import searchSlice from "./searchSlice";
import mainContainerTrendingSlice from "./mainContainerTrendingSlice";
import trendingSlice from "./trendingSlice";
import popularSlice from "./popularSlice";
import movieSlice from "./movieSlice";
import tvSlice from "./tvSlice";
import peopleSlice from "./peopleSlice";
import movieInfoSlice from "./movieInfoSlice";
import peopleInfoSlice from "./peopleInfoSlice";
import tvInfoSlice from "./tvInfoSlice";
import seasonInfoSlice from "./seasonInfoSlice";


const appStore = configureStore({
  reducer: {
    search: searchSlice,
    mainContainerTrending: mainContainerTrendingSlice,
    trending: trendingSlice,
    popular: popularSlice,
    movie: movieSlice,
    tv: tvSlice,
    people: peopleSlice,
    movieInfo: movieInfoSlice,
    tvInfo: tvInfoSlice,
    peopleInfo: peopleInfoSlice,
    seasonInfo: seasonInfoSlice,
  },
});

export default appStore;
