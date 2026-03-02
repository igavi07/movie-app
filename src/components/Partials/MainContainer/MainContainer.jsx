import TopNav from "./TopNav";
import MainMovie from "./MainMovie";
import MainContainerTrending from "./MainContainerTrending";
import useMainMovie from "../../../utils/hooks/useMainMovie";
import useMainTrending from "../../../utils/hooks/useMainTrending";
import { useState } from "react";
import Shimmer from "../../Shimmer";
import MainContainerShimmer from "./MainContainerShimmer";

const MainContainer = () => {
  const [category, setCategory] = useState("all");
  const  {mainMovie} = useMainMovie();

  useMainTrending({category});

  if(mainMovie === null) return <MainContainerShimmer />
  return (
    <div className="w-5/6 overflow-y-scroll">
      <TopNav />
      <MainMovie data={mainMovie} />
      <MainContainerTrending func={setCategory} />
    </div>
  );
};

export default MainContainer;
