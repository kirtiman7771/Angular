import { Component } from '@angular/core';

@Component({
  selector: 'app-if-else',
  imports: [],
  templateUrl: './if-else.component.html',
  styleUrl: './if-else.component.css'
})
export class IfElseComponent {

  // display: boolean=true;

  // x:number= 10;

  // display:boolean=true;
  // hide(){
  //   this.display=false;
  // }
  // show(){
  //   this.display=true;
  // }
  // toggle(){
  //   this.display=!this.display;
  // }

  // togleDiv and change color

  // toggleDiv :boolean=true;
  // toggleTwoDiv(){
  //   this.toggleDiv =! this.toggleDiv;
  // }


  //class-18
  color:number=1;

  handlecolor(val:number){
    this.color=val;
  }

  handleInput(event:Event){
    console.log(parseInt((event.target as HTMLInputElement).value));
    this.color = parseInt((event.target as HTMLInputElement).value);
  }
}
