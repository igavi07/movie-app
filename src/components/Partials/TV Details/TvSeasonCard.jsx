import { Link } from "react-router-dom";
import { TMDB_IMAGE_URL } from "../../../constants/constants";
import noimg from "/noimg.jpg";

const TvSeasonCard = ({ data, title, seriesId, number }) => {
  return (
    <Link
      to={`/${title}/${seriesId}/season/${
        !isNaN(data.name.split(" ").at(-1))
          ? data.name.split(" ").at(-1)
          : number
      }`}
      key={data.id}
      className="group cursor-pointer transition-transform duration-300 hover:scale-105 flex-shrink-0"
    >
      <div className="relative overflow-hidden rounded-lg shadow-lg w-[240px]">
        {/* Item poster image */}
        <img
          className="w-full h-[300px] object-cover"
          src={data.poster_path ? TMDB_IMAGE_URL + data.poster_path : noimg}
          alt={data.title || data.name}
        />
        {/* Overlay with item details on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 text-white text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <h3 className="font-bold text-lg mb-2">
              {data.title || data.name}
            </h3>
            <p className="text-xs ">{data.overview.slice(0, 90) + ".."}</p>
            <p className="text-sm mt-2">
              {data.release_date || data.first_air_date}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TvSeasonCard;
