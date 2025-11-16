import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator } from '@angular/material/paginator';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Categories } from '../../service/category-service/categories';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-category',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    
  ],
  templateUrl: './category.html',
  styleUrls: ['./category.scss'], // <-- Corrected here
  standalone: true, // Add this if it's a standalone component
})
export class Category implements OnInit, AfterViewInit {
  public displayedColumns: string[] = ['id', 'name', 'action'];
  public dataSource = new MatTableDataSource([]) as any; // Initialize with empty data
  public name = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private categoryService: Categories,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.fetchCategories();
    this.dataSource.filterPredicate = (data: Category, filter: string) => {
      return data.name.toLowerCase().includes(filter);
    };
  }

  ngAfterViewInit() {
    // Hook paginator and sorter after view is initialized
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  public fetchCategories() {
    this.categoryService.getCategories().subscribe({
      next: (res) => {
        this.dataSource.data = res; // <-- assign the array to the data property
        console.log(this.dataSource);
      },
      error: (err) => {
        console.error('Failed to fetch categories', err);
      },
    });
  }
  public onClickAdd() {
    this.router.navigate(['/category/add']);
  }

  public updateCategory(categoryId: string) {
    this.router.navigate(['/category/edit', categoryId]);
  }
  public deleteCategory(id: string) {
    this.categoryService.deleteCategories(id).subscribe({
      next: (res) => {
        console.log(res);
        this.toastr.success('Deleted successfully')
        this.fetchCategories();
      },
    });
  }

  public applyFilter(filterValue: string) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
