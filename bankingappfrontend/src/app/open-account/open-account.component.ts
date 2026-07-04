import { Component } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-open-account',
  templateUrl: './open-account.component.html',
  styleUrl: './open-account.component.css'
})
export class OpenAccountComponent {
  account : Account = new Account();

  constructor(private accountService: AccountService, private router: Router){}

  onSubmit(){
    this.openAccount();
  }

  openAccount(){
    this.accountService.openAccount(this.account).subscribe(data=>{
      this.goToAccountList();
    })
  }

  goToAccountList(){
    this.router.navigate(['/accounts']);
  }
}
