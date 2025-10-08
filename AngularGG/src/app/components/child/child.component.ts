import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  userName:string|null="";
  constructor(private route:ActivatedRoute){}
  ngOnInit(){
    this.route.queryParams.subscribe(params=>{
      this.userName = params['name'];
    })
  }
}
