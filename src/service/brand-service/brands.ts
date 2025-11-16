import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Brands {

  constructor(private http:HttpClient){}
  
  public getBrands() {
      return this.http.get('http://localhost:3000/brand');
    }
  
    public getBrandById(id: string): Observable<any> {
      return this.http.get(`http://localhost:3000/brand/${id}`);
    }
  
    public addBrands(name: string) {
      return this.http.post('http://localhost:3000/brand', { name });
    }
  
    public updateBrands(id: string | null, name: string) {
      return this.http.put(`http://localhost:3000/brand/${id}`, { name });
    }
  
    public deleteBrands(id: string) {
      return this.http.delete(`http://localhost:3000/brand/${id}`);
    }
}
