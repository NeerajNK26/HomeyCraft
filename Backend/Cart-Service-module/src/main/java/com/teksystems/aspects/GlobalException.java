package com.teksystems.aspects;

import org.springframework.http.HttpStatus;

import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;

import com.teksystems.exception.CartIdNotFoundException;
import com.teksystems.exception.ItemAlreadyExistsException;
import com.teksystems.exception.UserIdNotFoundException;

import java.util.LinkedHashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalException {

    @ResponseStatus(HttpStatus.NOT_FOUND)
    @ExceptionHandler(UserIdNotFoundException.class)
    public Map<String, String> userIdNotFoundExceptionHandler(UserIdNotFoundException exception) {
        Map<String, String> errorMessage = new LinkedHashMap<>();
        errorMessage.put("Error Message", exception.getMessage());
        return errorMessage;
    }

    @ResponseStatus(HttpStatus.NOT_FOUND)
    @ExceptionHandler(CartIdNotFoundException.class)
    public Map<String, String> cartIdNotFoundExceptionHandler(CartIdNotFoundException exception) {
        Map<String, String> errorMessage = new LinkedHashMap<>();
        errorMessage.put("Error Message", exception.getMessage());
        return errorMessage;
    }

//    @ExceptionHandler(MethodArgumentNotValidException.class)
//    public Map<String, String> handleMethodArgumentNotValid(MethodArgumentNotValidException exception) {
//        Map<String, String> errorMessage = new LinkedHashMap<>();
//        exception.getBindingResult().getFieldErrors().forEach(error -> 
//            errorMessage.put(error.getField(), error.getDefaultMessage())
//        );
//        return errorMessage;
//    }

    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    @ExceptionHandler(Exception.class)
    public Map<String, String> globalExceptionHandler(Exception exception) {
        Map<String, String> errorMessage = new LinkedHashMap<>();
        errorMessage.put("Error Message", exception.getMessage());
        return errorMessage;
    }
    
    @ResponseStatus(HttpStatus.CONFLICT)
    @ExceptionHandler(ItemAlreadyExistsException.class)
    public Map<String, String> ItemAlreadyExistsExceptionHandler(ItemAlreadyExistsException exception) {
        Map<String, String> errorMessage = new LinkedHashMap<>();
        errorMessage.put("Error Message", exception.getMessage());
        return errorMessage;
    }
}
