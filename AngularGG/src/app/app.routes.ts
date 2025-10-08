import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CounterComponent } from './components/counter/counter.component';
import { EventsComponent } from './components/events/events.component';
import { GetSetInputValComponent } from './components/get-set-input-val/get-set-input-val.component';
import { IfElseComponent } from './components/if-else/if-else.component';
import { SwitchComponent } from './components/switch/switch.component';
import { ForloopComponent } from './components/forloop/forloop.component';
import { SignalComponent } from './components/signal/signal.component';
import { EffectComponent } from './components/effect/effect.component';
import { ForloopContextualComponent } from './components/forloop-contextual/forloop-contextual.component';
import { TwoWayBindingComponent } from './components/two-way-binding/two-way-binding.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { DynamicStylingComponent } from './components/dynamic-styling/dynamic-styling.component';
import { NgForComponent } from './components/ng-for/ng-for.component';
import { NgIfComponent } from './components/ng-if/ng-if.component';
import { NgSwitchComponent } from './components/ng-switch/ng-switch.component';
import { ParentComponent } from './components/parent/parent.component';
import { ChildComponent } from './components/child/child.component';
import { UserComponent } from './components/user/user.component';
import { FormsComponent } from './components/forms/forms.component';

// Import all the components you want to link to

export const routes: Routes = [
  { path: 'counter', component: CounterComponent },
  { path: 'events', component: EventsComponent },
  { path: 'get-set-input-val', component: GetSetInputValComponent },
  { path: 'if-else', component: IfElseComponent },
  // The route for "Style option and Rules" will also point to the CounterComponent
  { path: 'style-opt-rules', component: CounterComponent },
  { path: 'switch', component: SwitchComponent },
  { path: 'forloop', component: ForloopComponent },
  { path: 'signal', component: SignalComponent },
  { path: 'effect', component: EffectComponent },
  { path: 'forloop-contexual', component: ForloopContextualComponent },
  { path: 'twoWayBinding', component: TwoWayBindingComponent },
  { path: 'todoList', component: TodoListComponent },
  { path: 'dynamicStyling', component: DynamicStylingComponent },
  { path: 'ngFor', component: NgForComponent },
  { path: 'ngIf', component: NgIfComponent },
  { path: 'ngSwitch', component: NgSwitchComponent },  
  { path: 'parent', component:ParentComponent},
  {path:'child', component:ChildComponent},
  {path:'user/:id/:name', component:UserComponent},
  {path:'forms', component:FormsComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
