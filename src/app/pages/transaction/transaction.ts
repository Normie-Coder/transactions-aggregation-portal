import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { UserTransaction } from '../user-transaction/user-transaction';
import { ProvinceTransaction } from '../province-transaction/province-transaction';
import { GenderTransaction } from '../gender-transaction/gender-transaction';
import { CityTransaction } from '../city-transaction/city-transaction';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, registerables } from 'chart.js';
import { UrlData } from '../../core/data/values/UrlData.model';
import { HttpService } from '../../core/service/http-service';
import { GeneralService } from '../../core/service/general-service';
import { TransactionStatistics } from '../../core/data/values/transactionStatistics.model';
import { LocalStorageService } from '../../core/service/local-storage';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-transaction',
  imports: [FormsModule, RouterModule, CommonModule, Header, Footer],
  templateUrl: './transaction.html',
  styleUrl: './transaction.css',
})
export class Transaction implements OnInit {
  baseUrl = '';
  users:any = null;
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

  
   selectedValue = 0;

  private httpService = inject(HttpService);
  private localStorageService = inject(LocalStorageService);
  constructor(private router: Router, 
    private changeDetectorRef: ChangeDetectorRef){
    Chart.register(...registerables);
  }
  ngOnInit(): void {
    this.baseUrl = UrlData.urlBase;
    const userUrl = this.baseUrl + UrlData.getUsers;

    this.getUsers(userUrl);
    const cityUrl = this.baseUrl + UrlData.getCities;
    this.getCity(cityUrl);

    const genderUrl = this.baseUrl + UrlData.getGenders;
    this.getGender(genderUrl);
    
  }

  public getUsers(url:string){
    this.httpService.connectToServer(url, null, 'GET', true).subscribe(user =>{
      GeneralService.consoleLog(user);
      this.users = user;
      this.changeDetectorRef.detectChanges();
    });
  
  }

  public getCity(url:string){
    this.httpService.connectToServer(url, null, 'GET', true).subscribe(cities =>{
      GeneralService.consoleLog(cities);
      this.cities = cities;
      
      
      
      this.createBarChart();
      this.changeDetectorRef.detectChanges();
  
    });
  
  }

  public getGender(url:string){
    this.httpService.connectToServer(url, null, 'GET', true).subscribe(genders =>{
      GeneralService.consoleLog(genders);
      this.genders = genders;
      this.genderChart();
      
    });

    

    this.changeDetectorRef.detectChanges();
  
  }

  public onChangeStats(stat:any){
    GeneralService.consoleLog(stat);

    this.stat = this.options[stat].name.toLowerCase();
    this.createBarChart()
    this.genderChart();
    this.changeDetectorRef.detectChanges();
  }

  private createBarChart(){
    let chart = Chart.getChart('myBarChart');
      try {
        chart.destroy();
      } catch (error) {
        GeneralService.consoleLog(error);
      }
    
    GeneralService.consoleLog(this.lower + ' : '+ this.upper);
    let cityName:string[] = [];
      let statics:TransactionStatistics[] = [];
      for (let i=0; i<this.cities.length; ++i){
          GeneralService.consoleLog(this.cities[i].name);
          cityName.push(this.cities[i].name);
          if(this.cities[i].transactionStatistics === null){
            let stat: TransactionStatistics = {
              count: 0,
              total: 0,
              min: 0,
              average: 0,
              max: 0
            }

             statics.push(stat);

          }
          else{
            statics.push(this.cities[i].transactionStatistics);
          }
          
      }

      let cityStats:number[] =[];

      

      switch(this.stat)
       {
        case 'total':
          cityStats = statics.map(stat => stat.total);
          break;
        case 'average':
          cityStats = statics.map(stat => stat.average);
          break;
        case 'count':
          cityStats = statics.map(stat => stat.count);
          break;
        case 'min':
          cityStats = statics.map(stat => stat.min);
          break;
        case 'max':
          cityStats = statics.map(stat => stat.max);
          break;
        default:
          cityStats = statics.map(stat => stat.total);
       }
      
      let myChart = new Chart('myBarChart', {
    type: 'bar',
    data: {
      labels: cityName,
      datasets: [{
        label: 'Total transaction per city',
        data: cityStats,
        borderWidth: 1
      }]
    },
    options: {
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
  }

  private genderChart(){
    let chart = Chart.getChart('myPieChart');
      try {
        chart.destroy();
      } catch (error) {
        GeneralService.consoleLog(error);
      }
    let genderName:string[] = [];
      let statics:TransactionStatistics[] = [];
      for (let i=0; i<this.genders.length; ++i){
          GeneralService.consoleLog(this.genders[i].name);
          genderName.push(this.genders[i].name);
          if(this.genders[i].transactionStatistics === null){
            let stat: TransactionStatistics = {
              count: 0,
              total: 0,
              min: 0,
              average: 0,
              max: 0
            }

             statics.push(stat);

          }
          else{
            statics.push(this.genders[i].transactionStatistics);
          }
          
      }

      let cityStats:number[] =[];
      let title:string ='';
      switch(this.stat)
       {
        case 'total':
          cityStats = statics.map(stat => stat.total);
          title = 'total transaction per gender';
          break;
        case 'average':
          cityStats = statics.map(stat => stat.average);
          title = 'average transaction per gender';
          break;
        case 'count':
          cityStats = statics.map(stat => stat.count);
          title = 'number transaction per gender';
          break;
        case 'min':
          cityStats = statics.map(stat => stat.min);
          title = 'minimum value of transaction per gender';
          break;
        case 'max':
          cityStats = statics.map(stat => stat.max);
           title = 'maximum value of transaction per gender';
          break;
        default:
          cityStats = statics.map(stat => stat.total);
          title = 'total transaction per gender';
       }

      let myChart = new Chart('myPieChart', {
    type: 'doughnut',
    data: {
  labels: genderName,
  datasets: [{
    label: title,
    data: cityStats,
    backgroundColor: [
      'rgb(54, 162, 235)',
      'rgb(255, 99, 132)'
      
      
    ],
    hoverOffset: 4
  }]
}, 
options:{
  maintainAspectRatio: false
}
  });
  }

  
  public onUsersTransaction() {
    GeneralService.consoleLog('onUsersTransaction >>>>>>>>>>>>>>>>>>>>>>>>>>>>>');
    this.localStorageService.setObject('userData',this.users);
    this.router.navigate(['/users']);

  }

  

}
