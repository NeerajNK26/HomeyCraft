package com.review.aspects;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.review.exception.ReviewNotFoundException;

@RestControllerAdvice
public class GlobalException {
	@ResponseStatus(HttpStatus.NOT_FOUND)
    @ExceptionHandler(ReviewNotFoundException.class)
    public Map<String,String> ReviewNotFoundExceptionHandler(ReviewNotFoundException exception) 
    {
        Map<String,String>  errorMessage=new LinkedHashMap<>();
        errorMessage.put("Error message",exception.getMessage());
        return errorMessage;
    }
}
