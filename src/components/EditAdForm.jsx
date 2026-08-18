import mountain_img from "../assets/mountain.png";

const EditAdForm = () => {
  return (
    <div className="w-full max-w-md md:max-w-4xl lg:max-w-6xl mx-auto rounded-xl p-4 md:p-6 lg:p-8 space-y-6 mt-8 md:mt-10">
      
      {/* Add Image Section */}
      <div className="flex items-center justify-between">
        <button className="flex items-center space-x-2 font-semibold text-sm md:text-base">
          <span>Add your image</span>
          <span className="text-xl md:text-2xl">＋</span>
        </button>

        <button className="bg-green-800 text-white px-4 md:px-6 py-1.5 w-32 md:w-36 rounded-full text-sm md:text-base font-medium">
          Status
        </button>
      </div>

      {/* Sample Image */}
      <div className="w-full h-40 md:h-56 lg:h-64 rounded-xl overflow-hidden">
        <img
          src={mountain_img}
          alt="Ad Preview"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title and Description */}
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          className="w-full border border-gray-300 rounded-md px-4 py-2 md:py-3 text-sm md:text-base"
        />

        <textarea
          placeholder="Description"
          className="w-full border border-gray-300 rounded-md px-4 py-2 md:py-3 text-sm md:text-base resize-none"
          rows={4}
        />
      </div>

      {/* Schedule Section */}
      <div className="space-y-4">
        <label className="text-sm md:text-base font-semibold text-gray-700">
          Schedule
        </label>

        <div>
          <label className="text-sm md:text-base text-gray-600">From</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
            <input
              type="date"
              defaultValue="2020-12-12"
              className="w-full border border-gray-300 rounded-md px-3 py-2 md:py-3 text-sm md:text-base"
            />
            <input
              type="time"
              defaultValue="12:00"
              className="w-full border border-gray-300 rounded-md px-3 py-2 md:py-3 text-sm md:text-base"
            />
          </div>
        </div>

        <div>
          <label className="text-sm md:text-base text-gray-600">To</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
            <input
              type="date"
              defaultValue="2020-12-12"
              className="w-full border border-gray-300 rounded-md px-3 py-2 md:py-3 text-sm md:text-base"
            />
            <input
              type="time"
              defaultValue="12:00"
              className="w-full border border-gray-300 rounded-md px-3 py-2 md:py-3 text-sm md:text-base"
            />
          </div>
        </div>
      </div>

      {/* Target Area */}
      <div>
        <label className="text-sm md:text-base font-semibold text-gray-700">
          Target Area
        </label>
        <select className="w-full border border-gray-300 rounded-md px-3 py-2 md:py-3 text-sm md:text-base mt-1">
          <option>upto 5 km radius</option>
        </select>
      </div>

      {/* Cost Summary */}
      <div className="text-sm md:text-base text-gray-700 space-y-1">
        <p>
          Total number of Days:{" "}
          <span className="font-semibold">30</span>
        </p>
        <p>
          Estimated Price:{" "}
          <span className="font-semibold">Rs 350/-</span>
        </p>
      </div>

      {/* Confirm Button */}
      <div className="flex justify-center pt-2">
        <button className="px-8 md:px-12 py-2.5 md:py-3 bg-black text-white rounded-full font-semibold text-sm md:text-base">
          Confirm and Pay
        </button>
      </div>
    </div>
  );
};

export default EditAdForm;
