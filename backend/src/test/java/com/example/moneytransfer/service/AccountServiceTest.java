package com.example.moneytransfer.service;

import com.example.moneytransfer.domain.Account;
import com.example.moneytransfer.domain.User;
import com.example.moneytransfer.domain.enums.AccountStatus;
import com.example.moneytransfer.dto.AccountResponse;
import com.example.moneytransfer.exception.AccountNotFoundException;
import com.example.moneytransfer.exception.UnauthorizedAccessException;
import com.example.moneytransfer.repository.AccountRepository;
import com.example.moneytransfer.repository.AccountStatusAuditRepository;
import com.example.moneytransfer.repository.TransactionLogRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AccountServiceTest {

    @Mock
    private AccountRepository accountRepository;

    @Mock
    private TransactionLogRepository transactionLogRepository;

    @Mock
    private AccountStatusAuditRepository accountStatusAuditRepository;

    @InjectMocks
    private AccountService accountService;

    private Account testAccount;
    private User testUser;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setUsername("testuser");

        testAccount = new Account();
        testAccount.setId(1L);
        testAccount.setHolderName("John Doe");
        testAccount.setBalance(new BigDecimal("1000.00"));
        testAccount.setStatus(AccountStatus.ACTIVE);
        testAccount.setUser(testUser);
    }

    @Test
    void getAccount_Success() {
        when(accountRepository.findById(1L)).thenReturn(Optional.of(testAccount));

        AccountResponse response = accountService.getAccount(1L, "testuser");

        assertNotNull(response);
        assertEquals(1L, response.getId());
        assertEquals("John Doe", response.getHolderName());
        assertEquals(new BigDecimal("1000.00"), response.getBalance());
        assertEquals("ACTIVE", response.getStatus());
        verify(accountRepository, times(1)).findById(1L);
    }

    @Test
    void getAccount_NotFound() {
        when(accountRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(AccountNotFoundException.class, () -> {
            accountService.getAccount(1L, "testuser");
        });
        verify(accountRepository, times(1)).findById(1L);
    }

    @Test
    void getAccount_Unauthorized() {
        when(accountRepository.findById(1L)).thenReturn(Optional.of(testAccount));

        assertThrows(UnauthorizedAccessException.class, () -> {
            accountService.getAccount(1L, "wronguser");
        });
        verify(accountRepository, times(1)).findById(1L);
    }
    
    @Test
    void getBalance_Success() {
        when(accountRepository.findById(1L)).thenReturn(Optional.of(testAccount));

        BigDecimal balance = accountService.getBalance(1L, "testuser");

        assertNotNull(balance);
        assertEquals(new BigDecimal("1000.00"), balance);
        verify(accountRepository, times(1)).findById(1L);
    }
}
