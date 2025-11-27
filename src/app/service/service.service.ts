import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  constructor(private http:HttpClient) { }

  url = "http://localhost:3000";

  public getData() {
    return this.http.get(this.url+"/data");
  }
  public addstudent(data:any) {
    return this.http.post(this.url+"/data", data);
  }
  public deleteStudent(id:any){
    return this.http.delete(this.url+"/data/"+id);
  }
  public getStudentById(id:any){
    return this.http.get(this.url+`/data/${id}`);
  }
  public updateStudentById(uData:any,id:any){
    return this.http.put(this.url+`/data/${id}`,uData);
  }
  public getPassById(id: number): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`);
  }

  

}
