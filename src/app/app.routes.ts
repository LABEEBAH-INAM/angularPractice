import { Routes } from '@angular/router';
import { AllRecepies } from './all-recepies/all-recepies';
import { AddRecepies } from './add-recepies/add-recepies';
import { Favourites } from './favourites/favourites';
import { PageNotFound } from './page-not-found/page-not-found';
import { Home } from './home/home';
import { ReactiveForm } from './reactive-form/reactive-form';

export const routes: Routes = [
    {path:'home', component:Home},
    {path:'allrecepies', component:AllRecepies},
    {path:'addRecepies',component:AddRecepies},
    {path:'loginform', component:ReactiveForm},
    {path:'favourites',component:Favourites},

    
    {path:'**', component:PageNotFound}
];
