import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { ServiceService } from '../service/service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pass',
  standalone: true,
  imports: [RouterOutlet,FormsModule],
  templateUrl: './pass.component.html',
  styleUrl: './pass.component.css'
})
export class PassComponent {
  constructor(private router:Router,private std:ServiceService){}

    register(data:any){
    this.std.addstudent(data.value).subscribe(
      (resp)=>{
        console.log(resp);
        alert("Student upply for Bus Pass Successfully...!");
        this.router.navigate(["login"]);
      },
      (err)=>{
        console.log(err);
      }
    )
  }
}
