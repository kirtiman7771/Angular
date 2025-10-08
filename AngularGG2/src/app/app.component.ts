import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from "./components/user/user.component";
import { CommonModule } from '@angular/common';
import { CurrencyConvertorPipe } from './pipe/currency-convertor.pipe';
import { ProductService } from './services/product.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  // imports: [ UserComponent],
  // imports: [UserComponent],
  // imports: [UserComponent],
  // imports: [CommonModule],
  // imports: [CurrencyConvertorPipe],
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AngularGG2';

  //passing data to child component name => user
  // userName="Bruce";

  // onUserChange(user:string){
  //   this.userName=user;
  // }


  //Reuseable component
  // users=['Anil', 'John', 'Peter', 'Jack'];


  //data from child to parent
  // users:undefined|string[];

  // handleUsers(users:string[]){
  //   console.log(users);
  // }

  // default pipes
    // title = 'AngularGG2';
    // date = new Date;
    // amount= 1232320.00;

  //custom pipes
  // amount = 123349.90;

  //services
  // productData:{
  //   name:string;
  //   branch: string;
  //   price: string;
  // }[] | undefined;
  // constructor(private productService: ProductService){

  // }
  // // getProductData(){
  // //   this.productData = this.productService.getProducationData();
  // //   console.log(this.productData);
  // // }
  // ngOnInit(){
  //    this.productData = this.productService.getProducationData();
  //   console.log(this.productData);
  // }

  //API  GET
  // productlist:any;
  // constructor(private productService: ProductService){

  // }
  // ngOnInit(){
  //   this.productService.getProductList().subscribe((data:any)=>{
  //     console.log(data);
  //     this.productlist=data.products;
  //   })
  // }

  //Get
  users:User[]=[]
  constructor(private productService: ProductService){

  }
  ngOnInit(){
    this.productService.getProductList().subscribe((data:any)=>{
      console.log(data);
      this.users=data;
    })
  }
  addUser(user:User){
    this.productService.postProductList(user).subscribe((data) => {
      console.log(data);
    })
  }
}
