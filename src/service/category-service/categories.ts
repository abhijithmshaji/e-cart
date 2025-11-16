import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Categories {
  constructor(private http: HttpClient) {}

  public getCategories() {
    return this.http.get('http://localhost:3000/category');
  }

  public getCategoryById(id: string): Observable<any> {
    return this.http.get(`http://localhost:3000/category/${id}`);
  }

  public addCategories(name: string) {
    return this.http.post('http://localhost:3000/category', { name });
  }

  public updateCategories(id: string | null, name: string) {
    return this.http.put(`http://localhost:3000/category/${id}`, { name });
  }

  public deleteCategories(id: string) {
    return this.http.delete(`http://localhost:3000/category/${id}`);
  }
}
