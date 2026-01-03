import React from 'react'

const Card = ({elem}) => {
  return (
    <div className='h-[50%] w-[25%] border rounded-xl  p-4'>
      <div className='h-48 w-full flex items-center justify-center overflow-hidden'><img src={elem.imageurl} alt="" className='object-cover w-full h-full' /></div>
     <div className='mt-4'><h2 className='capitalize'>{elem.name}</h2>
     <h2 className='capitalize'>{elem.designation}</h2>
      <h2 className='capitalize'>{elem.email}</h2>
      <h2 className='capitalize'>{elem.mobile}</h2></div>
    </div>
  )
}

export default Card
