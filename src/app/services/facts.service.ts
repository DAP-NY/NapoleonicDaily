import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';


@Injectable({
    providedIn: 'root'
}
)
export class FactsService {
  constructor(private http: HttpClient) {
    Object.assign(this,{http});
   }

   public getService(table: any) {
    console.log('getting');
    return this.http.post<any>('http://localhost:8080/retrieveFacts', table);
  }

  public getRandomFact() {
    return this.http.get<any[]>('http://localhost:8080/randomFact');
  }

  public postData(requestData: any) {
    console.log('posting');
    return this.http.post<any>('http://localhost:8080/insertData', requestData);
  }
}