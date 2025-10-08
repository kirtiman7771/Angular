import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CounterComponent } from "./components/counter/counter.component";
import { EventsComponent } from "./components/events/events.component";
import { GetSetInputValComponent } from "./components/get-set-input-val/get-set-input-val.component";
import { StyleOptRulesComponent } from './components/style-opt-rules/style-opt-rules.component';
import { IfElseComponent } from './components/if-else/if-else.component';
import { ChildDataComponent } from './components/child-data/child-data.component';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet, CounterComponent, EventsComponent, GetSetInputValComponent],
  // imports: [RouterOutlet, GetSetInputValComponent],
  // imports:[RouterOutlet, StyleOptRulesComponent],
  // imports:[RouterOutlet,IfElseComponent],
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})  
export class AppComponent {
  title = 'AngularGG';
}
