package com.teksystems.Exception;

public class UserIdNotFoundException extends RuntimeException {
	  public UserIdNotFoundException() {
	        super();
	    }
  public UserIdNotFoundException(String message) {
      super(message);
  }
}