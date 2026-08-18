
import { ArrowLeftIcon, PhoneIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid';

const AppHeader = () => (
  <div className="flex items-center justify-between p-4 ">
    <div className="flex items-center gap-2">
      <ArrowLeftIcon className="w-5 h-5 text-gray-700" />
      <h2 className="text-lg font-semibold text-gray-800">Virginia M. Patterson</h2>
    </div>
    <div className="flex gap-4">
      <PhoneIcon className="w-5 h-5 text-gray-700" />
      <MagnifyingGlassIcon className="w-5 h-5 text-gray-700" />
    </div>
  </div>
);

export default AppHeader;
