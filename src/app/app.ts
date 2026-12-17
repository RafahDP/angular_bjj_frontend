import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [FormsModule],
  styleUrl: './app.css'
})
export class App {
  teams = ['Infight Merck', 'Alliance', 'Gracie Barra','Sem Equipe','GfTeam']


  athletes = [
    { name: 'Rafah de Paula Fernandes da Cruz', belt: 'Azul finalmente kkkk', weight: 92.200, team: 'Infight Merck' },
    { name: 'renanzinho do grau', belt: 'preta', weight: 92.200, team:'GfTeam' }

  ];
  
  newName: string = ''
  newBelt: 'branca' | 'azul' | 'roxa' | 'marrom' | 'preta' = 'branca';
  newWeight: number = 0
  newTeam: 'Sem Equipe'|'Infight Merck'|'Alliance'|'Gracie Barra'|'GfTeam' = 'Sem Equipe';

  newAthlete() {
    
    if (this.newName === ''){
      return;
    }
    this.athletes.push({name:this.newName, belt:this.newBelt,weight: this.newWeight, team:this.newTeam})
    this.newName = '';
    this.newBelt = 'branca';
    this.newWeight = 0;
    this.newTeam = 'Sem Equipe';
  }


}
