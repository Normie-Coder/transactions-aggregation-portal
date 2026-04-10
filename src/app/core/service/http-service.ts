import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general-service';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  constructor(private http:HttpClient) { }

  public connectToServer(serverUrl:string, data:any, methodType: string, isAuthenticated:boolean){
    
    

    

    
     
    if (methodType === 'POST'){
      let httpOptions;
      if (isAuthenticated){
        httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer '+localStorage.getItem('token')
      })
      };
      }
      else{
        httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        
      })
      };
      }

      
       return this.http.post<HttpResponse<any>>(serverUrl, data, httpOptions);
    }
    else if (methodType === 'GET'){
      GeneralService.consoleLog(serverUrl);
      let header = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer '+localStorage.getItem('token')
      })
    }
     
      return this.http.get(serverUrl,header);
    }

    else if (methodType ==='PUT'){
      GeneralService.consoleLog(serverUrl);
      let header = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer '+localStorage.getItem('token')
      })
    }
     
      return this.http.put(serverUrl,data,header);
    }

    else if (methodType ==='DELETE'){
      GeneralService.consoleLog(serverUrl);
      let header = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer '+localStorage.getItem('token')
      })
    }
     
      return this.http.delete(serverUrl,header);
    }

    return null;
      
  
  }

 
}
