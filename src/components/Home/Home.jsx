import { useState, useEffect } from "react";
import Sidebar from "../Partials/Sidebar/Sidebar";
import MainContainer from "../Partials/MainContainer/MainContainer";
import Shimmer from "../Shimmer";
import { useDispatch } from "react-redux";
import { clearTrendingData } from "../../utils/Redux Store/trendingSlice";
import { useLocation } from "react-router-dom";
import { clearPopularData } from "../../utils/Redux Store/popularSlice";
import { clearMovieData } from "../../utils/Redux Store/movieSlice";
import { clearTvData } from "../../utils/Redux Store/tvSlice";
import { clearPeopleData } from "../../utils/Redux Store/peopleSlice";

const Home = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    document.title = "Home | Movie DB";
    // Simulate data loading or a delay
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2-second delay

    return () => clearTimeout(timeout); // Clean up the timeout
  }, []);

  useEffect(()=>{
    dispatch(clearTrendingData());
    dispatch(clearPopularData());
    dispatch(clearMovieData());
    dispatch(clearTvData());
    dispatch(clearPeopleData());
  }, [location])

  if (loading) {
    return (
      <div className="flex h-screen overflow-hidden">
        <Shimmer /> {/* Shimmer for the main container */}
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <MainContainer />
    </div>
  );
};

export default Home;
