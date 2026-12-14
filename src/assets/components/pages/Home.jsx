import React from 'react'
import { product } from '../../../data/productdata'


export default function Home() {
  
  return (
    <div>

      
      <section className='w-full h-screen bg-blue-950 min-h-screen flex items-center'>
        <div className="max-w-7xl mx-auto w-full px-2 lg:px-12">

          <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center gap-4">
            <div className="text-white">
              <h1 className='text-5xl lg:text-6xl font-extrabold  max-w-xl'>The experience makes all the difference.</h1>
              <p className='text-gray-300 text-lg mt-6 max-w-xl leading-6'>From checkout to global sales tax compliance, companies around the world use<br /> Flowbite to simplify their payment stack.</p>
              <div className="flex gap-4 mt-8">

                <button className="bg-red-500 hover:bg-red-600 transition px-7 py-4 rounded-xl font-semibold text-white">
                  Get Started →
                </button>

                <button className="border border-gray-600 hover:bg-white hover:text-black transition px-7 py-4 rounded-xl font-semibold">
                  OFFERS
                </button>

              </div>
            </div>
            <div className="flex justify-center lg:justify-end">

              <img
                src="src/assets/phone-mockup.png"
                alt="Mobile"
                className="w-full max-w-[550px] object-contain drop-shadow-2xl"
              />

            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">

        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900">
            Shop By Category
          </h2>

          <p className="text-gray-500 mt-3 text-lg">
            Discover our latest collections for every style
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">


          <div className="lg:col-span-1 relative overflow-hidden rounded-2xl group h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
              <button className="bg-[#0f172a] text-white px-6 py-2 rounded-md font-semibold">
                Women
              </button>
            </div>
          </div>



          <div className="lg:col-span-2 flex flex-col gap-6">


            <div className="relative overflow-hidden rounded-2xl group h-[240px]">
              <img
                src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
                <button className="bg-[#0f172a] text-white px-6 py-2 rounded-md font-semibold">
                  Men
                </button>
              </div>
            </div>



            <div className="relative overflow-hidden rounded-2xl group h-[240px]">
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000&auto=format&fit=crop"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
                <button className="bg-[#0f172a] text-white px-6 py-2 rounded-md font-semibold">
                  Kids
                </button>
              </div>
            </div>

          </div>



          <div className="lg:col-span-1 relative overflow-hidden rounded-2xl group h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
              <button className="bg-[#0f172a] text-white px-6 py-2 rounded-md font-semibold">
                Shoes
              </button>
            </div>
          </div>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-4 py-10 bg-gray-600">
        <h2 className='text-center text-white text-4xl'>Our Products</h2>
        <div className='max-w-330 gap-5 mx-auto mt-5 grid lg:grid-cols-4 sm:grid-cols-2 '>
          {
            product.map((v, i) => {
              return (
                <ProductCard data={v} />
              )
            }

            )
          }
        </div>

      </section>




      
    </div>
  )
}

function ProductCard({ data }) {
  let { product, title, thumbnail, price, description } = data
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="h-56 w-full">
        <a href="#">
          <img
            className="mx-auto h-full "
            src={thumbnail}
            alt=""
          />
          <img
            className="mx-auto hidden h-full dark:block"
            src=""
            alt=""
          />
        </a>
      </div>
      <div className="pt-6">

        <a
          href="#"
          className="text-lg font-semibold leading-tight text-gray-900 hover:underline dark:text-white"
        >
          {title}
        </a>


        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-2xl font-extrabold leading-tight text-gray-900 dark:text-white">
            ${price}
          </p>
          <button type="button" className="inline-flex items-center rounded-lg bg-primary-700 px-5 py-2.5 text-sm font-medium bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-4  focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
            <svg className="-ms-2 me-2 h-5 w-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6" />
            </svg>
            Add to cart
          </button>
        </div>
      </div>
    </div>


  )
}