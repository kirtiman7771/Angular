import { Component } from '@angular/core';

@Component({
  selector: 'app-get-set-input-val',
  imports: [],
  templateUrl: './get-set-input-val.component.html',
  styleUrl: './get-set-input-val.component.css'
})
export class GetSetInputValComponent {
  
  //get a value
  name = ""; displayName = "";
  //param is $event and its type is Event
  getName($events : Event){
    const val = ($events.target as HTMLInputElement).value;
    this.name = val;
  }
  //by button click
  showName(){
    this.displayName=this.name;
  }

  //set a value
  
  setName(){
    this.name="Sam";
  }

  //
  email="";
  getEmail(val:string){
    console.log(val);
    this.email = val;
  }
  setEmail(){
    this.email = "default@gmail.com";
  }
}
