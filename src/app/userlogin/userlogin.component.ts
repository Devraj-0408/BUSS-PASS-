import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-userlogin',
  standalone: true,
  imports: [RouterLink,FormsModule],
  templateUrl: './userlogin.component.html',
  styleUrl: './userlogin.component.css'
})
export class UserloginComponent {
  
  user:any;
  pass:any;
  name="admin@1234";
  key="123";
  constructor(private router:Router){}

  login(){
    if(this.user==this.name && this.pass==this.key){
      alert("Login Successfully....!");
      this.router.navigate(['/adminlogin']);
    }
    else{
      alert("invalid username or passwor....!")
    }
  }

}
