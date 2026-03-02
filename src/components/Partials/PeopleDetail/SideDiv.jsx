import React from "react";
import { TMDB_IMAGE_URL } from "../../../constants/constants";
import noimg from "/noimg.jpg"

const SideDiv = ({ data }) => {
  return (
    <div className="w-1/4 flex flex-col items-center justify-center gap-3 p-10 pr-0">
      {/* Profile Image */}
      <div className="h-[66%] w-[90%] rounded-2xl overflow-hidden">
        <img
          src={
            data?.profile_path
              ? `${TMDB_IMAGE_URL}${data.profile_path}`
              : noimg // Provide a default image if profile_path is not available
          }
          alt={data?.name || "Unknown"}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Information Section */}
      <div className="flex flex-col items-start gap-2 px-[5%]">
        {/* Also Known As */}
        {data?.also_known_as?.length > 0 && (
          <h1 className="text">
            Also known as{" "}
            <span
              className={`${
                data.also_known_as.length > 1 ? "" : "text-lg"
              } font-semibold`}
            >
              {data.also_known_as.join(", ")}
            </span>
          </h1>
        )}

        {/* Gender */}
        {data?.gender && (
          <h1 className="font-bold">{data.gender === 1 ? "Female" : "Male"}</h1>
        )}

        {/* Date of Birth */}
        {data?.birthday && (
          <h1 className="text-sm font-semibold">
            DOB:{" "}
            <span className="font-bold">
              {data.birthday} {data.place_of_birth && `( ${data.place_of_birth} )`}
            </span>
          </h1>
        )}

        {/* Death Day */}
        {data?.deathday && (
          <h1 className="text-sm font-semibold">
            DOD: <span className="font-bold">{data.deathday}</span>
          </h1>
        )}

        {/* Known For */}
        {data?.known_for_department && (
          <h1 className="font-semibold">
            Known For:{" "}
            <span className="font-bold text-lg">{data.known_for_department}</span>
          </h1>
        )}
      </div>
    </div>
  );
};

export default SideDiv;
