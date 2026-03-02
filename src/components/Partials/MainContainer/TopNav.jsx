import { CiSearch } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { Link } from "react-router-dom";
import useSearch from "../../../utils/hooks/useSearch";
import { TMDB_IMAGE_URL } from "../../../constants/constants";
import { useState } from "react";
import { MdOutlineImageNotSupported } from "react-icons/md";
import { useSelector } from "react-redux";

const TopNav = () => {
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  useSearch({ search });

  const searchResult = useSelector((state) => state.search.searchResult);

  return (
    <div className="w-full h-16 flex items-center justify-center relative">
      <CiSearch className="text-[1.6rem] text-[#f2e9e4]" />
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setTimeout(() => setIsFocused(false), 1000)}
        placeholder="Search"
        className="w-1/2 px-4 py-2 bg-transparent outline-none text-slate-300 placeholder:text-slate-300 placeholder:text-sm ml-3 mr-1 border border-slate-700 rounded-lg"
      />

      <div className="w-10 h-10 flex items-center justify-center">
        {search && (
          <RxCross2
            onClick={() => setSearch("")}
            className="text-4xl text-[#f2e9e4] hover:bg-[#4a4e69] p-2 rounded-full cursor-pointer transition-all duration-200"
          />
        )}
      </div>

      {isFocused && (
        <div className="absolute z-50 flex flex-col top-[85%] w-1/2 max-h-[45vh] mr-2 rounded-lg bg-[#4a4e69] overflow-y-auto ">
          {searchResult &&
            searchResult.map((item) => (
              <Link
                to={`/${item.media_type}/details/${item.id}`}
                key={item.id}
                className="flex items-center gap-2 px-4 py-3 hover:bg-[#6d728f] transition-all duration-200 border-b border-slate-700"
              >
                {item.poster_path || item.backdrop_path || item.profile_path ? (
                  <img
                    className="w-12 h-12 rounded-full"
                    src={`${TMDB_IMAGE_URL}${
                      item.poster_path ||
                      item.backdrop_path ||
                      item.profile_path
                    }`}
                    alt=""
                  />
                ) : (
                  <MdOutlineImageNotSupported className="text-4xl text-[#afaead]" />
                )}
                <span>
                  {item.title ||
                    item.name ||
                    item.original_name ||
                    item.original_title}
                </span>
              </Link>
            ))}
        </div>
      )}
    </div>
  );
};

export default TopNav;
