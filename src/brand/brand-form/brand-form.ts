import { Component, OnInit } from '@angular/core';
import { Brands } from '../../service/brand-service/brands';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Category } from '../../category/category/category';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-brand-form',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './brand-form.html',
  styleUrl: './brand-form.scss',
})
export class BrandForm implements OnInit {
  public name = '';
  public id: string | null = null;
  public isEditMode = false;
  constructor(
    private brandService: Brands,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {}
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.isEditMode = true;
      this.brandService.getBrandById(this.id).subscribe({
        next: (res: Category) => {
          const brand = res;
          this.name = brand.name;
        },
      });
    }
  }

  public onSubmit() {
    if (this.isEditMode) {
      this.brandService.updateBrands(this.id, this.name).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Updated successfully');
          this.router.navigate(['brand']);
        },
      });
      this.name = '';
    } else {
      console.log(this.name);
      this.brandService.addBrands(this.name).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Added successfully');
          this.router.navigate(['brand']);
        },
      });
    }
  }
  public onBack() {
    this.router.navigate(['brand']);
  }
}
