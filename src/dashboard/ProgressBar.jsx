import React from 'react'

const ProgressBar = ({ value, max = 100, color = 'primary'}) => {
  const percentage = Math.min((value / max) * 100, 100);

  const colorClasses = {
    primary: "bg-[#4f46e5]",
    secondary: "bg-[#6366f1]",
    success: "bg-green-500",
    warning: "bg-yellow-500",
    danger: "bg-red-500"
  };

  return (
    <div className='w-full bg-gray-200 rounded-full h-4'>
      <div 
      className={`${colorClasses[color] || colorClasses.primary} h-4 rounded-full transition-all duration-300 ease-in-out`}
      style={{ width: `${percentage}%`}}
      ></div>
    </div>
  )
}

export default ProgressBar