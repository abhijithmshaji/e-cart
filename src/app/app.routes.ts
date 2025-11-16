import { Routes } from '@angular/router';
import { Home } from '../home/home/home';
import { Category } from '../category/category/category';
import { CategoryForm } from '../category/category-form/category-form';
import { Brand } from '../brand/brand/brand';
import { BrandForm } from '../brand/brand-form/brand-form';
import { ProductsForm } from '../product/products-form/products-form';
import { Products } from '../product/products/products';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'category',
    component: Category,
  },
  {
    path: 'category/add',
    component: CategoryForm,
  },
  {
    path: 'category/edit/:id',
    component: CategoryForm,
  },
  {
    path: 'brand',
    component: Brand,
  },
  {
    path: 'brand/add',
    component: BrandForm,
  },
  {
    path: 'brand/edit/:id',
    component: BrandForm,
  },
  {
    path: 'product/add',
    component: ProductsForm,
  },
  {
    path: 'product',
    component: Products,
  },
];
