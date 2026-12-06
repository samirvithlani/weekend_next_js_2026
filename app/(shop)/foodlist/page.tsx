import FoodList from "@/components/FoodList";
import { Suspense } from "react";

export default function FoodListPage() {
  return (
    <main>
      <Suspense fallback={<p>Food List Loading..</p>}>
        <FoodList></FoodList>
      </Suspense>
    </main>
  );
}
