import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceService } from '../service/service.service';

@Component({
  selector: 'app-usdata',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './usdata.component.html',
  styleUrl: './usdata.component.css'
})
export class UsdataComponent {

  constructor(private route:ActivatedRoute,private empserv:ServiceService,private router:Router) {}
   cid:any;
      ngOnInit() {//get only id from the url
          this.cid = this.route.snapshot.params['id']; // Get the employee ID from the route parameters
          console.log("id is "+this.cid);
          this.getrecord();
          
      }

       update(data:any){
      this.empserv.updateStudentById(data.value,this.cid).subscribe(
        (resp)=>{
          console.log(resp);
          alert("Record Updated Successfully..");
          this.router.navigate(["/studentdata"]);
        },
        (err)=>{
          console.log(err);
        }
      )
    }

      student:any;
      getrecord()
      {
              this.empserv.getStudentById(this.cid).subscribe(
              (resp)=>{      
                  this.student=resp;
                  console.log(this.student);
              },
              (err)=>{
                  console.log(err);
              }
              )
      }


}
