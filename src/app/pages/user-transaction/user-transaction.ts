import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpService } from '../../core/service/http-service';
import { GeneralService } from '../../core/service/general-service';
import { LocalStorageService } from '../../core/service/local-storage';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-user-transaction',
  imports: [FormsModule, RouterModule, CommonModule,  Header, Footer],
  templateUrl: './user-transaction.html',
  styleUrl: './user-transaction.css',
})
export class UserTransaction implements OnInit {
  baseUrl = '';
  users:any = null;
  tranUsers:any = null;
  cities:any = null;
  genders:any = null;
  stat:string = 'total';
  lower:number =20;
  upper: number = 70;
  options = [
      {id: 0, name: 'Total'},
      {id: 1, name: 'average'},
      {id: 2, name: 'Count'},
      {id: 3, name: 'Max'},
      {id: 4, name: 'Min'}
   ];

  
   selectedValue:string = null;

  private httpService = inject(HttpService);
  private localStorageService = inject(LocalStorageService);

  constructor(private router: Router, 
    private changeDetectorRef: ChangeDetectorRef){
    
  }
  ngOnInit(): void {
    this.users = this.localStorageService.getObject('userData');

    this.tranUsers = this.users;
  }

  public onChangeStats(stat:any){
     if (this.upper > 70)
      this.upper = 70;
    if (this.upper < 20)
      this.upper=20;
    
    if (this.lower > 70)
      this.lower = 70;
    if (this.lower < 20)
      this.lower=20;
      GeneralService.consoleLog(stat);

      GeneralService.consoleLog(this.upper + ' : '+ this.lower);

      let tempUserArray = [];

      for (let i = 0; i<this.users.length; ++i){
        if(this.users[i].age >= this.lower  && this.users[i].age <= this.upper){
          tempUserArray.push(this.users[i]);
        }
      }

      this.tranUsers = tempUserArray;
  
      this.stat = this.options[stat].name.toLowerCase();
      
      this.changeDetectorRef.detectChanges();
  }

  public onKeyPress(event:any){
    GeneralService.consoleLog(this.lower + ' : '+ this.upper);
   
    if (this.upper< this.lower)
      this.upper = this.lower;
    
    this.changeDetectorRef.detectChanges();
  }

 public onTransactionalHistory(user:any){
  GeneralService.consoleLog(user);
  const transactions:any[] = user.bankTransactions;
  GeneralService.consoleLog(transactions);

  this.localStorageService.setObject('transactions', transactions);
   this.localStorageService.setObject('transactions-stat', user.transactionStatistics);

  this.router.navigate(['/transaction-history']);

}
  
}
