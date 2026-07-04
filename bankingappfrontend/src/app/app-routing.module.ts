import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListAccountComponent } from './list-account/list-account.component';
import { OpenAccountComponent } from './open-account/open-account.component';
import { DepositComponent } from './deposit/deposit.component';
import { WithdrawComponent } from './withdraw/withdraw.component';

const routes: Routes = [
  {path:'', redirectTo:'accounts', pathMatch:'full'},
  {path: 'accounts', component:ListAccountComponent},
  {path:'open-account', component:OpenAccountComponent},
  {path:'deposit/:accountNumber', component:DepositComponent},
  {path:'withdraw/:accountNumber', component:WithdrawComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
