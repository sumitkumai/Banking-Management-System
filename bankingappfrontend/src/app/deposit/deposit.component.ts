import { Component, OnInit } from '@angular/core';
import { Account } from '../account';
import { AccountService } from '../account.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-deposit',
  templateUrl: './deposit.component.html',
  styleUrl: './deposit.component.css'
})
export class DepositComponent implements OnInit{

  accountNumber : number = 0;
  account : Account = new Account();

  constructor(private accountService: AccountService, private route: ActivatedRoute, private router: Router){}

  ngOnInit(): void {
    this.accountNumber = this.route.snapshot.params['accountNumber'];
    this.accountService.getAccountByAccountNumber(this.accountNumber).subscribe(data=> this.account = data)
  }

  onSubmit(){
    this.accountService.deposit(this.accountNumber, this.account.accountBalance).subscribe(data=>
    {
      this.account = data;
      this.router.navigate(['/accounts']);
    }
    )
  }
}
