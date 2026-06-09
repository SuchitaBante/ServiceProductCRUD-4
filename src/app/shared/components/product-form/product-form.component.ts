import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/Iproduct';
import { ProductService } from '../../services/productService.service';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  editObjPatch!: Iproduct
  constructor(private _productservice: ProductService, private _snackBar: SnackBarService) {

  }
  ngOnInit(): void {
    this.getEditedProduct()
  }

  @ViewChild('productForm') productForm!: NgForm
  isInEditMode: boolean = false

  onAddProduct() {
    if (this.productForm.form.valid) {
      let New_Obj: Iproduct = {
        ...this.productForm.form.value,
        serviceId: Date.now().toString()
      }
      this._productservice.createNewProduct(New_Obj).subscribe({
        next: (data) => {
          this._snackBar.openSnackBar(data.msg)
          this.productForm.reset()
        }
      })
    }

  }
  getEditedProduct() {
    this._productservice.editObjects.subscribe({
      next: (data) => {
        this.editObjPatch = data
        this.isInEditMode = true
        this.productForm.form.patchValue(data)
      }
    })
  }
  onUpdateproduct() {
    if (this.productForm.form.valid) {
      let Updated_Obj: Iproduct = {
        ...this.productForm.form.value,
        serviceId: this.editObjPatch.serviceId
      }
      this._productservice.updatedObj(Updated_Obj).subscribe({
next: (data)=>{
  this._snackBar.openSnackBar(data.msg)
  this.isInEditMode=false
  this.productForm.reset()
}
      })



    }

  }

}
