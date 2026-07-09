import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ProductService } from "../../services/product.services";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-category',
  imports: [CommonModule ,RouterLink],
  templateUrl: './category.html'
})
export class CategoryComponent {

  limit=12;
  skip=0;
  products:any = signal([]);
  total = signal(0);

  constructor(private productService: ProductService) {
    let payload = {
      limit: this.limit,
      skip: this.skip
    }
    this.productService.getProducts(payload).subscribe(
      {
        next: (data:any) => {
          this.products.set(data.products);
          this.total.set(data.total);
        },
        error: (error) => {
          console.error('Error fetching products:', error);
        }
      }
    );
  }

}