import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  //services
  // constructor() {
  //   console.log("product service");
  //  }

  //  getProducationData(){
  //   return[
  //     {name:'mobile',branch:'samsung', price:'20000'},
  //     {name:'laptop',branch:'lenevo', price:'55000'},
  //     {name:'ipad',branch:'apple', price:'28000'},
  //   ]
  //  }

  //API
  constructor(private http: HttpClient) {}

  getProductList() {
    const url = 'https://dummyjson.com/products';
    return this.http.get(url);
  }

  //     getProductList():Observable<User[]>{
  //      const url = "https://dummyjson.com/products";
  //     return this.http.get(url);
  // }

  postProductList(user: User): Observable<User> {
    //here we will set single obj
    const url = 'https://dummyjson.com/products';
    return this.http.post<User>(url, {user});
  }
}
