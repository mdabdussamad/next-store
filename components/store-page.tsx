import { IProduct } from "@/actions/products";
import Header from "./header";
import ProductDetail from "./ProductDetail";
import ProductList from "./ProductList";

export default function StorePage({products}:{products:IProduct[]}) {
    return (
        <div className="min-h-screen bg-linear-to-r from-blue-950 to-blue-500 py-8 px-8">
            <div className="bg-blue-100 mx-auto rounded-lg min-h-screen">               
                <Header />
                <main className="grid grid-cols-12 bg-gray-50 min-h-screen">
                    <aside className="col-span-full md:col-span-3 pt-3">
                        <ProductList products={products} />
                    </aside>
                    <div className="col-span-full md:col-span-9 bg-gray-100">
                        <ProductDetail />
                    </div>
                </main>
            </div>
        </div>
    )
}
