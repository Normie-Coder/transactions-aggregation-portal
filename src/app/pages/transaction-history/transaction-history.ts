import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { HttpService } from '../../core/service/http-service';
import { LocalStorageService } from '../../core/service/local-storage';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GeneralService } from '../../core/service/general-service';
import { UrlData } from '../../core/data/values/UrlData.model';

@Component({
  selector: 'app-transaction-history',
  imports: [FormsModule, RouterModule, CommonModule,Header, Footer],
  templateUrl: './transaction-history.html',
  styleUrl: './transaction-history.css',
})
export class TransactionHistory implements OnInit, OnDestroy{
  transactionArr:any;
  baseUrl = '';
  error:any = null;

  private httpService = inject(HttpService);
  private localStorageService = inject(LocalStorageService);
  transactionStats:any;

  constructor(private router: Router, 
    private changeDetectorRef: ChangeDetectorRef){
    
  }
  ngOnDestroy(): void {
    this.localStorageService.clearItem('transactions');
  }
  ngOnInit(): void {
    const transactions = this.localStorageService.getObject('transactions');

    if (transactions === null){
      this.baseUrl = UrlData.urlBase;
      const transactionUrl = this.baseUrl + UrlData.getTransactionUrl;
      this.getTranctions(transactionUrl);
    }
    else{
      this.transactionArr = transactions;
      this.transactionStats = this.localStorageService.getObject('transactions-stat');
      GeneralService.consoleLog(this.transactionStats);
    }
  }

  public formatDate(dateString:any): string{
   // GeneralService.consoleLog(dateString)
    
    const formattedDate:string = GeneralService.formatDate(dateString);

    return formattedDate;
  }

  public getTranctions(url:string){
    this.httpService.connectToServer(url, null, 'GET', true).subscribe(response =>{
      GeneralService.consoleLog(response);
      const temp:any = response;
      this.transactionArr = temp.transactionList;
      this.transactionStats = temp.transactionStatistics;
      this.changeDetectorRef.detectChanges();
    });
  
  }


}
