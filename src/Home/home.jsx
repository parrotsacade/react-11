import { useState } from "react";
import { GrPowerReset } from "react-icons/gr";

export default function Home() {
  const [countValue, setCountValue] = useState(0);
  console.log(countValue);


  if(countValue<0){
    setCountValue(0)
  }

  const increment = (value) => {
    setCountValue(countValue + value);
  };

  const decrement = (value) => {
    setCountValue(countValue - value);
  };
  const reset = () => {
    setCountValue(0);
  };

  

  return (
    <>
      <div>
        <h1 className="text-3xl text-center font-mono font-medium my-10">
          This is a counter app
        </h1>

        <div onClick={()=>{reset()}} className="flex justify-center my-5 text-3xl cursor-pointer">
            <button><GrPowerReset /></button>
        </div>

        <section className="text-9xl flex items-center justify-between px-20 h-80">
          <div
          
          onClick={()=>{decrement(1)}}
            className="cursor-pointer  hover:scale-110 active:scale-90 transition  duration-150  select-none rounded-full p-3  shadow-md  active:shadow-none
"
          >
            -
          </div>
          <div>{countValue}</div>
          <div onClick={()=>{increment(5)}} className=" cursor-pointer hover:scale-110 active:scale-90 transition duration-150 select-none rounded-full p-3  shadow-md active:shadow-noner">
            +
          </div>
        </section>
      </div>
    </>
  );
}
