import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-createaccount',
  standalone: true,
  imports: [RouterOutlet,RouterLink],
  templateUrl: './createaccount.component.html',
  styleUrl: './createaccount.component.css'
})
export class CreateaccountComponent {

  constructor(private router:Router){}

  register(){
    alert("register successfully...!")
    this.router.navigate(["/userlogin"]);
  }

}
