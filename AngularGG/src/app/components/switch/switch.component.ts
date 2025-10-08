import { Component } from '@angular/core';

@Component({
  selector: 'app-switch',
  imports: [],
  templateUrl: './switch.component.html',
  styleUrl: './switch.component.css'
})
export class SwitchComponent {

  color:string= "red";

  handleColor(val:string){
    this.color = val;
  }
  changeColor(event:Event){
    this.color = (event.target as HTMLInputElement).value;
  }
}
