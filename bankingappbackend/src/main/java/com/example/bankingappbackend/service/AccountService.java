package com.example.bankingappbackend.service;

import java.util.List;

import com.example.bankingappbackend.dto.AccountDto;

public interface AccountService {
    AccountDto openAccount(AccountDto accountDto);
    AccountDto getAccountByAccountNumber(Long accountNumber);
    AccountDto deposit(Long accountNumber,double depositAmount);
    AccountDto withdraw(Long accountNumber, double withdrawAmount);
    List<AccountDto> getAllAccounts();
    void deleteAccount(Long accountNumber);
}
