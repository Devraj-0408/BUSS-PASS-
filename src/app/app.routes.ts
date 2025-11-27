import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { UserloginComponent } from './userlogin/userlogin.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { CreateaccountComponent } from './createaccount/createaccount.component';
import { ViewpassComponent } from './viewpass/viewpass.component';
import { UserprofileComponent } from './userprofile/userprofile.component';
import { StudentdataComponent } from './studentdata/studentdata.component';
import { AdminprofileComponent } from './adminprofile/adminprofile.component';
import { UsdataComponent } from './usdata/usdata.component';
import { PassComponent } from './pass/pass.component';
import { PassgetbyidComponent } from './passgetbyid/passgetbyid.component';
import { ProfileComponent } from './profile/profile.component';

export const routes: Routes = [
    {component:UserloginComponent,path:"login"},
    {component:DashboardComponent,path:""},
    {component:AdminloginComponent,path:"adminlogin"},
    {component:AboutComponent,path:"about"},
    {component:CreateaccountComponent,path:"account"},
    {component:UserprofileComponent,path:"userprofile"},
    {component:ViewpassComponent,path:"view/:id"},
    {component:StudentdataComponent,path:"studentdata"},
    {component:AdminprofileComponent,path:"adminprofile"},
    {component:ContactComponent,path:"contact"},
    {component:UsdataComponent,path:"usdata/:id"},
    {component:PassComponent,path:"pass"},
    {component:PassgetbyidComponent,path:"passgetbyid"},
    {component:ProfileComponent,path:"profile"}
];
