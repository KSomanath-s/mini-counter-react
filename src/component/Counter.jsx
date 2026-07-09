import React, { useState } from 'react'

const Counter = () => {

    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    }

    const handleReset = () => {
        setCount(0);
    }

    const handleDecrement = () => {
        if (count > 0) {
            setCount(count - 1)
        } else {
            alert("We can't go below 0!!")
        }
    }

    return (
        <>
            <div className={`w-full h-screen flex flex-col items-center justify-center transition-all duration-300`}>
                <div className='text-center p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/20'>
                    <div className={`text-6xl font-bold mb-8 transition-colors duration-300 ${count > 10 ? "text-red-500" : "text-indigo-600"} `}>
                        {count}
                    </div>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={handleDecrement}
                            className="px-5 py-2 bg-rose-500 text-white font-semibold rounded-lg shadow-md hover:bg-rose-600 active:scale-95 transition-all"
                        >
                            - Decrement
                        </button>

                        <button
                            onClick={handleReset}
                            className="px-5 py-2 bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 active:scale-95 transition-all"
                        >
                            Reset
                        </button>

                        <button
                            onClick={handleIncrement}
                            className="px-5 py-2 bg-emerald-500 text-white font-semibold rounded-lg shadow-md hover:bg-emerald-600 active:scale-95 transition-all"
                        >
                            + Increament
                        </button>
                    </div>
                    {
                        count > 10 && (
                            <p className="mt-4 text-xs text-amber-600 font-medium animate-pulse">
                                ⚠️ You crossed the Limit
                            </p>
                        )
                    }
                </div>
            </div>
        </>
    )
}

export default Counter