import { useState } from "react"
import axios from "axios"
import React from "react"

export function AddFood() {
  const [food, setFood] = useState({
    name: "",
    price: "",
    category: ""
  })

  const handle = (e) => {
    setFood({ ...food, [e.target.name]: e.target.value })
  }

  const submit = async () => {
    try {
      await axios.post("http://localhost:3001/food/add", food)

      // reset form after submit
      setFood({
        name: "",
        price: "",
        category: ""
      })

      console.log("data added successfully")
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h1 className="text-2xl font-bold text-center mb-5">
          Add Food
        </h1>

        <input
          type="text"
          name="name"
          value={food.name}
          onChange={handle}
          placeholder="Food Name"
          className="w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          name="price"
          value={food.price}
          onChange={handle}
          placeholder="Price"
          className="w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          name="category"
          value={food.category}
          onChange={handle}
          placeholder="Category"
          className="w-full border p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={submit}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Add Food
        </button>
      </div>
    </div>
  )
}
