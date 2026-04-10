import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../../core/data/values/auth.model';
import { UrlData } from '../../../core/data/values/UrlData.model';
import { GeneralService } from '../../../core/service/general-service';
import { HttpService } from '../../../core/service/http-service';
import { LocalStorageService } from '../../../core/service/local-storage';
import { AuthService } from '../../../core/service/auth-service';
import { Footer } from '../../footer/footer';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterModule, CommonModule,Footer],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  @ViewChild('f', {static: false}) signupForm: NgForm;

  private httpService = inject(HttpService);
  private localStorageService = inject(LocalStorageService);
  private authService = inject(AuthService);

  auth: Auth ={
    username: '',
    password :''
  }
  isCredentialsInCorrect:boolean; 
  baseUrl = '';

  constructor(private router: Router, 
    private changeDetectorRef: ChangeDetectorRef,
    ) { }

  ngOnInit(): void {
    this.isCredentialsInCorrect = false;
    this.baseUrl = UrlData.urlBase;
  }

  public onSignIn(){
    console.log('SignIn >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>')
  }

  public onSignUp(){
    console.log('SignUp >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>')
    this.router.navigate(['/sign-up']);
  }

 

  
   onSubmit(event:any){
    
 
    this.auth.username = this.signupForm.value.username;
    this.auth.password = this.signupForm.value.password;

    //console.log(this.isCredentialsInCorrect);

    GeneralService.consoleLog(this.auth);


  
   const loginUrl = this.baseUrl + UrlData.authUserUrl;

  
   this.httpService.connectToServer(loginUrl,this.auth,'POST',false).subscribe(
    (response:any) => {
        GeneralService.consoleLog(response);
        let token = response.token;
        let isAdmin = response.admin;
        let userId = response.userId;

        this.localStorageService.setBoolean('isAdmin', isAdmin);
        this.authService.login('true');
        this.localStorageService.setItem('token', token);
        const usersUrl = this.baseUrl + UrlData.getUsers;

        this.httpService.connectToServer(usersUrl+userId,null,'GET',true).subscribe(user=>{
                GeneralService.consoleLog(user)
              this.localStorageService.setObject('userData',user )
              //this.isCredentialsInCorrect = true;
              this.changeDetectorRef.detectChanges();
              this.router.navigate(['/transaction']);
            },
            err=>{
                GeneralService.consoleLog(err)
                //this.isCredentialsInCorrect = true;
               this.changeDetectorRef.detectChanges();
            }
        )
       
    },
    err => {
      GeneralService.consoleLog(err);
        this.isCredentialsInCorrect = true;
        this.changeDetectorRef.detectChanges();
    }
   
   );
  }
   
}
