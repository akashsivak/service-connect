import { FiEdit } from "react-icons/fi";
import { MdOutlineReceiptLong } from "react-icons/md";

const InvoiceTable = () => {
  return (
    <div className="p-6">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        
        {/* Table */}
        <table className="w-full text-sm text-gray-700">
          
          {/* Header */}
          <thead className="border-b text-gray-500">
            <tr>
              <th className="p-4">
                <input type="checkbox" />
              </th>
              <th className="text-left p-4">Sl.No</th>
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Invoice No</th>
              <th className="text-left p-4">Description / Remarks</th>
              <th className="text-center p-4">DR</th>
              <th className="text-center p-4">CR</th>
              <th className="text-center p-4">Invoice</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {[1, 2, 3, 4].map((item) => (
              <tr
                key={item}
                className="border-b last:border-none hover:bg-gray-50 transition"
              >
                <td className="p-4">
                  <input type="checkbox" />
                </td>
                <td className="p-4">{item}</td>
                <td className="p-4">xx/xx/xxxx</td>
                <td className="p-4">
                  {item === 1 ? "4954545" : item === 2 ? "4943434" : item ===3 ? "443439" : "4434349"}
                </td>
                <td className="p-4">
                  {item === 3 ? "Paid" : item ===4 ? "Description" : "Paid cash"}
                </td>
                <td className="p-4 text-center">
                  {item === 4 ? "4434349" : "0"}
                </td>
                <td className="p-4 text-center">
                  {item === 1 ? "4954545" : item === 2 ? "4943434" : item === 3 ? "443439" : "0"}
                </td>
                <td className="p-4 flex justify-center gap-3">
                  <MdOutlineReceiptLong className="cursor-pointer text-gray-600" />
                  <FiEdit className="cursor-pointer text-gray-600" />
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default InvoiceTable;
