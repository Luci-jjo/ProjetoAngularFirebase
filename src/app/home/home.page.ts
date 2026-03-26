import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { ILivro } from './acervo.interface';
import { IProduto } from './produto.interface';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})


export class HomePage {
  livros: ILivro [] = [
    {
      isbn: "123",
      titulo: "Uma breve história do tempo",
      categoria: [{ nome: "cientifico" }, { nome: "física" }]
    },
    {
      isbn: "978-8535914849",
      titulo: "1984",
      categoria: [{ nome: "distopia" }, { nome: "ficção" }]
    },
    {
      isbn: "978-8595081536",
      titulo: "O Hobbit",
      categoria: [{ nome: "fantasia" }, { nome: "aventura" }]
    },
    {
      isbn: "978-8532511010",
      titulo: "Harry Potter e a Pedra Filosofal",
      categoria: [{ nome: "fantasia" }, { nome: "juvenil" }]
    },
    {
      isbn: "978-8576082675",
      titulo: "Código Limpo (Clean Code)",
      categoria: [{ nome: "tecnologia" }, { nome: "programação" }]
    },
    {
      isbn: "978-8535902778",
      titulo: "Dom Casmurro",
      categoria: [{ nome: "clássico" }, { nome: "romance" }]
    },
    {
      isbn: "978-8580572162",
      titulo: "Cidades de Papel",
      categoria: [{ nome: "romance" }, { nome: "drama" }]
    },
    {
      isbn: "978-8533615540",
      titulo: "O Senhor dos Anéis: A Sociedade do Anel",
      categoria: [{ nome: "fantasia" }, { nome: "épico" }]
    },
    {
      isbn: "978-8576573005",
      titulo: "Duna",
      categoria: [{ nome: "ficção científica" }]
    },
    {
      isbn: "978-8580448610",
      titulo: "O Iluminado",
      categoria: [{ nome: "terror" }, { nome: "suspense" }]
    },
    {
      isbn: "978-8535911145",
      titulo: "Ensaio Sobre a Cegueira",
      categoria: [{ nome: "literatura" }, { nome: "drama" }]
    },
    {
      isbn: "978-8573269225",
      titulo: "Crime e Castigo",
      categoria: [{ nome: "clássico" }, { nome: "psicológico" }]
    },
    {
      isbn: "978-8520926482",
      titulo: "O Pequeno Príncipe",
      categoria: [{ nome: "fábula" }, { nome: "filosófico" }]
    },
    {
      isbn: "978-8539003839",
      titulo: "O Alquimista",
      categoria: [{ nome: "autoajuda" }, { nome: "aventura" }]
    },
    {
      isbn: "978-8525063007",
      titulo: "Sapiens: Uma Breve História da Humanidade",
      categoria: [{ nome: "história" }, { nome: "antropologia" }]
    },
    {
      isbn: "978-8566639247",
      titulo: "O Homem Mais Rico da Babilônia",
      categoria: [{ nome: "finanças" }, { nome: "educativo" }]
    },
    {
      isbn: "978-8532520661",
      titulo: "O Código Da Vinci",
      categoria: [{ nome: "mistério" }, { nome: "thriller" }]
    },
    {
      isbn: "978-8575033715",
      titulo: "A Revolução dos Bichos",
      categoria: [{ nome: "sátira" }, { nome: "política" }]
    },
    {
      isbn: "978-8501114822",
      titulo: "It: A Coisa",
      categoria: [{ nome: "terror" }, { nome: "ficção" }]
    },
    {
      isbn: "978-8561403997",
      titulo: "Pai Rico, Pai Pobre",
      categoria: [{ nome: "finanças" }, { nome: "negócios" }]
    },
    {
      isbn: "978-8576085379",
      titulo: "Arquitetura Limpa",
      categoria: [{ nome: "tecnologia" }, { nome: "software" }]
    }
  ];

  produtos: IProdutos[] = [
    { id: 1, nome: "Cadeira", categoria: "móveis" },
    { id: 2, nome: "Smartphone Samsung", categoria: "eletrônicos" },
    { id: 3, nome: "Mesa de Jantar", categoria: "móveis" },
    { id: 4, nome: "Notebook Dell", categoria: "eletrônicos" },
    { id: 5, nome: "Geladeira Frost Free", categoria: "eletrodomésticos" },
    { id: 6, nome: "Sofá 3 Lugares", categoria: "móveis" },
    { id: 7, nome: "Monitor 24 Polegadas", categoria: "eletrônicos" },
    { id: 8, nome: "Micro-ondas 30L", categoria: "eletrodomésticos" },
    { id: 9, nome: "Luminária de Mesa", categoria: "decoração" },
    { id: 10, nome: "Fone de Ouvido Bluetooth", categoria: "eletrônicos" },
    { id: 11, nome: "Guarda-Roupa Casal", categoria: "móveis" },
    { id: 12, nome: "Televisão 55' 4K", categoria: "eletrônicos" },
    { id: 13, nome: "Liquidificador", categoria: "eletrodomésticos" },
    { id: 14, nome: "Tapete Persa", categoria: "decoração" },
    { id: 15, nome: "Cama Box Queen", categoria: "móveis" },
    { id: 16, nome: "Teclado Mecânico", categoria: "eletrônicos" },
    { id: 17, nome: "Máquina de Lavar 12kg", categoria: "eletrodomésticos" },
    { id: 18, nome: "Quadro Abstrato", categoria: "decoração" },
    { id: 19, nome: "Ar-Condicionado Inverter", categoria: "eletrodomésticos" },
    { id: 20, nome: "Mouse Gamer", categoria: "eletrônicos" },
    { id: 21, nome: "Estante para Livros", categoria: "móveis" }
  ];
}
