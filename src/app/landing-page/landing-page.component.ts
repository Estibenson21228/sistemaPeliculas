import { Component, OnInit } from '@angular/core';
import { ListadoPeliculasComponent } from '../peliculas/listado-peliculas/listado-peliculas.component';

@Component({
  selector: 'app-landing-page',
  imports: [ListadoPeliculasComponent],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css'
})
export class LandingPageComponent implements OnInit {
  ngOnInit(): void {
    setTimeout(()=>{
      this.peliculasEnCines=[
        {
        titulo:"spider-man",
        fechaLanzamiento: new Date(),
        precio: 256.66,
        poster:"https://upload.wikimedia.org/wikipedia/en/6/6c/Spider-Man_%282002_film%29_poster.jpg"
        },
        {
        titulo:"spider-man 2",
        fechaLanzamiento: new Date(),
        precio: 455.66,
        poster: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4e/Spider-Man_2_poster.jpg/250px-Spider-Man_2_poster.jpg"
        },
        {
        titulo:"Avengers",
        fechaLanzamiento: new Date(),
        precio: 654.66,
        poster: "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg"
        },
        {
        titulo:"Avengers 2",
        fechaLanzamiento: new Date(),
        precio: 468.66,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF2xlSGbF8khpirh2WqDi2wg2tMJJt3maZgg&s"
        }];
  
      

      this.peliculasProximosEstrenos=[
        {
        titulo:"Avengers 3",
        fechaLanzamiento: new Date(),
        precio: 569.66,
        poster: "https://upload.wikimedia.org/wikipedia/en/4/4d/Avengers_Infinity_War_poster.jpg"
        },
        {
        titulo:"Avengers 4",
        fechaLanzamiento: new Date(),
        precio: 569.66,
        poster: "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg"
        },
        {
        titulo:"Iron Man",
        fechaLanzamiento: new Date(),
        precio: 569.66,
        poster: "https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg"
        },
        {
        titulo:"Iron Man 2",
        fechaLanzamiento: new Date(),
        precio: 569.66,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6sfyXje7G0OjWWO958dVzGob7a1yr6Bj9cQ&s"
        }]
      },100)
  }

  peliculasEnCines!: any[];
  peliculasProximosEstrenos!: any[];

}
