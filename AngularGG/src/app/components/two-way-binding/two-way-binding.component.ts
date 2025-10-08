import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-binding',
  //import formsModule for using ngModel
  imports: [FormsModule],
  templateUrl: './two-way-binding.component.html',
  styleUrl: './two-way-binding.component.css'
})
export class TwoWayBindingComponent {
  //by ngModel
  name = "anil";
  count = "";


  //by making func and event
  data = "yoyo";
  
  changeName(event : Event){
    const val = (event.target as HTMLInputElement).value;
    this.data=val;
  }
}
