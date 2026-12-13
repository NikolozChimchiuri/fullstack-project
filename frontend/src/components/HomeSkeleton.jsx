function HomeSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 md:p-10 animate-pulse">
        {/* ზედა პატარა წარწერის სკელეტონი */}
        <div className="h-4 w-44 bg-slate-800 rounded-md mb-4"></div>

        {/* მთავარი სათაურის სკელეტონი */}
        <div className="h-9 w-72 bg-slate-800 rounded-lg mb-4"></div>

        {/* აღწერის ტექსტის სკელეტონი */}
        <div className="h-4 w-96 max-w-full bg-slate-800 rounded-md mb-8"></div>

        <hr className="border-slate-800 mb-8" />

        {/* 3 ბარათის სკელეტონი */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="p-6 bg-slate-800/40 border border-slate-800 rounded-xl"
            >
              <div className="h-6 w-28 bg-slate-800 rounded-md mb-3"></div>
              <div className="h-4 w-full bg-slate-800 rounded-md mb-2"></div>
              <div className="h-4 w-2/3 bg-slate-800 rounded-md"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomeSkeleton;