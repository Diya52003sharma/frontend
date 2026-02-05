import axios from "axios"
import { useEffect, useState } from "react"
import React from "react"
import { useNavigate } from "react-router-dom"

export function Getall() {
  const [food, setFood] = useState([])
  const navigate = useNavigate()

  

  useEffect(() => {
    const getFood = async () => {
    try {
      const res = await axios.get("http://localhost:3001/food/get")
      setFood(res.data.data)
    } catch (err) {
      console.log(err)
    }
  }
    getFood()
  }, [])

  const del = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/food/delete/${id}`)
      // refresh table after delete
      setFood(food.filter(item => item._id !== id))
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-2xl font-bold">Food List</h1>

          <button
            onClick={() => navigate("/")}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            + Add Food
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-center">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-4 py-2">#</th>
                <th className="border px-4 py-2">Name</th>
                <th className="border px-4 py-2">Category</th>
                <th className="border px-4 py-2">Price</th>
                <th className="border px-4 py-2" colSpan={2}>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {food.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-4 text-gray-500">
                    No food available
                  </td>
                </tr>
              ) : (
                food.map((item, index) => (
                  <tr
                    key={item._id}
                    className="hover:bg-gray-100 transition"
                  >
                    <td className="border px-3 py-2">{index + 1}</td>
                    <td className="border px-3 py-2">{item.name}</td>
                    <td className="border px-3 py-2">{item.category}</td>
                    <td className="border px-3 py-2">₹ {item.price}</td>

                    <td className="border px-3 py-2">
                      <button
                        onClick={() =>
                          navigate(`/update/${item._id}`, {
                            state: item
                          })
                        }
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                      >
                        Edit
                      </button>
                    </td>

                    <td className="border px-3 py-2">
                      <button
                        onClick={() => del(item._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
