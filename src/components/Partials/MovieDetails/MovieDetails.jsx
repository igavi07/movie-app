import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncLoadMovie } from "../../../utils/Redux Store/actions/movieActions";
import { data, Outlet, useNavigate, useParams } from "react-router-dom";
import Shimmer from "../../Shimmer";
import MovieMainInfo from "./MovieMainInfo";
import MovieRecommendations from "./MovieRecommendations";
import { removeMovie } from "../../../utils/Redux Store/movieInfoSlice";
import { FaArrowLeft } from "react-icons/fa";

const MovieDetails = () => {
  document.title= "Movie | MovieDB"
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { info } = useSelector((store) => store.movieInfo);

  useEffect(() => {
    dispatch(removeMovie());
    dispatch(asyncLoadMovie(id));
  }, [id]);

  return info ? (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-black text-white">
      <div onClick={()=>navigate(-1)} className="cursor-pointer z-[100] absolute top-10 left-10 flex gap-2 items-center"><FaArrowLeft /> Back</div>
      <MovieMainInfo info={info.details} externalIds={info.externalIds} />
      <MovieRecommendations data={info?.recommendations?.length ? info.recommendations : info?.similar || []} />
      <Outlet />
    </div>
  ) : (
    <Shimmer />
  );
};

export default MovieDetails;
