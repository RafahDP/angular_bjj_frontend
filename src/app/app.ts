import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  athletes = [
    {name:'Rafah de Paula Fernandes da Cruz', belt:'Azul finalmente kkkk', weight:'91.800'},
    {name:'renanzinho do grau', belt:'preta', weight:'92.100' }
  ];
  newAthlete(){
    this.athletes.push({name:'fantasma',belt:'preta', weight:'0'})
  }




}
