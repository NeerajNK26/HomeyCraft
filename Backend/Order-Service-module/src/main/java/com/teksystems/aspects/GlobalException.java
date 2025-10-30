package com.teksystems.aspects;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;

import com.teksystems.Exception.OrderIdNotFoundException;
import com.teksystems.Exception.SellerIdNotFoundException;
import com.teksystems.Exception.UserIdNotFoundException;

import java.util.LinkedHashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalException {


    @ResponseStatus(HttpStatus.NOT_FOUND)
    @ExceptionHandler(SellerIdNotFoundException.class)
    public ResponseEntity<Map<String, String>> sellerIdNotFoundExceptionHandler(SellerIdNotFoundException exception) {
        Map<String, String> errorMessage = new LinkedHashMap<>();
        errorMessage.put("Error Message", exception.getMessage());
        return new ResponseEntity<>(errorMessage, HttpStatus.NOT_FOUND);
    }
    @ResponseStatus(HttpStatus.NOT_FOUND)
    @ExceptionHandler(OrderIdNotFoundException.class)
    public ResponseEntity<Map<String, String>> orderIdNotFoundExceptionHandler(OrderIdNotFoundException exception) {
        Map<String, String> errorMessage = new LinkedHashMap<>();
        errorMessage.put("Error Message", exception.getMessage());
        return new ResponseEntity<>(errorMessage, HttpStatus.NOT_FOUND);
    }
    @ResponseStatus(HttpStatus.NOT_FOUND)
    @ExceptionHandler(UserIdNotFoundException.class)
    public ResponseEntity<Map<String, String>> orderIdNotFoundExceptionHandler(UserIdNotFoundException exception) {
        Map<String, String> errorMessage = new LinkedHashMap<>();
        errorMessage.put("Error Message", exception.getMessage());
        return new ResponseEntity<>(errorMessage, HttpStatus.NOT_FOUND);
    }

  

//    @ExceptionHandler(MethodArgumentNotValidException.class)
//    public Map<String, String> handleMethodArgumentNotValid(MethodArgumentNotValidException exception) {
//        Map<String, String> errorMessage = new LinkedHashMap<>();
//        exception.getBindingResult().getFieldErrors().forEach(error -> 
//            errorMessage.put(error.getField(), error.getDefaultMessage())
//        );
//        return errorMessage;
//    }
//
//    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
//    @ExceptionHandler(Exception.class)
//    public Map<String, String> globalExceptionHandler(Exception exception) {
//        Map<String, String> errorMessage = new LinkedHashMap<>();
//        errorMessage.put("Error Message", exception.getMessage());
//        return errorMessage;
//    }
}
