import { Component } from '@angular/core';
import { ServiceService } from '../service/service.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-passgetbyid',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './passgetbyid.component.html',
  styleUrl: './passgetbyid.component.css'
})
export class PassgetbyidComponent {

  constructor(private passService: ServiceService,private router:Router) { }


   ngOnInit(){
    this.studentData();
  }

  Students:any;
    studentData(){
    this.passService.getData().subscribe(
      (resp)=>{
        
        this.Students=resp;
      },
      (err)=>{
        console.log(err);
      }
    )
  }


getpass(id:any){
      this.router.navigate(['view',id]);
    }

    
}
