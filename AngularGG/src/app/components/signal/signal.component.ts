import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.css',
})
export class SignalComponent {
  count = signal(10);

  x = 11;

  count2 = signal(90);

  constructor() {
    effect(() => {
      console.log(this.count2());
    });
  }

  updateValue() {
    // //for static data 1. Assigning data 2. ading +1 by clicking button
    // this.x=1;

    // // we can update signal data by wothout notifying customer whe that claue changes
    // this.x=this.x+1;

    // // for signal data
    // this.count2.set(95);
    this.count2.set(this.count2() + 1);
  }

  count3 = signal(199);

  updateCount3(val: string) {
    if (val == 'inc') {
      this.count3.set(this.count3() + 1);
    } else {
      this.count3.set(this.count3() - 1);
    }
  }

  count4 = signal(1999);

  // Data types with signals

  data = signal<string | number>(22);
  // or we can do this to use multiple data types in signal
  // data : WritableSignal<string | number> = signal(22);


  updateSignal() {
    this.data.set('hello');
  }
  //computed signal is read only can't be changes/update
  countVal: Signal<number> = computed(() => 91);

  // update method
  data2 = signal<number>(23);

  updatedata2(){
    this.data2.update((val) => val + 1);
  }


  //Without Computed value using normal properties
  z=19;
  y=20;

  c=this.z+this.y;

  showValue(){
    console.log(this.c);
    //updating the value of z will not effect he sum 
    this.z=100;
    //we we got the same value bcz the sum is done before 
    console.log(this.c); 
  }




  //to get the sum with updated z value is not possible by normal properties
  //we need to use computed signal 
  x1 = signal(10);
  y1 = signal(20);
  z1 = computed(() => this.x1()+this.y1());

  showComputedValue(){
    console.log(this.z1());
    // hwenever there is any update in any signal , it recoputes and show the value
    // this.x1.set(90);
    console.log(this.z1());
    //after this line we can'ts update/set new values bcz its computed above line 
  }

  //we can make a button and update the value before it's computes by click of a button
  updateX(){
    this.x1.set(990);
  }
  }