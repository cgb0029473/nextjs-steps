"use client";
import { useState } from "react";

export const CartCounter = () => {
  const [count, setCount] = useState(0);
  return (
    <>
      <span className="text-6xl font-bold">{count}</span>
      <div className="flex">
        <button
          className="ml-4 px-3 py-1 bg-blue-500 text-white rounded w-[100px]"
          onClick={() => setCount(count + 1)}
        >
          +1
        </button>
        <button
          className="ml-4 px-3 py-1 bg-red-500 text-white rounded w-[100px]"
          onClick={() => setCount(count - 1)}
        >
          -1
        </button>
      </div>
    </>
  );
};
