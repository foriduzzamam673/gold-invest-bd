"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {

  const [price, setPrice] = useState(12450);
  const [change, setChange] = useState(0);

  const [candles, setCandles] = useState([
    {time:"10:00", open:12300, close:12400},
    {time:"10:05", open:12400, close:12350},
    {time:"10:10", open:12350, close:12500},
    {time:"10:15", open:12500, close:12450},
  ]);


  useEffect(()=>{

    const timer=setInterval(()=>{

      const move =
        Math.floor(Math.random()*200)-100;


      setPrice(prev=>prev+move);
      setChange(move);


      setCandles(prev=>[
        ...prev.slice(1),
        {
          time:new Date().getMinutes()+":00",
          open:price,
          close:price+move
        }
      ]);


    },3000);


    return()=>clearInterval(timer);

  },[price]);



  return (

<main className="min-h-screen bg-gray-100 p-8">


<h1 className="text-4xl font-bold text-yellow-600 text-center">
Gold Invest BD
</h1>


<div className="max-w-4xl mx-auto mt-10 bg-black text-white rounded-xl p-6">


<h2 className="text-xl">
🟢 Live Gold Chart
</h2>



<div className="mt-5">


<h3 className="text-4xl text-yellow-400 font-bold">
৳ {price} / gram
</h3>


<p className={
change>=0
?"text-green-400 mt-2"
:"text-red-400 mt-2"
}>

{change>=0?"▲":"▼"}

{Math.abs(change)} টাকা

</p>


<p className="text-gray-400">
Change: {((change/price)*100).toFixed(2)}%
</p>


</div>




{/* Candle Chart */}

<div className="mt-8 flex items-end gap-3 h-60">


{
candles.map((c,i)=>{

const green=c.close>c.open;


return(

<div key={i}
className="flex flex-col items-center">


<div

className={
green
?
"bg-green-500 w-6 rounded"
:
"bg-red-500 w-6 rounded"
}

style={{
height:
Math.abs(c.close-c.open)+40
}}

>


</div>


<span className="text-xs mt-2">
{c.time}
</span>


</div>

)

})

}


</div>



<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">


<div className="bg-gray-800 p-4 rounded">
<p>High</p>
<h3 className="text-green-400">
৳12500
</h3>
</div>


<div className="bg-gray-800 p-4 rounded">
<p>Low</p>
<h3 className="text-red-400">
৳12300
</h3>
</div>


<div className="bg-gray-800 p-4 rounded">
<p>Market</p>
<h3 className="text-green-400">
LIVE
</h3>
</div>


<div className="bg-gray-800 p-4 rounded">
<p>Trend</p>
<h3>
UP/DOWN
</h3>
</div>


</div>




<div className="flex gap-3 mt-8">


<button className="bg-green-600 px-6 py-3 rounded">
BUY GOLD
</button>


<button className="bg-red-600 px-6 py-3 rounded">
SELL GOLD
</button>


</div>



</div>



<div className="text-center mt-8">


<Link
href="/wallet"
className="bg-yellow-500 px-6 py-3 rounded"
>
Wallet
</Link>


</div>


</main>

  );
}