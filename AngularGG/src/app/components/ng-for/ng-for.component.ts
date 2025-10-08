import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-for',
  //we have to import ngFor or ngModule
  imports: [NgFor],
  templateUrl: './ng-for.component.html',
  styleUrl: './ng-for.component.css'
})
export class NgForComponent {
    //user array data
  users = ["Anil","Sam","Kirtiman","Babbar","Anil"]

  students = [
    { name: 'Anil', age:29, email:'anil1879@gmail.com'},
    { name: 'Kirtiman', age:28, email:'kirtiman7676@gmail.com'},
    { name: 'Suraj', age:27, email:'suraj0909@gmail.com'},
    { name: 'Anish', age:25, email:'anish9999@gmail.com'},
    { name: 'Anmol', age:23, email:'anmol0007@gmail.com'},
  ]
}
