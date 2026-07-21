import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class ProductService {

    private readonly httpClient = inject(HttpClient);

    getProducts(payload?: any) {
        return this.httpClient.get(`https://dummyjson.com/products?limit=${payload.limit}&skip=${payload.skip}`);
    }

    getProductById(id: string){
        return this.httpClient.get(`https://dummyjson.com/products/${id}`);
    }

    getCategory(){
        return this.httpClient.get(`https://dummyjson.com/products/category-list`);
    }
    getCategoryProduct(category: string){
        return this.httpClient.get(`https://dummyjson.com/products/category/${category}`);
    }
}