import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-styling',
  imports: [],
  templateUrl: './dynamic-styling.component.html',
  styleUrl: './dynamic-styling.component.css'
})
export class DynamicStylingComponent {
  bgColor ="green";
  fontSize = "80px";

  // fontSize = "80";
  
  headingSizeBig = "98px";
  headingSizeSmall= "40px";

  zoom = true;

  updateHeadingSize() {
    this.zoom = !this.zoom;
  }
}
