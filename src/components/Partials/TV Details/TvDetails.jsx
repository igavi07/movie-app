import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncLoadTv } from "../../../utils/Redux Store/actions/tvActions";
import { data, Outlet, useNavigate, useParams } from "react-router-dom";
import Shimmer from "../../Shimmer";
import TvMainInfo from "./TvMainInfo";
import TvRecommendations from "./TvRecommendations";
import { removeTv, setSeasonId } from "../../../utils/Redux Store/tvInfoSlice";
import { FaArrowLeft } from "react-icons/fa";
import TvSeasons from "./TvSeasons";

const TvDetails = () => {
  document.title= "TV Show | MovieDB"

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { info } = useSelector((store) => store.tvInfo);

  useEffect(() => {
    dispatch(removeTv());
    dispatch(asyncLoadTv(id));
    dispatch(setSeasonId(id));
  }, [id]);

  return info ? (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-black text-white">
      <div onClick={()=>navigate(-1)} className="cursor-pointer z-[100] absolute top-10 left-10 flex gap-2 items-center"><FaArrowLeft /> Back</div>
      <TvMainInfo info={info.details} />
      <TvSeasons data={info.details.seasons} seriesId={info.details.id} />
      <TvRecommendations data={info?.recommendations?.length ? info.recommendations : info?.similar || []} />
      <Outlet />
    </div>
  ) : (
    <Shimmer />
  );
};

export default TvDetails;
