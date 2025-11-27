import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { ServiceService } from '../service/service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-createaccount',
  standalone: true,
  imports: [RouterOutlet,FormsModule],
  templateUrl: './createaccount.component.html',
  styleUrl: './createaccount.component.css'
})
export class CreateaccountComponent {

  constructor(private router:Router,private std:ServiceService){}

    register(data:any){
    this.std.addstudent(data.value).subscribe(
      (resp)=>{
        console.log(resp);
        alert("Employee Registerd Successfully...!");
        this.router.navigate([""]);
      },
      (err)=>{
        console.log(err);
      }
    )
  }



}
