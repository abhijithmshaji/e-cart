import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Product {
  
  constructor(private http:HttpClient){}

  public getAllProducts() {
      return this.http.get('http://localhost:3000/product');
    }
  
    public getProductById(id: string): Observable<any> {
      return this.http.get(`http://localhost:3000/product/${id}`);
    }
  
    public addProducts(productData: any) {
      return this.http.post('http://localhost:3000/product',  productData );
    }
  
    public updateProduct(id: string | null, productData: string) {
      return this.http.put(`http://localhost:3000/product/${id}`, productData );
    }
  
    public deleteproduct(id: string) {
      return this.http.delete(`http://localhost:3000/product/${id}`);
    }

}
