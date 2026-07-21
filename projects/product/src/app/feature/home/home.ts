import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core'; 
import { ProductService } from '../../services/product.services';
import { ActivatedRoute } from '@angular/router';
import { RatingComponent } from '../../code/rating/rating';

@Component({
  selector: 'app-product',
  imports: [CommonModule, RatingComponent],
  templateUrl: './home.html'
})
export class ProductComponent { 

  product:any = signal(null);

  constructor(private productService: ProductService,
    private route: ActivatedRoute
  ) {
    
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const productId = params['id'];
      this.productService.getProductById(productId).subscribe(
        {
          next: (data:any) => {
            this.product.set(data);
          },
          error: (error) => {
            console.error('Error fetching product:', error);
          }
        }
      );  
   })
  }
}
