import React, { useState } from 'react'
import CourseItem28 from './CourseItem28'
import {useNavigate} from 'react-router-dom'
function PaymentSelection({ 
  price = 55, 
  courseName = "Enroll Course",
  onEnroll,
  onAddPayment 
}) {
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState(null);

  const paymentMethods = [
    { id: 'paypal', name: 'Paypal' },
    { id: 'googlepay', name: 'Google Pay' },
  ];

  return (
    <div className="flex flex-col min-h-[400px] px-2 py-2  relative gap-4">
      {/* Course Item */}
      <CourseItem28 
        category="Graphic Design" 
        title="Setup your Graphic Design.." 
      />

      {/* Title */}
      <h2 className="text-gray-500 text-sm font-medium mb-2">
        Select the Payment Methods you Want to Use
      </h2>

      {/* Payment Method Cards */}
      <div className="flex flex-col gap-3">
        {paymentMethods.map((method) => (
          <div
            key={method.id}
            onClick={() => setSelectedPayment(method.id)}
            className={`
              flex items-center justify-between 
              bg-white rounded-[16px] px-6 py-4 
              cursor-pointer transition-all duration-200
              border-2
              ${selectedPayment === method.id 
                ? 'border-[#1d1f2a] shadow-md' 
                : 'border-transparent shadow-sm hover:shadow-md'}
            `}
          >
            <span className="text-[#1d1f2a] text-base font-medium">
              {method.name}
            </span>
            
            {/* Radio Circle */}
            <div className={`
              w-6 h-6 rounded-full border-2 
              flex items-center justify-center
              transition-all duration-200
              ${selectedPayment === method.id 
                ? 'border-[#1d1f2a] bg-[#1d1f2a]' 
                : 'border-gray-300 bg-white'}
            `}>
              {selectedPayment === method.id && (
                <div className="w-2 h-2 rounded-full bg-white" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Spacer to push buttons to bottom */}
      <div className="flex-1 min-h-[150px]" />

      {/* Bottom Section - Add Button + Enroll Button */}
      <div className="flex flex-col items-end gap-4">
        {/* Floating Add Button */}
        <button
          onClick={()=>navigate('/pages66')}
          className="w-14 h-14 rounded-full bg-black flex items-center justify-center shadow-lg transition-colors"
        >
          <svg 
            className="w-6 h-6 text-white" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 4v16m8-8H4" 
            />
          </svg>
        </button>

        {/* Enroll Course Button */}
        <button
          onClick={()=>navigate('/pages63')}
          disabled={!selectedPayment}
          className={`
            w-full py-4 rounded-full 
            flex items-center justify-center
            text-white text-base font-semibold
            transition-all duration-200
            relative
            ${selectedPayment 
              ? 'bg-[#1d1f2a] hover:bg-[#2a2d3a]' 
              : 'bg-[#1d1f2a] opacity-90'}
          `}
        >
          <span>{courseName} - ${price}</span>
          
          {/* Arrow Circle - positioned at end */}
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center absolute right-4">
            <svg 
              className="w-4 h-4 text-black" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M14 5l7 7m0 0l-7 7m7-7H3" 
              />
            </svg>
          </div>
        </button>
      </div>
    </div>
  )
}

export default PaymentSelection