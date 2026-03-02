import React from "react";

const Shimmer = () => {
  return (
    <div className="animate-pulse flex flex-col h-screen w-screen overflow-hidden bg-gray-900">
      {/* Sidebar Shimmer */}
      <div className="flex">
        <div className="w-60 bg-gray-800 h-screen p-4 space-y-4">
          <div className="h-8 bg-gray-700 rounded"></div>
          <div className="h-6 bg-gray-700 rounded w-3/4"></div>
          <div className="h-6 bg-gray-700 rounded w-3/4"></div>
          <div className="h-6 bg-gray-700 rounded w-3/4"></div>
          <div className="h-6 bg-gray-700 rounded w-2/4"></div>
        </div>

        {/* Main Content Shimmer */}
        <div className="flex-1 p-8">
          {/* Search Bar Shimmer */}
          <div className="h-10 bg-gray-700 rounded w-1/3 mb-6"></div>

          {/* Hero Section Shimmer */}
          <div className="h-64 bg-gray-800 rounded mb-6"></div>
          <div className="h-6 bg-gray-700 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-700 rounded w-1/3 mb-6"></div>

          {/* Trending Section Shimmer */}
          <div className="h-6 bg-gray-700 rounded w-1/4 mb-4"></div>
          <div className="flex gap-6 overflow-x-auto">
            {Array(5)
              .fill("")
              .map((_, index) => (
                <div key={index} className="flex-shrink-0 w-60">
                  <div className="h-40 bg-gray-800 rounded mb-4"></div>
                  <div className="h-6 bg-gray-700 rounded w-3/4"></div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shimmer;
