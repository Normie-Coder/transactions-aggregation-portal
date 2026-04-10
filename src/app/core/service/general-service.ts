import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {
  static arr = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun','Jul','Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  public static formatDate(dateStr:any){
    dateStr = dateStr.replaceAll('-','');
   // GeneralService.consoleLog(dateStr)
    const year = dateStr.substring(0,4);
    const month = dateStr.substring(4,6);
    const day = dateStr.substring(6,8);
   // GeneralService.consoleLog(day)
    //consoleLog()
    return (year + '-' + GeneralService.getMonthName(+month)+ '-'+ day);

  }

  public static getMonthName(num:number){
    return this.arr[num-1];
  }

  public static consoleLog(data:any){
    console.log(data);
  }
}
