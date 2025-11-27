import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-userlogin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './userlogin.component.html',
  styleUrl: './userlogin.component.css'
})
export class UserloginComponent {
  
  user:any;
  pass:any;
 

  constructor(private router:Router){}

  login(){
    if(this.user=="admin@1234" && this.pass=="123"){
      alert("Login Successfully....!");
      this.router.navigate(['/adminlogin']);
    }
    else if(this.user=="user@1234" && this.pass=="123"){
      alert("Login Successfully....!");
      this.router.navigate(['/userlogin']);
    }
    else{
      alert("invalid username or passwor....!")
    }
  }

}
