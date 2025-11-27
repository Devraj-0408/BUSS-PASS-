import { Component } from '@angular/core';
import { ServiceService } from '../service/service.service';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-viewpass',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './viewpass.component.html',
  styleUrl: './viewpass.component.css'
})
export class ViewpassComponent {

  constructor(private passService: ServiceService,private route:ActivatedRoute,) { }
  

   cid:any;
      ngOnInit() {//get only id from the url
          this.cid = this.route.snapshot.params['id']; // Get the employee ID from the route parameters
          console.log("id is "+this.cid);
          this.getrecord();
          
      }

  student:any;
      getrecord()
      {
              this.passService.getStudentById(this.cid).subscribe(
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
