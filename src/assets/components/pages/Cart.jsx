import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../../../MainContext/MainContext'

export default function Cart() {
  let { cart, setCart } = useContext(CartContext)

  let updateQty = (id, qty) => {
    if (qty < 1) {
      setCart((prevCart) => prevCart.filter((item) => item.id !== id))
      return
    }

    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, qty } : item))
    )
  }

  let removeFromCart = (id) => {
    let isConfirmed = window.confirm('Are you sure you want to remove this item?')

    if (!isConfirmed) {
      return
    }

    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  let getPrice = (price) => Number(String(price).replace(/,/g, '')) || 0

  let total = cart.reduce((sum, item) => {
    return sum + getPrice(item.price) * item.qty
  }, 0)

  let totalItems = cart.reduce((sum, item) => {
    return sum + item.qty
  }, 0)

  return (
    <div className="py-10">
      <h2 className="text-4xl font-bold text-gray-900 text-center">
        Cart
      </h2>

      {cart.length === 0 ? (
        <div className="mt-8 text-center">
          <p className="text-lg text-gray-600">Your cart is empty.</p>
          <Link
            to="/ProductAPI"
            className="mt-4 inline-block rounded-md bg-yellow-500 px-5 py-2 font-medium text-black"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 gap-6 lg:flex lg:items-start xl:gap-8">
          <div className="mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl">
            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:p-6"
                >
                  <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">
                    <Link to={`/product/${item.id}`} className="shrink-0 md:order-1">
                      <img
                        className="h-20 w-20 object-contain"
                        src={item.image || 'https://via.placeholder.com/80x80?text=No+Image'}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/80x80?text=No+Image'
                        }}
                      />
                    </Link>

                    <div className="flex items-center justify-between md:order-3 md:justify-end">
                      <div className="flex items-center">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200"
                        >
                          -
                        </button>
                        <input
                          type="text"
                          className="w-12 border-0 bg-transparent text-center text-sm font-medium text-gray-900 focus:outline-none"
                          value={item.qty}
                          readOnly
                        />
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-end md:order-4 md:w-32">
                        <p className="text-base font-bold text-gray-900">
                          Rs.{getPrice(item.price) * item.qty}
                        </p>
                      </div>
                    </div>

                    <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
                      <Link
                        to={`/product/${item.id}`}
                        className="text-base font-medium text-gray-900 hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="line-clamp-2 text-sm text-gray-500">
                        {item.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm font-medium text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-4xl flex-1 lg:mt-0 lg:w-full">
            <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
              <p className="text-xl font-semibold text-gray-900">
                Order summary
              </p>
              <dl className="flex items-center justify-between gap-4">
                <dt className="text-base font-normal text-gray-500">
                  Total items
                </dt>
                <dd className="text-base font-medium text-gray-900">
                  {totalItems}
                </dd>
              </dl>
              <dl className="flex items-center justify-between gap-4">
                <dt className="text-base font-normal text-gray-500">
                  Total
                </dt>
                <dd className="text-base font-bold text-gray-900">
                  Rs.{total}
                </dd>
              </dl>
              <button
                type="button"
                className="w-full rounded-lg bg-yellow-500 px-5 py-2.5 text-sm font-medium text-black hover:bg-yellow-600"
              >
                Proceed to Checkout
              </button>
              <div className="text-center">
                <Link
                  to="/ProductAPI"
                  className="text-sm font-medium text-blue-700 underline hover:no-underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
