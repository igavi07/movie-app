import React, { useEffect } from "react";
import ReactPlayer from "react-player/youtube";
import { useSelector } from "react-redux";
import { RxCross2 } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const SeasonTrailer = () => {
  const navigate = useNavigate();
  const trailer = useSelector((store) => store.seasonInfo.info.videos);

  useEffect(() => {
    // Disable body scroll
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    // Cleanup to restore overflow when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="h-screen w-full bg-[rgba(0,0,0,0.9)] absolute top-0 left-0 flex justify-center items-center">
      <span
        onClick={() => navigate(-1)}
        className="absolute p-4 hover:bg-zinc-600 transition-all duration-300 rounded-full top-10 right-20 text-xl cursor-pointer"
      >
        <RxCross2 />
      </span>
      {trailer ? (
        <ReactPlayer
          url={`https://www.youtube.com/watch?v=${trailer.key}?enablejsapi=1`}
          playing
          controls
          loop={true}
          width="80%"
          height="80%"
          className="react-player"
        />
      ) : (
        <h1 className="font-bold text-3xl">404 : Trailer not found</h1>
      )}
    </div>
  );
};

export default SeasonTrailer;
