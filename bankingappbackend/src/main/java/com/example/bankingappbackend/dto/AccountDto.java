package com.example.bankingappbackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class AccountDto {
    private Long accountNumber;
    private String customerName;
    private double accountBalance;

}
