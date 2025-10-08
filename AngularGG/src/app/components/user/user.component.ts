import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  route: any;
  constructor(route:ActivatedRoute){}
  ngOnInit(){
    this.route.params.subscribe((params: any)=>{
      console.log(params);
    }
    )
  }
}
