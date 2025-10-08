import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLinkActive } from '@angular/router';
import { AppRoutingModule } from "../../app.routes";

@Component({
  selector: 'app-parent',
  imports: [AppRoutingModule],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
// 1st way to pass data
  // username:string|null="";
  // constructor( private route:ActivatedRoute){};

  // ngOnInit(){
  //   this.username = this.route.snapshot.paramMap.get('name');
  //   console.log(this.username);

  // }
// 2nd way to pass data
constructor(private router:Router){}
  goToChild(){
    this.router.navigate(['child', {queryParams:{name:'singh is king'}}])
  }

    users=[
    {
      id:'1',
      name:'anill',
    },    {
      id:'1',
      name:'anilll',
    } ,   {
      id:'11',
      name:'anillllll',
    } ,   {
      id:'11',
      name:'anilllllllllllllll',
    }
  ]
}
