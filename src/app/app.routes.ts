import { Routes } from '@angular/router';
import { TaskManagerPro } from './task-manager-pro/task-manager-pro';
export const routes: Routes = [
    {path:'dashboard',component:TaskManagerPro},
    {path:" ",redirectTo:'/dashboard',pathMatch:'full'},
    {path:"**",redirectTo:'/dashboard'}
];
