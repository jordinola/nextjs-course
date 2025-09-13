'use client';

import { Poppins } from "next/font/google";
import { useState } from "react";

const poppins = Poppins(
  {
    variable: '--font-poppins',
    subsets: ['latin'],
    weight: ['400', '600']
  }
);

const Home = () => {
  const [state, setState] = useState(false);

  return (
    <>
      <div className={`${poppins.className} antialiased`}>Pagina home</div>
    </>
    
  )
}

export default Home