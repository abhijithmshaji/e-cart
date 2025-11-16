import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Categories } from '../../service/category-service/categories';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
interface Category {
  _id: string;
  name: string;
}

@Component({
  selector: 'app-category-form',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './category-form.html',
  styleUrl: './category-form.scss',
})
export class CategoryForm implements OnInit {
  public name = '';
  public id: string | null = null;
  public isEditMode = false;
  constructor(
    private categoryService: Categories,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {}
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.isEditMode = true;
      this.categoryService.getCategoryById(this.id).subscribe({
        next: (res: Category) => {
          const category = res;
          this.name = category.name;
        },
      });
    }
  }

  public onSubmit() {
    if (this.isEditMode) {
      this.categoryService.updateCategories(this.id, this.name).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Updated successfully');
          this.router.navigate(['category']);
        },
      });
      this.name = '';
    } else {
      console.log(this.name);
      this.categoryService.addCategories(this.name).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Added successfully');
          this.router.navigate(['category']);
        },
      });
    }
  }
  public onBack() {
    this.router.navigate(['category']);
  }
}
