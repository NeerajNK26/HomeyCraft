package com.teksystems.exception;

public class UserIdNotFoundException extends RuntimeException {
	  public UserIdNotFoundException() {
	        super();
	    }
    public UserIdNotFoundException(String message) {
        super(message);
    }
}