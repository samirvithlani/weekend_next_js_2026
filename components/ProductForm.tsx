"use client";

import axios from "axios";
import { useForm } from "react-hook-form";

export type FormValues = {
  name: string;
  price: string;
  stock: string;
};

export default function ContactForm() {
  const { register, handleSubmit } = useForm<FormValues>();
  const submitHandler = async(formData: FormValues) => {
    console.log("form data",formData)
    //api...
    const {data} = await axios.post("/api/food",formData)
    console.log("api response",data)
  };

  return (
    <main className="mt-4">
      <div>
        <form
          
          onSubmit={handleSubmit(submitHandler)}
        >
            <div>
            <input type="text" {...register("name")} placeholder="enter name"></input>
            </div>
            <input type="text" {...register("price")} placeholder="enter price"></input>
            <input type="text" {...register("stock")} placeholder="enter stock"></input>
            <input type="submit"></input>
        </form>
      </div>
    </main>
  );
}
