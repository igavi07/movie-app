const CardsShimmer = () => {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 mt-10 px-10 pb-10 gap-7">
        {Array(20)
          .fill("")
          .map((_, index) => (
            <div
              key={index}
              className="h-[300px] bg-[#1e1e27] animate-pulse rounded-lg"
            >
              <div className="w-full h-3/5 bg-slate-700 rounded-t-lg"></div>
              <div className="p-4">
                <div className="h-4 bg-slate-600 rounded mb-2"></div>
                <div className="h-4 bg-slate-600 rounded w-3/4"></div>
              </div>
            </div>
          ))}
      </div>
    );
  };
  
  export default CardsShimmer;
  