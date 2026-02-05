import React, { useState } from "react"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import axios from "axios"

export default function Update() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()

  const [food, setFood] = useState(() => ({
    name: state?.name || "",
    price: state?.price || "",
    category: state?.category || ""
  }))
// // 🔥 fill data from state // useEffect(() => { // if (state) { // setFood({ // name: state.name, // price: state.price, // category: state.category // }) // } // }, [state])
  const handle = (e) => {
    setFood({ ...food, [e.target.name]: e.target.value })
  }

  const submit = async () => {
    try {
      await axios.put(
        `http://localhost:3001/food/update/${id}`,
        food
      )
      navigate("/all")
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-2xl font-bold text-center mb-5">
          Update Food
        </h2>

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

        <div className="flex gap-3">
          <button
            onClick={submit}
            className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
          >
            Update
          </button>

          <button
            onClick={() => navigate("/all")}
            className="flex-1 bg-gray-400 text-white py-2 rounded hover:bg-gray-500 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
