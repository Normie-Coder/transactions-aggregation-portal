import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';
import { Transaction } from './pages/transaction/transaction';
import { UserTransaction } from './pages/user-transaction/user-transaction';
import { authGuard } from './core/service/auth-guard';
import { TransactionHistory } from './pages/transaction-history/transaction-history';



export const routes: Routes = [
  
   { 
      path: 'sign-in', 
      
      component: Login
   },
   {
      path: 'transaction',
      component: Transaction,
      canActivate: [authGuard]
   },
   {
      path: 'users',
      component: UserTransaction,
      canActivate: [authGuard]
   },
   {
      path: 'transaction-history',
      component: TransactionHistory,
      canActivate: [authGuard]
   },
   { 
   path: '', 
   redirectTo : '/sign-in', 
   pathMatch: 'full'

  }

];
