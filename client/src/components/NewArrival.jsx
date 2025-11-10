import React from 'react';
import new_collections from '../assets/new_collections';
import Items from './items';
const NewArrival = () => {
  return (
    <div className='flex flex-col gap-8 justify-center items-center mt-20'>
      <h1 className='flex justify-center items-start w-full xl:max-w-screen xl:justify-center text-center text-5xl  font-bold'>NEW COLLECTIONS</h1>
      <hr className='w-50 h-1.5 rounded-xl bg-[#252525]' />
      <div className='grid xl:grid-cols-4 mt-10 gap-7 grid-cols-2 '>
        {new_collections.map((single, index) => (
          <Items id={single.id} key={index} {...single} />
        ))}
      </div>
    </div>
  );
};

export default NewArrival;
