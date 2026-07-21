import { Component, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ProductService } from "../../services/product.services";
import { CommonModule } from "@angular/common";
import { RatingComponent } from "../../core/rating/rating";

@Component({
  selector: 'app-category',
  imports: [CommonModule ,RouterLink, RatingComponent],
  templateUrl: './category.html'
})
export class CategoryComponent {

  limit=12;
  skip=0;
  products:any = signal([]);
  total = signal(0);

  constructor(private productService: ProductService,
    private router: ActivatedRoute
  ) {
    router.params.subscribe(params => {
      const category = params['name'];
      this.productService.getCategoryProduct(category).subscribe(
        {
          next: (data:any) => {
            this.products.set(data.products);
            this.total.set(data.total);
          },
          error: (error) => {
            console.error('Error fetching category products:', error);
          }
        }
      );
    });
   
    let payload = {
      limit: this.limit,
      skip: this.skip
    }
    
  }

}