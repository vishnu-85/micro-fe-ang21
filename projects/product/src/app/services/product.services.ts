import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class ProductService {

    private readonly httpClient = inject(HttpClient);

    getProductById(id: string){
        return this.httpClient.get(`https://dummyjson.com/products/${id}`);
    }
}