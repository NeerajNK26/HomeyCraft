package com.teksystems.Exception;

public class SellerIdNotFoundException extends RuntimeException {
    public SellerIdNotFoundException(String message) {
        super(message);
    }
}