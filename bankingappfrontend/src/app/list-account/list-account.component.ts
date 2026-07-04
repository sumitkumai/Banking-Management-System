import { Component, OnInit } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-account',
  templateUrl: './list-account.component.html',
  styleUrl: './list-account.component.css'
})
export class ListAccountComponent implements OnInit{
  accounts: Account[] = [];
  successMessage : String = '';

  constructor(private accountService:AccountService, private router : Router){}

  ngOnInit(): void {
    this.getAccounts();
  }

  private getAccounts(){
    this.accountService.getAccountList().subscribe(data=> this.accounts = data);
  }

  deposit(accountNumber : number){
    this.router.navigate(['/deposit', accountNumber])
  }

  withdraw(accountNumber : number){
    this.router.navigate(['/withdraw', accountNumber])
  }

  deleteAccount(accountNumber: number){
    this.accountService.deleteAccount(accountNumber).subscribe(()=>{ 
      this.successMessage = 'Account deleted successfully';
      this.getAccounts();

      setTimeout(() => {
        this.successMessage = '';
      }, 5000);
    })
  }
}
