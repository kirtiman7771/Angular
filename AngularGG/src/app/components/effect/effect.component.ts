import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effect',
  imports: [],
  templateUrl: './effect.component.html',
  styleUrl: './effect.component.css'
})
export class EffectComponent {
  userName = signal('Anil');
  count = signal(0);
  displayHeading=false;

  constructor(){
    effect(() => {
      //displayed only for count value 2
      if(this.count()==2){
        this.displayHeading=true;
        //display for onlu 2 second
        setTimeout(() => {
          this.displayHeading=false;
        }, 2000);
      }
      else{
        this.displayHeading=false;
      }
    })
  }

  toggleValue(){
    //current value opposite = !
    // this.displayHeading = !this.displayHeading; 

    this.count.set(this.count()+1)
  }
}
