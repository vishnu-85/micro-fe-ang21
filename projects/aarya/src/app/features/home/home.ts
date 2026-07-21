import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ProductService } from "../../services/product.services";
import { CommonModule } from "@angular/common";
import { Menu } from "../../core/menu";

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [RouterLink, CommonModule]
})
export class HomeComponent {


  products:any = signal([]);
  recentlyViewedProducts:any = signal([]);
  menu= signal(Menu);

  constructor(private productService: ProductService) {
    
  }

  ngOnInit() {
    this.getProduct();
    this.recentlyViewedProductsList();
  }

  getProduct(){
    let payload = {
      limit: 4,
      skip: 0
    }
    this.productService.getProducts(payload).subscribe(
      {
        next: (data:any) => {
          this.products.set(data.products);
        },
        error: (error) => {
          console.error('Error fetching products:', error);
        }
      }
    );
  }
  recentlyViewedProductsList(){
    let payload = {
      limit: 4,
      skip: 10 
    }
    this.productService.getProducts(payload).subscribe(
      {
        next: (data:any) => {
          this.recentlyViewedProducts.set(data.products);
        },
        error: (error) => {
          console.error('Error fetching recently viewed products:', error);
        }
      }
    );
  }
}