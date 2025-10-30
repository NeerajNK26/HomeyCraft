package com.teksystems.exception;

public class CartIdNotFoundException extends RuntimeException {
	
    public CartIdNotFoundException() {
		super();
	
	}

	public CartIdNotFoundException(String message) {
        super(message);
    }
}