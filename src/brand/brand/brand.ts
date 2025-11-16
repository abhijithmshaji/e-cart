import { Component, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Brands } from '../../service/brand-service/brands';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-brand',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule],
  templateUrl: './brand.html',
  styleUrl: './brand.scss',
})
export class Brand implements OnInit{
   public displayedColumns: string[] = ['id', 'name', 'action'];
  public dataSource = new MatTableDataSource([]) as any; // Initialize with empty data
  public name = '';

  constructor(
    private brandService: Brands,
    private router: Router,
    private toastr: ToastrService
  ) {}
  ngOnInit(): void {
    this.fetchBrands()
  }

  public fetchBrands() {
    this.brandService.getBrands().subscribe({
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
    this.router.navigate(['/brand/add']);
  }

  public updateBrand(categoryId: string) {
    this.router.navigate(['/brand/edit', categoryId]);
  }
  public deleteBrand(id: string) {
    this.brandService.deleteBrands(id).subscribe({
      next: (res) => {
        console.log(res);
        this.toastr.success('Deleted successfully')
        this.fetchBrands();
      },
    });
  }

  public applyFilter(filterValue: string) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
