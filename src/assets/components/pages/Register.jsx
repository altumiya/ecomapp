import React from 'react'

export default function Register() {
    return (
        <div>
            <h2 className="text-4xl font-bold text-gray-900 text-center">
                Register
            </h2>

            <section className="min-h-[70vh] bg-gradient-to-br from-slate-50 via-white to-amber-50 px-6 py-16">
                <div className="mx-auto flex max-w-[500px] flex-col items-center gap-10 rounded-[32px] border border-slate-200 bg-white/90 p-8 text-center shadow-xl shadow-slate-200/60 md:flex-row md:justify-between md:p-14 md:text-left">
                    <div className="w-full">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">Get Started</h2>
                        <form autoComplete="off" id="formHandler" className="w-full">
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
                                    placeholder="John Doe"
                                    required
                                    name="name"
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
                                    name="phone"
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
                                    name="email"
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
                                    name="message"
                                ></textarea>
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    type="reset"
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
            </section>
        </div>
    )
}
