import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {
    //class 7
    title = 'Practice1';
    message = 'kya hai bhai';
    y= 10;
    x= 20;
    user1='kirtiman';
    user2='hitesh';
  
    //class 11
    handleClickEvent(){
      console.log('hi');
      this.otherfunc();
    }
    otherfunc(){
      console.log('i m other func')
    }
  
  
  
  
    
  //class 12 data types
  name:string | number= 12;
  
  showname(){
    this.name="gg";
  }
  
  //class 13
  count:number=0;
  
  //we implemented this by using three functions
  handleIncrement(){  
    this.count=this.count+1;
  }
  handleDecrement(){
    this.count=this.count-1;
  }
  handleReset(){
    this.count=0;
  }
  
  val:number=0;
  
  handleCount(val:string){  //we implemented this by using only one function
    if(val=='minus'){
      this.count=this.count-1;
    }
    else if(val=='plus'){
      this.count=this.count+1;
    }
    else{
      this.count=0;
    }
  }
  // Class 14
  
  
}
