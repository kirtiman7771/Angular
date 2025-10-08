import { Component } from '@angular/core';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent {
  //Section-1
  handleevent(event:MouseEvent){
    console.log("funstion called", event.type);
  }
  //Section-2
  handleevent2(event:Event){
    console.log("function called", (event.target as HTMLInputElement).value);
  }
}
