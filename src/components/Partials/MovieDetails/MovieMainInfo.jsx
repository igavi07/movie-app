import { Link, useLocation } from "react-router-dom";
import { TMDB_IMAGE_URL } from "../../../constants/constants";
import {  FaImdb, FaInstagram, FaWikipediaW } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const MovieMainInfo = ({ info, externalIds }) => {
  const { pathname } = useLocation();
  
  return (
    <div
      className="relative h-full"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url(${TMDB_IMAGE_URL}${info.backdrop_path})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* Main Content */}
      <div className="max-full h-screen flex items-center mx-auto px-10">
        <div className="flex flex-col items-center md:flex-row gap-8">
          {/* Poster */}
          <div className="w-72 h-[25rem] rounded-xl shadow-2xl flex-shrink-0 overflow-hidden">
            <img
              src={`${TMDB_IMAGE_URL}${info.poster_path}`}
              alt={info.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute bottom-10 h-20 w-60 flex justify-between items-center">
           {externalIds.imdb_id &&  <a target="_blank" href={`https://www.imdb.com/title/${externalIds.imdb_id}`} className="" title="IMDB"><FaImdb className="h-10 w-10" /></a>}
           {externalIds.wikidata_id &&  <a target="_blank" href={`https://www.wikidata.org/wiki/${externalIds.wikidata_id}`} className="" title="WIKIPEDIA"><FaWikipediaW className="h-10 w-10" /></a>}
           {externalIds.twitter_id &&  <a target="_blank" href={`https://x.com/${externalIds.twitter_id}`} className="" title="TWITTER"><BsTwitterX className="h-8 w-10" /></a>}
           {externalIds.instagram_id &&  <a target="_blank" href={`https://instagram.com/${externalIds.instagram_id}`} className="" title="INSTAGRAM"><FaInstagram className="h-10 w-10" /></a>}
          </div>

          {/* Movie Details */}
          <div className="flex-grow">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {info.title}
              <span className="text-2xl text-gray-400 ml-4">
                ({new Date(info.release_date).getFullYear()})
              </span>
            </h1>

            {/* Metadata Row */}
            <div className="flex items-center gap-4 text-gray-300 mb-6">
              <span className="px-2 py-1 bg-yellow-500 text-black rounded font-semibold">
                {info.vote_average.toFixed(1)} ★
              </span>
              <span>{info.runtime} min</span>
              <span>{info.release_date}</span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {info.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 select-none bg-zinc-800 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Tagline */}
            {info.tagline && (
              <p className="text-xl italic text-gray-200 mb-4">
                "{info.tagline}"
              </p>
            )}

            {/* Overview */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Overview</h2>
              <p className="text-gray-300 leading-relaxed text-sm">
                {info.overview}
              </p>
            </div>

            <Link to={`${pathname}/trailer`}>
              <button className="px-3 py-2 bg-[#25283d] hover:bg-[#3e425f] transition-all duration-300 rounded-lg mb-5">
                Watch Trailer
              </button>
            </Link>

            {/* Additional Details */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <h3 className="text-gray-400">Status</h3>
                <p>{info.status}</p>
              </div>
              <div>
                <h3 className="text-gray-400">Budget</h3>
                <p>
                  {info.budget ? "$" + info.budget.toLocaleString() : "N/A"}
                </p>
              </div>
              <div>
                <h3 className="text-gray-400">Revenue</h3>
                <p>
                  {info.revenue ? "$" + info.revenue.toLocaleString() : "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieMainInfo;
