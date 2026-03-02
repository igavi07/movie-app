import noimg from "/noimg.jpg"
import { TMDB_IMAGE_URL } from "../../../constants/constants";
import { MdOutlineStar } from "react-icons/md";

const EpisodeCard = ({ data}) => {
  return (
    <div
      key={data.id}
      className="group cursor-pointer transition-transform duration-300 hover:scale-105 flex-shrink-0"
    >
      <div className="relative overflow-hidden rounded-lg shadow-lg w-[240px]">
        {/* Item poster image */}
        <img
          className="w-full h-[300px] object-cover"
          src={
            data.still_path
              ? TMDB_IMAGE_URL + data.still_path : noimg
          }
          alt={data.title || data.name}
        />
        {/* Overlay with item details on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 text-white text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <p className="font-semibold">Episode - {data.episode_number}</p>
            <h3 className="font-bold text-lg mb-2">
              {data.title || data.name}
            </h3>
            <p className="text-xs ">{data.overview.slice(0, 90) + ".."}</p>
            <p className="flex items-center justify-center gap-1"><MdOutlineStar className="text-yellow-400" />{data.vote_average?.toFixed(1) || "N/A"}</p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default EpisodeCard;
