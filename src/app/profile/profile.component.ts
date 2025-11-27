import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ServiceService } from '../service/service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

  constructor(private router:Router,private route:ActivatedRoute,private service:ServiceService) { }

   //Student Login
  cid:any;
      ngOnInit() {//get only id from the url
          this.cid = this.route.snapshot.params['id']; // Get the employee ID from the route parameters
          console.log("id is "+this.cid);
          this.getrecord();
          
      }

   student:any;
      getrecord()
      {
              this.service.getStudentById(this.cid).subscribe(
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
