import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { IonicModule } from '@ionic/angular'; 
import { finalize } from 'rxjs/operators';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';


import { NutricaoService, ItemAlimento } from '../services/nutricao'; 

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 

    IonicModule, 
  ],
})
export class HomePage implements OnInit {

  public alimentos: ItemAlimento[] = [];
  public isLoading = false;
  public errorMessage: string | null = null;
  

  public termoBusca: string = ''; 

  constructor(private nutricaoService: NutricaoService) {
   
    addIcons({ add });
  }

  ngOnInit() {
    this.carregarAlimentos();
  }


  carregarAlimentos(termo?: string) {
    if (termo !== undefined) {
      this.termoBusca = termo;
    }
    
    if (!this.termoBusca.trim()) {
      this.alimentos = [];
      this.errorMessage = null; 
      return; 
    }

    this.isLoading = true;
    this.errorMessage = null; 

    this.nutricaoService.buscarAlimentos(this.termoBusca)
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (dados: ItemAlimento[]) => {
          this.alimentos = dados; 
          
          if (dados.length > 0) {
              this.errorMessage = null;
          }
          
         
          if (dados.length === 0) {
           
            this.errorMessage = `Nenhum alimento encontrado para o termo "${this.termoBusca}".`;
          }
        },
        error: (err: any) => { 
         
          console.error('Erro de Rede/Servidor:', err);
          this.errorMessage = 'Falha crítica ao carregar dados da API. Verifique sua chave ou o console.';
          this.alimentos = [];
        }
      });
  }
}

