import { Link } from "react-router-dom";
import { TMDB_IMAGE_URL } from "../../../constants/constants";

const MainMovie = ({ data }) => {
  if (data === null) return null;
  return (
    <div className="w-full h-[80vh] relative">
      <div className="relative w-full h-full">
        <img
          src={`${TMDB_IMAGE_URL}${data.backdrop_path}`}
          alt=""
          className="w-full h-full object-cover object-center brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30"></div>
      </div>
      <div className="absolute bottom-10 left-10 w-[25%] ">
        <h1 className="mb-2 text-white text-3xl font-bold">
          {data.title || data.name || data.original_title || data.original_name}
        </h1>
        <p className="text-white text-md">{data.overview.slice(0, 108)}...</p>
        <div className="flex gap-4 mt-4">
          <p className="text-slate-300 text-sm flex items-center gap-1">
            <span className="text-yellow-500">★</span>
            {data.vote_average.toFixed(1)}
          </p>
          <p className="text-slate-300 text-sm">
            {data.release_date || data.first_air_date}
          </p>
          <p className="text-slate-300 text-sm uppercase">{data.media_type}</p>
        </div>
        <Link
          to={`/${data.media_type}/details/${data.id}`}
          className="bg-[#4a4e69] text-slate-100 px-4 py-2 rounded-lg mt-3 text-sm inline-block"
        >
          Watch Trailer
        </Link>
      </div>
    </div>
  );
};

export default MainMovie;
