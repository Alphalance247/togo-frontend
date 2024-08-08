import React from 'react'

const MainLayout = ({ children}) => {
  return (
    <div className="w-11/12 mx-auto text-gray-950 font-poppins">
        {children}
    </div>
  )
}

export default MainLayout