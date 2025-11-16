import { Component } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { Categories } from '../../service/category-service/categories';
import { Brands } from '../../service/brand-service/brands';
import { Product } from '../../service/products-service/product';

@Component({
  selector: 'app-products-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,
    MatCardModule,
    CommonModule,
  ],
  templateUrl: './products-form.html',
  styleUrl: './products-form.scss',
})
export class ProductsForm {
  public productForm!: FormGroup;
  public categories: any[] = [];
  public brands: any[] = [];

  selectedFiles: File[] = [];
  imagePreviews: string[] = [];

  constructor(
    private fb: FormBuilder,
    private categoryService: Categories,
    private brandService: Brands,
    private productService: Product
  ) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      shortDescription: [''],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      discount: [0, [Validators.min(0)]],
      categoryId: ['', Validators.required],
      brandId: ['', Validators.required],
      isFeatured: [false, Validators.required],
      isNew: [false, Validators.required],
    });

    this.fetchBrands();
    this.fetchCategories();
  }

  // ------------------- Fetch category & brand -------------------
  public fetchCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res;
      },
      error: (err) => console.error('Error fetching categories:', err),
    });
  }

  public fetchBrands(): void {
    this.brandService.getBrands().subscribe({
      next: (res: any) => {
        this.brands = res;
      },
      error: (err) => console.error('Error fetching brands:', err),
    });
  }

  // ------------------- File Upload Logic -------------------
  triggerFileInput(): void {
    const input = document.getElementById('imageInput') as HTMLInputElement;
    input?.click();
  }

  onFileSelect(event: any): void {
    const files = event.target.files as FileList;
    this.selectedFiles = [];
    this.imagePreviews = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      this.selectedFiles.push(file);

      const reader = new FileReader();
      reader.onload = (e: any) => this.imagePreviews.push(e.target.result);
      reader.readAsDataURL(file);
    }
  }

  // ------------------- Submit Form -------------------
  public submitForm(): void {
    if (this.productForm.invalid) {
      // this.productForm.markAllAsTouched();
      return;
    }

    // Build FormData (text + files)
    const formData = new FormData();
    Object.entries(this.productForm.value).forEach(([key, value]) => {
      formData.append(key, value as any);
    });

    for (const file of this.selectedFiles) {
      formData.append('images', file);
    }

    this.productService.addProducts(formData).subscribe({
      next: (res) => {
        console.log('✅ Product added successfully:', res);
        alert('Product added successfully!');
        this.productForm.reset();
        this.selectedFiles = [];
        this.imagePreviews = [];
      },
      error: (err) => {
        console.error('❌ Error adding product:', err);
        alert('Error adding product!');
      },
    });
  }
}
