import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncLoadSeason } from "../../../utils/Redux Store/actions/seasonActions";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import Shimmer from "../../Shimmer";
import SeasonMainInfo from "./SeasonMainInfo";
import { removeSeason } from "../../../utils/Redux Store/seasonInfoSlice";
import { FaArrowLeft } from "react-icons/fa";
import SeasonEpisodes from "./SeasonEpisodes";

const SeasonDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const id = useSelector((store) => store.tvInfo.seasonId) || useParams().id;
  const {seasonNumber} = useParams();
  const { info } = useSelector((store) => store.seasonInfo);

  useEffect(() => {
    dispatch(removeSeason());
    dispatch(asyncLoadSeason(id, seasonNumber));
  }, [id]);

  return info ? (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-black text-white relative">
      <div onClick={()=>navigate(-1)} className="cursor-pointer z-[100] absolute top-10 left-10 flex gap-2 items-center"><FaArrowLeft /> Back</div>
      <SeasonMainInfo info={info.details} />
      <SeasonEpisodes data={info.details.episodes} />
      <Outlet />
    </div>
  ) : (
    <Shimmer />
  );
};

export default SeasonDetails;
