package com.product.aspects;

import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.product.exception.CategoryIdNotFoundException;
import com.product.exception.ProductAlreadyExistsException;
import com.product.exception.ProductIdNotFoundException;
import com.product.exception.SellerIdNotFoundException;

@RestControllerAdvice
public class GlobalException {

	@ResponseStatus(HttpStatus.CONFLICT)
	@ExceptionHandler(ProductAlreadyExistsException.class)
	public Map<String,String> productAlreadyExistsExceptionHandler(ProductAlreadyExistsException exception){
		Map<String,String> errorMessage=new LinkedHashMap<>();
		errorMessage.put("Error Message", exception.getMessage());
		return errorMessage;
	}
	
//	 @ExceptionHandler(MethodArgumentNotValidException.class)
//	    public Map<String, String> handleMethodArgumentNotValid(MethodArgumentNotValidException exception) {
//		 Map<String,String>  errorMessage=new LinkedHashMap<>();
//	        errorMessage.put("Error message",exception.getMessage());
//	        return errorMessage;
//	    }
	 
	    @ResponseStatus(HttpStatus.NOT_FOUND)
	    @ExceptionHandler(ProductIdNotFoundException.class)
	    public Map<String,String> UserNotFoundExceptionHandler(ProductIdNotFoundException exception) 
	    {
	        Map<String,String>  errorMessage=new LinkedHashMap<>();
	        errorMessage.put("Error message",exception.getMessage());
	        return errorMessage;
	    }
	    
	    @ResponseStatus(HttpStatus.NOT_FOUND)
	    @ExceptionHandler(SellerIdNotFoundException.class)
	    public Map<String,String> SelerIdNotFoundExceptionHandler(SellerIdNotFoundException exception) 
	    {
	        Map<String,String>  errorMessage=new LinkedHashMap<>();
	        errorMessage.put("Error message",exception.getMessage());
	        return errorMessage;
	    }
	    @ResponseStatus(HttpStatus.NOT_FOUND)
	    @ExceptionHandler(CategoryIdNotFoundException.class)
	    public Map<String,String> CategoryIdNotFoundExceptionHandler(CategoryIdNotFoundException exception) 
	    {
	        Map<String,String>  errorMessage=new LinkedHashMap<>();
	        errorMessage.put("Error message",exception.getMessage());
	        return errorMessage;
	    }
}


