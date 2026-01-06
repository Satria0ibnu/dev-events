"use client";

import Image from "next/image";

const ExploreBtn = () => {
  return (
    <button type='button' id='explore-btn' className='mx-auto mt-7'>
      <a href='#events'>
        Explore Events
        <Image src='/icons/arrow-down.svg' width={24} height={24} alt='arrow-down'></Image>
      </a>
    </button>
  );
};

export default ExploreBtn;
