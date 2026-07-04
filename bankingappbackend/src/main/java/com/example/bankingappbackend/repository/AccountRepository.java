package com.example.bankingappbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.bankingappbackend.entity.Account;

public interface AccountRepository extends JpaRepository<Account, Long> {
    
}
