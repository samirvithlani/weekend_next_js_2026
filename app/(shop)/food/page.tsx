import ContactForm from "@/components/ProductForm";
import { Suspense } from "react";

export default function FoodPage(){
    return <main>
        <Suspense fallback={<p>Loading form..</p>}>
            <ContactForm/>
        </Suspense>
    </main>
}