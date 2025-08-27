import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux'
import { addItem } from '../redux/cartSlice';
import { removeItem } from '../redux/cartSlice';
function Card({name, image, id, price, type}) {
  let dispatch = useDispatch()
  return (
    <div className='w-[220px] h-[330px] bg-white p-3 rounded-lg flex flex-col gap-3 
    shadow-lg hover:border-2 border-green-300 '>
      <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
<img src={image} alt="" className='object-cover'/>
      </div>
      <div className='font-semibold text-lg'>
        {name}
      </div>
      <div className='w-full flex justify-between items-center'>
        <div className='text-lg font-bold text-green-500'>Rs {price}/-</div>
        <div className=' flex justify-center items-center gap-2 text-green-500 text-lg 
        font-semibold'>{type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />} <span>{type}</span></div>
      </div>
      <button className='w-[100%] p-3 bg-green-400 rounded-lg text-white
       hover:bg-green-500 transition-all' onClick={() => 
       {dispatch(addItem({ id:id,name:name, price:price, image:image, qty:1}));
       toast.success("Item added")}
       }>Add to dish</button>
    </div>
  )
}

export default Card