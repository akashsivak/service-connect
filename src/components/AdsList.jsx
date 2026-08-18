import AdItem from "./AdItem";

const AdsList = () => {
  return (
    <div className="min-h-screen w-full bg-gray-200 flex flex-col items-center pt-16 md:pt-20 px-4">
      
      {/* Toggle */}
      <div className="bg-[#7a726f] rounded-full flex w-full max-w-sm md:max-w-xl lg:max-w-2xl p-1 mb-6">
        <button className="flex-1 bg-white text-purple-700 font-semibold py-2 md:py-2.5 rounded-full text-sm md:text-base">
          Active
        </button>
        <button className="flex-1 text-white font-semibold py-2 md:py-2.5 text-sm md:text-base">
          Saved
        </button>
      </div>

      {/* Ads */}
<div className="
  w-full
  max-w-sm
  md:max-w-xl
  lg:max-w-4xl
  grid
  grid-cols-1
  lg:grid-cols-2
  gap-4
  md:gap-5
">
  <AdItem type="Card Ad" />
  <AdItem type="Banner Ad" />
</div>

      {/* Create Ad */}
      <button className="mt-8 md:mt-10 bg-[#1f2330] text-white px-8 md:px-12 py-3 md:py-4 rounded-full text-sm md:text-base font-medium shadow-lg">
        + Create Ad
      </button>
    </div>
  );
};

export default AdsList;
