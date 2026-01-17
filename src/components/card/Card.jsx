import React from 'react'
import kros from "./kros.jpg"
import shop from "./shop.png"

function Card(props) {
  return (
    <div>
      
      <div className="w-[400px] h-[560px] rounded-[28px] p-[28px]"
      style={{ backgroundColor: props.bg }}
      >
        <img className="rounded-[28px]" width={344} src={kros} alt="" />
        <h1 className="font-black">NIKE AIR FORCE 1 ‘07 (white/black)</h1>
        <h1 className="font-black">$89.99</h1>
        <p>I lost left shoe, don’t need this one anymore. Please buy it.</p>
        <button className="w-[344px] h-[74px] bg-[#A5A5A5] rounded-[28px] flex justify-center items-center shadow-xl/30 "><div><img className=" relative  right-[100px] top-[0px]"  width={28} height={28} src={shop} alt="" /></div> <p className='text-center'>Add to cart</p></button>
      </div>

    </div>
  )
}

export default Card


