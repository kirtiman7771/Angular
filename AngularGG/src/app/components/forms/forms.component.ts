import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, FormsModule, NgForm, NgModel } from '@angular/forms';

@Component({
  selector: 'app-forms',
  // imports: [ReactiveFormsModule, NgIf],
  // imports: [FormsModule, NgIf],
  templateUrl: './forms.component.html',
  styleUrl: './forms.component.css',
})
export class FormsComponent {
  //basics reactive forms

  //we can pass default values in formControl('anil')
  // name= new FormControl();
  // password = new FormControl();
  // displayValue(){
  //   console.log(this.name.value,this.password.value);
  // }
  // setValues(){
  //   this.name.setValue('peter');
  //   this.password.setValue('321');
  // }

  //Form grouping in reactive forms
  // profileForm = new FormGroup(
  //   {
  //     name: new FormControl(), //we can pass default values in the bracket
  //     password: new FormControl(),
  //     email:new FormControl()
  //   }
  // );
  // OnSubmit(){
  //   console.log('submit', this.profileForm.value);
  // }
  // SetValues(){
  //   this.profileForm.setValue({
  //     name:'peter',
  //     password:"321",
  //     email:"peter321@gmail.com"
  //   })
  // }

  //Validations in reative forms
  // profileForm = new FormGroup({
  //   name: new FormControl('', [Validators.required]), //we can pass default values in the bracket
  //   password: new FormControl('', [Validators.minLength(5)]),
  //   email: new FormControl('', [Validators.required, Validators.maxLength(25),Validators.pattern('/^[a-zA-Z]+$/')]),
  // });
  // SubmitData() {
  //   console.log(this.profileForm.value);
  // }

  // get name() {
  //   return this.profileForm.get('name');
  // }
  // get password() {
  //   return this.profileForm.get('password');
  // }
  // get email() {
  //   return this.profileForm.get('email');
  // }

  //template driven forms
  // userDetails:any={};
  // addDetails(val:NgForm){
  //   this.userDetails=val;
  //   console.log(val);
  // }

  //template driven form with validation
  // userDetails:any={};
  // addDetails(val:NgForm){
  //   this.userDetails=val;
  //   console.log(val);
  // }
}
