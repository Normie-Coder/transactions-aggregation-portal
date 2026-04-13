import { Injectable } from '@angular/core';
import { GeneralService } from './general-service';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {


  public setItem(key: string, value:any){
    GeneralService.consoleLog('setItem >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>');
    localStorage.setItem(key, value);
  }

  public getItem(key:string){
    
    return localStorage.getItem(key);
  }

  public setBoolean(key:string, value:boolean){
    localStorage.setItem(key, String(value));
  }

  public getBoolean(key:string){
    return localStorage.getItem(key) === 'true';
  }

  public setObject(key:string, value: object){
    // GeneralService.consoleLog('setObject >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>');
    localStorage.setItem(key, JSON.stringify(value));
  }

 public  getObject(key:string){
    return JSON.parse(localStorage.getItem(key));
  }

  public  clear(){
    GeneralService.consoleLog('clear >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>');
    localStorage.clear();
  }

  public clearItem(key:string){
    localStorage.removeItem(key);
  }
}
