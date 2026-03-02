import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home/Home";
import { Provider } from "react-redux";
import appStore from "./utils/Redux Store/appStore";
import Trending from "./components/Trending";
import Popular from "./components/Popular";
import Movie from "./components/Movie";
import TV from "./components/TV";
import People from "./components/People";
import About from "./components/About";
import Contact from "./components/Contact";
import MovieDetails from "./components/Partials/MovieDetails/MovieDetails";
import TvDetails from "./components/Partials/TV Details/TvDetails";
import PeopleDetails from "./components/Partials/PeopleDetail/PeopleDetails";
import Trailer from "./components/Partials/MovieDetails/Trailer";
import SeasonDetails from "./components/Partials/TV Details/SeasonDetails";
import TvTrailer from "./components/Partials/TV Details/TvTrailer";
import SeasonTrailer from "./components/Partials/TV Details/SeasonTrailer";
import Error from "./components/Error";

const App = () => {
  const appRouter = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/trending", element: <Trending /> },
    { path: "/popular", element: <Popular /> },
    { path: "/movie", element: <Movie /> },
    { path: "/tv", element: <TV /> },
    { path: "/people", element: <People /> },
    {
      path: "/movie/details/:id",
      element: <MovieDetails />,
      children: [{ path: "/movie/details/:id/trailer", element: <Trailer /> }],
    },
    {
      path: "/tv/details/:id",
      element: <TvDetails />,
      children: [{ path: "/tv/details/:id/trailer", element: <TvTrailer /> }],
    },
    { path: "/person/details/:id", element: <PeopleDetails /> },
    { path: "/about", element: <About /> },
    { path: "/contact", element: <Contact /> },
    {
      path: "/tv/:id/season/:seasonNumber",
      element: <SeasonDetails />,
      children: [
        {
          path: "/tv/:id/season/:seasonNumber/trailer",
          element: <SeasonTrailer />,
        },
      ],
    },
    { path: "*", element: <Error /> },
  ]);

  return (
    <Provider store={appStore}>
      <div className="bg-[#1e1e27] text-slate-100">
        <RouterProvider router={appRouter} />
      </div>
    </Provider>
  );
};

export default App;
