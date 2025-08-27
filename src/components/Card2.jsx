import React from 'react'
import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { removeItem, increaseQty, decreaseQty } from '../redux/cartSlice';

function Card2({ id, name, image, price, qty }) {
  let dispatch = useDispatch();

  return (
    <div className='w-full h-[100px] p-3 shadow-md flex items-center justify-between rounded-lg'>
      
      <div className='flex items-center gap-4 w-[70%]'>
        
  
        <div className='w-[80px] h-[80px] overflow-hidden rounded-lg border'>
          <img src={image} alt={name} className='w-full h-full object-cover' />
        </div>

 
        <div className='flex flex-col justify-between flex-grow h-full'>
          <span className='text-lg font-semibold text-gray-700'>{name}</span>

          <div className='flex items-center w-[110px] h-[35px] rounded-lg overflow-hidden border-2 border-green-400'>
            <button
              className='w-[35px] h-full bg-white flex justify-center items-center text-green-500 hover:bg-gray-200'
              onClick={() => dispatch(decreaseQty(id))}
            >
              -
            </button>
            <span className='flex-1 h-full bg-slate-100 flex items-center justify-center text-green-500 font-semibold'>
              {qty}
            </span>
            <button
              className='w-[35px] h-full bg-white flex justify-center items-center text-green-500 hover:bg-gray-200'
              onClick={() => dispatch(increaseQty(id))}
            >
              +
            </button>
          </div>
        </div>
      </div>


      <div className='flex flex-col items-end justify-between h-full'>
        <span className='text-lg font-semibold text-green-500'>Rs {price}/-</span>
        <RiDeleteBin5Line
          className='w-[28px] h-[28px] text-red-500 hover:text-red-400 cursor-pointer'
          onClick={() => dispatch(removeItem(id))}
        />
      </div>
    </div>
  )
}

export default Card2;
