import React from 'react';
import { Link } from 'react-router-dom';
import Favorite from "../../assets/favorite.svg";
 

const Card = ({ items, onEdit, onDelete }) => (
  <div className='p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen'>
    <h1 style={{ color: "#002f34" }} className="text-2xl">
      Fresh <span className="font-semibold">recommendations</span>
    </h1>
    

    <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5'>
      {items.map(item => (
        <div key={item.id} className='relative w-full rounded-md bg-gray-50 border border-lightgray overflow-hidden cursor-pointer'>
          <Link to="/details" state={{ item }}>
            <img src={item.imageUrl} alt="" className='w-full h-40 object-cover' />
            <div className='p-3'>
              <h1 className='font-bold text-xl text-[#002f34]'>₹ {item.price}</h1>
              <p className='text-sm'>{item.category}</p>
              <p className='pt-1'>{item.title}</p>
            </div>
          </Link>

          <div className='absolute top-3 right-3 bg-white p-2 rounded-full'>
            <img className='w-5' src={Favorite} alt="Favorite" />
          </div>

          {onEdit && onDelete && (
            <div className='flex justify-between px-3 py-2'>
              <button onClick={(e) => { e.preventDefault(); onEdit(item); }} className='bg-blue-600 text-white px-3 py-1 rounded-md text-sm'>
                Edit
              </button>
              <button onClick={(e) => { e.preventDefault(); onDelete(item.id); }} className='bg-red-500 text-white px-3 py-1 rounded-md text-sm' >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

export default Card;
