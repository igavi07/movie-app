import React from "react";
import Dropdown from "../Dropdown";
import noimg from "/noimg.jpg";
import { TMDB_IMAGE_URL } from "../../../constants/constants";

const MainDiv = ({ data, setCategory }) => {
  const { details, credits } = data;

  return (
    <div className="w-3/4 overflow-y-scroll p-10 pl-0 flex flex-col justify-center">
      {/* Title and Biography Section */}
      <div className="flex flex-col gap-4">
        <h1 className="font-bold text-3xl">{details?.name || "No Name Available"}</h1>
        <p className="opacity-80 text-sm">
          {details?.biography || "No biography available for this person."}
        </p>
      </div>

      {/* Credits Section */}
      <div className="mt-3">
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-xl">Credits</h1>
          <Dropdown
            title="Category"
            options={["tv", "movie"]}
            func={setCategory}
          />
        </div>

        <div className="border border-zinc-500 rounded-lg mt-3 h-[22rem] overflow-y-scroll p-4 flex flex-col">
          {credits?.cast?.length > 0 ? (
            credits.cast.map((cast) => (
              <div key={cast.id} className="flex gap-5 border-b border-zinc-700 py-2">
                {/* Image */}
                <img
                  className="h-24 w-24 rounded-full object-cover"
                  src={
                    cast.poster_path
                      ? `${TMDB_IMAGE_URL}${cast.poster_path}`
                      : cast.backdrop_path
                      ? `${TMDB_IMAGE_URL}${cast.backdrop_path}`
                      : noimg
                  }
                  alt={cast.title || "No Image"}
                />

                {/* Cast Details */}
                <div className="flex flex-col justify-center">
                  <h1 className="font-semibold">
                    Title:{" "}
                    <span className="font-bold">
                      {cast.title || cast.original_title || "Unknown Title"}
                    </span>
                  </h1>
                  <h1 className="font-semibold">
                    Character:{" "}
                    <span className="font-bold">
                      {cast.character || "Unknown Character"}
                    </span>
                  </h1>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500">
              No credits available for this person.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainDiv;
