import { Injectable, NotFoundException, Param } from "@nestjs/common";
import { Product } from "./products.model"
import { NotFoundError } from "rxjs";

@Injectable()
export class ProductsService {
    products: Product[] = [];


    insertProduct(title: string, description: string, price: number) {
        const newProduct = new Product(new Date().toString(), title, description, price);
        this.products.push(newProduct);
        return newProduct;
    }

    getProducts(){
        return [...this.products];//Manda una copia primero para que no se pierda los datos
    }

    getProductWithId(productId: string){
        const product = this.products.find((prod) => {prod.id === productId})
        if(!product){ throw new NotFoundException('Could not find product'); }
        return {...product};
    }
}