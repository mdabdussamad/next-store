import { IProduct } from "@/actions/products";
import Product from "./Product";
import { Paginate } from "./Paginate";

export default function ProductList({products}:{products:IProduct[]}) {
    return (
        <div className="space-y-3">
            {products.slice(0,6).map((product)=>{
                return <Product product={product} key={product.id} />
            })} 
            <div className="pb-4">
                <Paginate />    </div>      
        </div>
    )
}
