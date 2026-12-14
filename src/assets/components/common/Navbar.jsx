import React, { useState } from 'react'
import { Link } from 'react-router-dom'


export default function Navbar() {
    let [isOpen, setIsOpen] = useState(false);
    let [isModalOpen, setIsModalOpen] = useState(false);
    return (
        <div>

            <nav className="bg-neutral-primary  w-full z-20 top-0 start-0 border-b border-default">
                <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <a
                        href="https://flowbite.com/"
                        className="flex items-center space-x-3 rtl:space-x-reverse"
                    >
                        <img
                            src="https://flowbite.com/docs/images/logo.svg"
                            className="h-7"
                            alt="Flowbite Logo"
                        />
                        <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
                            Flowbite
                        </span>
                    </a>
                    <div className="inline-flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="text-white bg-blue-600 bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none"
                        >
                            Get started
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            data-collapse-toggle="navbar-cta"
                            type="button"
                            className="inline-flex items-center p-2 w-9 h-9 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
                            aria-controls="navbar-cta"
                            aria-expanded={isOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            <svg
                                className="w-6 h-6"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeWidth={2}
                                    d="M5 7h14M5 12h14M5 17h14"
                                />
                            </svg>
                        </button>
                    </div>
                    <div
                        className={`${isOpen ? "block" : "hidden"}
      items-center justify-between  w-full md:flex md:w-auto md:order-1`}
                        id="navbar-cta"
                    >
                        <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
                            <li>
                                <Link
                                    to={`/`}
                                    className="block py-2 px-3 text-black bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0"
                                    aria-current="page"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={`/About`}
                                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                                >
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={`/services`}
                                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                                >
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={`/contact`}
                                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                                >
                                    Contact
                                </Link>
                            </li>
                             <li>
                                <Link
                                    to={`/product`}
                                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                                >
                                    Product
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={`/ProductAPI`}
                                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                                >
                                    ProductAPI
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={`/Cart`}
                                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                                >
                                    Cart
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={`/Register`}
                                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                                >
                                    Register
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to={`/Login`}
                                    className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
                                >
                                  Log In
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md max-h-[90vh] ">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">Get Started</h2>
                        <form autoComplete='off' id='formHandler'>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
                                    placeholder="John Doe"
                                    required
                                    name='name'
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Mobile No
                                </label>
                                <input
                                    type="tel"
                                    className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
                                    placeholder="+91 1234 567 890"
                                    required
                                    name='phone'
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
                                    placeholder="john@example.com"
                                    required
                                    name='email'
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Message
                                </label>
                                <textarea
                                    className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500 resize-none"
                                    placeholder="How can we help you?"
                                    rows="4"
                                    required
                                    name='message'
                                ></textarea>
                            </div>
                            <div className="flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded hover:bg-gray-300 focus:outline-none"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 focus:outline-none"
                                >
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}


        </div>

  

    )
}

