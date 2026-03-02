import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { asyncLoadPeople } from "../../../utils/Redux Store/actions/peopleActions";
import { removePeople } from "../../../utils/Redux Store/peopleInfoSlice";
import Shimmer from "../../Shimmer";
import SideDiv from "./SideDiv";
import MainDiv from "./MainDiv";
import { FaArrowLeft } from "react-icons/fa";

const PeopleDetails = () => {
  document.title= "People | MovieDB"
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [category, setCategory] = useState("movie");

  const { info } = useSelector((store) => store.peopleInfo);
  console.log(info);
  useEffect(() => {
    dispatch(removePeople());
    dispatch(asyncLoadPeople(id, category));
  }, [id, category]);

  return info ? <div className="h-screen w-full flex gap-10 overflow-hidden">
    <div onClick={()=>navigate(-1)} className="cursor-pointer z-[100] absolute top-10 p-4 left-1 hover:bg-zinc-700 rounded-full flex gap-2 items-center"><FaArrowLeft /></div>
    <SideDiv data={info.details} />
    <MainDiv data={info} setCategory={setCategory} />
  </div> : <Shimmer />;
};

export default PeopleDetails;
