import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralService } from './general-service';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  constructor(private http:HttpClient) { }

  public connectToServer(serverUrl:string, data:any, methodType: string, isAuthenticated:boolean, params?:HttpParams){
    
    if (methodType === 'POST'){
    
      let httpOptions  = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      },),withCredentials: true
      };
      
       return this.http.post<HttpResponse<any>>(serverUrl, data, httpOptions);
    }
    else if (methodType === 'GET'){
      GeneralService.consoleLog(serverUrl);
      let options = null;
      if (data == null){
          options = {
          headers: new HttpHeaders({
            'Content-Type': 'application/json',
          }),withCredentials: true,
          params:params,
      
        }
      }
      else{
         options = {
          headers: new HttpHeaders({
            'Content-Type': 'application/json',
          }),withCredentials: true,
          params:params,
      
        }
      }
    

   
     
      return this.http.get(serverUrl,options);
    }

    else if (methodType ==='PUT'){
      GeneralService.consoleLog(serverUrl);
      let header = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      })
    }
     
      return this.http.put(serverUrl,data,header);
    }

    else if (methodType ==='DELETE'){
      GeneralService.consoleLog(serverUrl);
      let header = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      })
    }
     
      return this.http.delete(serverUrl,header);
    }

    return null;
      
  
  }

 
}
