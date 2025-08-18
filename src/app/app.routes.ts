import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { UserloginComponent } from './userlogin/userlogin.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { CreateaccountComponent } from './createaccount/createaccount.component';
import { ViewpassComponent } from './viewpass/viewpass.component';
import { UserComponent } from './user/user.component';
import { UserprofileComponent } from './userprofile/userprofile.component';
import { StudentdataComponent } from './studentdata/studentdata.component';
import { AdminprofileComponent } from './adminprofile/adminprofile.component';

export const routes: Routes = [
    {component:UserloginComponent,path:"login"},
    {component:DashboardComponent,path:""},
    {component:AdminloginComponent,path:"adminlogin"},
    {component:AboutComponent,path:"about"},
    {component:CreateaccountComponent,path:"account"},
    {component:UserComponent,path:"userlogin"},
    {component:UserprofileComponent,path:"userprofile"},
    {component:ViewpassComponent,path:"view"},
    {component:StudentdataComponent,path:"studentdata"},
    {component:AdminprofileComponent,path:"adminprofile"},
    {component:ContactComponent,path:"contact"}
];
