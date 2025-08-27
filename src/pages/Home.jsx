import React, { useContext } from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../../../../food-delivery-website/src/food'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import { useSelector } from 'react-redux'
import Card2 from '../components/Card2'
import { toast } from 'react-toastify'

function Home() {
  let { Cate, setCate, input, showCart, setShowCart } = useContext(dataContext);

  function filter(category) {
    if (category === "All") {
      setCate(food_items)
    } else {
      let newList = food_items.filter(
        (item) => item.food_category.toLowerCase() === category.toLowerCase()
      )
      setCate(newList)
    }
  }

  let items = useSelector(state => state.cart);

  let subtotal = items.reduce((total, item) => total + item.qty * item.price, 0)
  let deliveryFees = 20;
  let taxes = subtotal * 0.5 / 100;
  let total = Math.floor(subtotal + deliveryFees + taxes);

  return (
    <div className='bg-slate-200 w-full min-h-screen flex flex-col justify-between'>
      <div>
        <Nav />

        {!input && (
          <div className='flex flex-wrap justify-center items-center gap-5 w-full'>
            {Categories.map((item, index) => (
              <div
                key={index}
                className='w-[120px] h-[110px] bg-white flex flex-col justify-center items-center 
                rounded-md shadow-md text-gray-600 hover:bg-green-200 cursor-pointer transition-all
                duration-200'
                onClick={() => filter(item.name)}
              >
                {item.name}
                {item.icon}
              </div>
            ))}
          </div>
        )}

        <div className='flex flex-wrap justify-center items-center gap-5 p-2 pb-10 w-full'>
          {Cate.length > 0 ? (
            Cate.map((item) => (
              <Card
                key={item.id}
                name={item.food_name}
                image={item.food_image}
                id={item.id}
                price={item.price}
                type={item.food_type}
              />
            ))
          ) : (
            <div className='text-center text-2xl text-green-600 font-semibold pt-5'>No Dish Found</div>
          )}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className={`w-[100%] md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white  
      shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto
      ${showCart ? "translate-x-0" : "translate-x-full"}`}>

        <header className='w-[100%] flex justify-between items-center '>
          <span className='text-green-400 text-[18px] font-semibold '>Order items</span>
          <span
            className='w-[30px] h-[30px] text-green-400 text-[25px] font-semibold 
            cursor-pointer hover:text-gray-500'
            onClick={() => setShowCart(false)}
          >
            <RxCross2 />
          </span>
        </header>

        {items.length > 0 ? (
          <>
            <div className='w-full mt-9 flex flex-col gap-8'>
              {items.map((item) => (
                <Card2
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  image={item.image}
                  price={item.price}
                  qty={item.qty}
                />
              ))}
            </div>

            <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2'>
              <div className='flex justify-between w-full items-center'>
                <span className='text-lg font-semibold text-gray-600'>Subtotal:</span>
                <span className='text-lg font-semibold text-green-400'>Rs {subtotal}/-</span>
              </div>
              <div className='flex justify-between w-full items-center'>
                <span className='text-lg font-semibold text-gray-600'>Delivery Fees:</span>
                <span className='text-lg font-semibold text-green-400'>Rs {deliveryFees}/-</span>
              </div>
              <div className='flex justify-between w-full items-center'>
                <span className='text-lg font-semibold text-gray-600'>Taxes:</span>
                <span className='text-lg font-semibold text-green-400'>Rs {taxes}/-</span>
              </div>
            </div>

            <div className='flex justify-between w-full items-center p-2'>
              <span className='text-xl font-semibold text-gray-600'>Total:</span>
              <span className='text-xl font-semibold text-green-400'>Rs {total}/-</span>
            </div>

            <button className='w-[80%] bg-green-400 text-white p-2 rounded-md hover:bg-green-500 
            transition-all duration-200' onClick={()=>{
              toast.success("Order Placed")
            }}> Place Order </button>
          </>
        ) : (
          <div className='text-center text-2xl text-green-500 font-semibold pt-5'>
            Empty Cart
          </div>
        )}
      </div>

      <footer className="bg-green-500 text-white text-center p-4 mt-5">
        <p className="text-bold">© {new Date().getFullYear()} Food Delivery Website | Made with Nikhil Hulawale</p>
      </footer>
    </div>
  )
}

export default Home
