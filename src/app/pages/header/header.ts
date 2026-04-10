import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { LocalStorageService } from '../../core/service/local-storage';
import { AuthService } from '../../core/service/auth-service';
import { GeneralService } from '../../core/service/general-service';

@Component({
  selector: 'app-header',
  imports: [ RouterModule, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit{
  isAdmin: boolean;
  private localStorageService = inject(LocalStorageService);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.isAdmin = this.localStorageService.getBoolean('isAdmin');
  }

  public onTransaction(){
    GeneralService.consoleLog('onTransactionHistory>>>>>>>>>>>>>>>>>>>>>>');
    this.router.navigate(['/transaction']);
  }

  public onSetting(){
    GeneralService.consoleLog('onSetting>>>>>>>>>>>>>>>>>>>>>>');
    this.router.navigate(['/transaction/setting']);
  }

  public onLogout(){
    GeneralService.consoleLog('onLogout>>>>>>>>>>>>>>>>>>>>>>');
    
    this.authService.logout();
     //this.router.navigate(['/sign-in']);
  }

  public onTransactionHistory(){
    this.router.navigate(['/transaction-history']);
  }
}
