import { Link } from "react-router-dom";
import { TMDB_IMAGE_URL } from "../../constants/constants";

const Card = ({ data, title }) => {
  return (
    <Link
    to={`/${data.media_type ? data.media_type : title}/details/${data.id}`}
    key={data?.id}
    className="group cursor-pointer transition-transform duration-200 hover:scale-105 flex-shrink-0"
  >
      <div className="relative overflow-hidden rounded-lg shadow-lg">
        {/* Item poster image */}
        <img
          className="w-full aspect-[2/3] object-cover"
          src={
            data?.poster_path
              ? `${TMDB_IMAGE_URL}${data.poster_path}`
              : data?.profile_path
              ? `${TMDB_IMAGE_URL}${data.profile_path}`
              : "/path/to/placeholder/image.jpg"
          }
          alt={data?.title || data?.name || null}
        />
        {/* Overlay with item details on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-200 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 text-white text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-200">
            <h3 className="font-bold text-lg mb-2">
              {data?.title ||
                data?.name ||
                data.original_name ||
                data.original_title ||
                null}
            </h3>
            <p className="text-xs">
              {data?.overview ? data.overview.slice(0, 90) + ".." : null}
            </p>
            <p className="text-sm mt-2">
              {data?.release_date || data?.first_air_date || null}
            </p>
            {data?.vote_average && (
              <h3 className="">
                <span className="text-yellow-500 mr-1">★</span>
                {data?.vote_average.toFixed(1)}
              </h3>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;
