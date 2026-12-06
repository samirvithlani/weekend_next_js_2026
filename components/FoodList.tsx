"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type Items = {
  name: string;
  price: string;
  stock: string;
  _id: string;
};

export default function FoodList() {
  const [foods, setfoods] = useState<Items[]>([]);

  async function load() {
    const { data } = await axios.get("/api/food");
    setfoods(data.data);
  }

  async function DeleteFood(id:string) {
        const {data,status} = await axios.delete(`/api/food/${id}`)
        if(status==200){
            alert("user Deleted.")
            load()
        }
        else{
            alert("erroe while deleting food..")
        }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6 overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 text-left text-sm">
        <thead className="bg-gray-100 text-gray-700 uppercase">
          <tr>
            <th className="border border-gray-300 px-4 py-2">ID</th>
            <th className="border border-gray-300 px-4 py-2">NAME</th>
            <th className="border border-gray-300 px-4 py-2">PRICE</th>
            <th className="border border-gray-300 px-4 py-2">STOCK</th>
            <th className="border border-gray-300 px-4 py-2">ACTION</th>
          </tr>
        </thead>
        <tbody>
          {foods?.map((f) => (
            <tr key={f._id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">{f._id}</td>
              <td className="border border-gray-300 px-4 py-2 font-medium">{f.name}</td>
              <td className="border border-gray-300 px-4 py-2">{f.price}</td>
              <td className="border border-gray-300 px-4 py-2">{f.stock}</td>
              <td className="border border-gray-300 px-4 py-2">
                <button onClick={()=>{DeleteFood(f._id)}} className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600 cursor-pointer">
                  DELETE
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}