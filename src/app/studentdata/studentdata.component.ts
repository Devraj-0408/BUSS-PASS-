
import { Component } from '@angular/core';
import { ServiceService } from '../service/service.service';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-studentdata',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './studentdata.component.html',
  styleUrl: './studentdata.component.css'
})
export class StudentdataComponent {

  constructor(private service: ServiceService,private router:Router) { }

   ngOnInit(){
    this.studentData();
  }

  Students:any;
    studentData(){
    this.service.getData().subscribe(
      (resp)=>{
        
        this.Students=resp;
        
        console.log(this.Students.Experience);
      },
      (err)=>{
        console.log(err);
      }
    )
  }
  
  //2 import the EmployeeService in the constructor to use its methods
  delete(id:any){
  if(confirm("Do you want to delete this record "+id+ "...!"))//simple popup to confirm deletion massage
    {
        this.service.deleteStudent(id).subscribe(
        (res)=>{
          console.log(res);
          window.location.reload(); // Reload the page to current stage page
          alert("deleted successfully...!");
      },
        (err)=>{
          alert(err);
        }
        )
    }
    else
      {
        alert("Thank you for not deleting the record...!");
      }
    }

    update(id:any){
      this.router.navigate(['usdata',id]);
    }


    getpass(id:any){
      this.router.navigate(['view',id]);
    }
}