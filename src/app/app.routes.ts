/*
* File: element-component.html
* Author: Baukó Boján
* Copyright: 2026, Baukó Boján
* Group: Szoft II-E
* Date: 2026-12-01
* Github: https://github.com/baukobojan
* Licenc: MIT
*/



import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { ElementComponent } from './element-component/element-component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'home', component: HomeComponent},
    {path: 'element', component: ElementComponent},
    {path: 'about', component: AboutComponent},
];
