export default function Error403() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-center px-4 sm:px-6 lg:px-8">
      <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-yellow-200 mb-4">403</h1>
      <p className="text-xl sm:text-2xl font-semibold text-white mb-2">Access Denied</p>
      <p className="text-white mb-4 text-base sm:text-lg">
        Sorry, You don't have access to this page
      </p>

      {/* Card wrapping the button */}
       <div className="bg-white  shadow-lg rounded-xl p-1 w-full max-w-xs">
        <button className="w-full bg-black text-white font-medium flex items-center justify-center gap-1 py-2 rounded-lg text-base sm:text-lg transition">
          Go back to the Previous page
        </button>
      </div>
   </div>
  );
}
