import mongoose, { InferSchemaType, Model, Schema } from "mongoose";
const foodSchema = new Schema({
    name: { type: String },
    price: { type: String },
    stock: { type: String }
})
export type FoodDoc = InferSchemaType<typeof foodSchema>
export const Food: Model<FoodDoc> = mongoose.models.Food as Model<FoodDoc> || mongoose.model<FoodDoc>("food", foodSchema);