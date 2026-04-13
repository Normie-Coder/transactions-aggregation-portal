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

  categories = [
      {id: 1, name: 'Eating out'},
      {id: 2, name: 'Housing'},
      {id: 10, name: 'Insurance'},
      {id: 3, name: 'Entertainment'},
      {id: 4, name: 'Groceries'},
      {id: 5, name: 'Transport'},
      {id: 6, name: 'Travel & holidays'},
      {id: 7, name: 'Fuel'},
      {id: 8, name: 'Fitness'},
      {id: 9, name: 'Phone and internet'},
      {id: 11, name: 'Hardware'},
      {id: 12, name: 'ATM'},
      {id: 13, name: 'Banking'},
      {id: 14, name: 'Medical'},
      {id: 15, name: 'Utilities'}
   ];

   categorySelectedValue:any[] = this.categories.map(cat=>cat.id);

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
    const data = {id: this.categorySelectedValue, 'lowerLimit':0, 'upperLimit':0 };
    this.httpService.connectToServer(url, data, 'POST', true).subscribe(response =>{
      GeneralService.consoleLog(response);
      const temp:any = response;
      this.transactionArr = temp.transactionList;
      this.transactionStats = temp.transactionStatistics;
      this.changeDetectorRef.detectChanges();
    });
  
  }

  public getTransaction() {
    
    const transactionUrl = this.baseUrl + UrlData.getTransactionUrl;
    this.getTranctions(transactionUrl);

  }


}
