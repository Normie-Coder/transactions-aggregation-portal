import { inject, Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage';
import { HttpService } from './http-service';
import { UrlData } from '../data/values/UrlData.model';
import { GeneralService } from './general-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  newtimer:any = null
  private httpService = inject(HttpService);
  private localStorageService = inject(LocalStorageService);

  constructor(private router: Router, 
    ) { }
  public renewToken(){
    let url = UrlData.urlBase + UrlData.refreshTokenUrl;
    setInterval(() => {
      GeneralService.consoleLog('renew token initiated baby>>>>>>>>>>>>>>>>>>>>>>>>>>>>')
    this.connectorToServer(url);
    }, 1000*60*2);
    
  }

  private connectorToServer(renewUrl:string){
    this.httpService.connectToServer(renewUrl,null,'GET',false).subscribe((response:any) =>{
      console.log(response)
      let token = response.token;
      this.localStorageService.setItem('token',token);
    },
    err=> {
      console.log(err);
    });
  }

  isLoggedIn(): boolean{
    return this.localStorageService.getItem('isLoggedIn')==='true';

  }

  login(token:string){
    this.renewToken();
    this.localStorageService.setItem('isLoggedIn', token)
  }

  logout(): void{
    this.localStorageService.clear();
    clearInterval(this.newtimer);
    this.router.navigate(['/sign-in'])
  }
}
