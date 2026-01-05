import { Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { IndiceGenerosComponent } from './generos/indice-generos/indice-generos.component';
import { CrearGenerosComponent } from './generos/crear-generos/crear-generos.component';
import { IndiceActoresComponent } from './actores/indice-actores/indice-actores.component';
import { CrearActoresComponent } from './actores/crear-actores/crear-actores.component';
import { IndiceCinesComponent } from './cines/indice-cines/indice-cines.component';
import { CrearCinesComponent } from './cines/crear-cines/crear-cines.component';
import { CrearPeliculasComponent } from './peliculas/crear-peliculas/crear-peliculas.component';

export const routes: Routes = [
    //creacion de todas las rutas de nuestra aplicación
    {path: '', component: LandingPageComponent},
    {path: 'generos', component: IndiceGenerosComponent},
    {path: 'generos/crear', component: CrearGenerosComponent},

    {path: 'actores', component: IndiceActoresComponent},
    {path: 'actores/crear', component: CrearActoresComponent},
    {path: 'cines', component: IndiceCinesComponent},
    {path: 'cines/crear', component: CrearCinesComponent},
    {path: 'peliculas/crear', component: CrearPeliculasComponent}
];
