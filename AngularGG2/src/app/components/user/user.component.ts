import { Component, EventEmitter, Input, Output, output } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  //recieving data from parent
  // @Input() user:string='';

  //reuse component
  // @Input() user:string="";

  // sending data to parent
  // @Output() getUsers = new EventEmitter();
  // users = ['Anil', 'John', 'Peter', 'Jack'];

  // loadData() {
  //   this.getUsers.emit(this.users);
  // }
}
