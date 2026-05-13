import { Controller, Post, Body, Get, Param } from "@nestjs/common";
import { ProductsService } from "./products.service"

@Controller('products') 
export class ProductsController {

    constructor(private readonly productService: ProductsService){}

    @Post()
    addproduct(
        @Body() title: string,
        @Body() description: string,
        @Body() price: number
    ): any {
        const generatedProduct = this.productService.insertProduct(title, description, price);
        return {id: generatedProduct.id};
    }

    @Get()
    getAllProducts(){
        return this.productService.getProducts();
    }
            
    @Get(':id')
    getProductById(@Param('id') prodId: string){
        return this.productService.getProductWithId(prodId);
    }
}