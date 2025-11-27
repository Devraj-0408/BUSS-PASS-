import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
imagePath = '../../src/assests/bussbackground.avif';

  constructor(private router:Router) { }

  demo(){
    if(confirm("Do you want to Apply for Bus Pass ?")){
        this.router.navigate(['pass']);
    }
    else{
      this.router.navigate(['dashboard']);
    }

    
  }

}
