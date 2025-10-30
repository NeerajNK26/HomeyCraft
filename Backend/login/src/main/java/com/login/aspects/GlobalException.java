package com.login.aspects;


	import com.login.exception.UserAlreadyExistsException;
	import com.login.exception.UserNotFoundException;
	import org.springframework.http.HttpStatus;
	import org.springframework.web.bind.MethodArgumentNotValidException;
	import org.springframework.web.bind.annotation.ControllerAdvice;
	import org.springframework.web.bind.annotation.ExceptionHandler;
	import org.springframework.web.bind.annotation.ResponseStatus;
	import org.springframework.web.bind.annotation.RestControllerAdvice;

	import java.util.LinkedHashMap;
	import java.util.Map;

	@RestControllerAdvice
	public class GlobalException {

		@ExceptionHandler(MethodArgumentNotValidException.class)
		public Map<String, String> MethodArgumentNotValidExceptionHandler(MethodArgumentNotValidException exception) {
			Map<String, String> errorMessage = new LinkedHashMap<>();
			exception.getAllErrors().forEach(error -> {
				errorMessage.put(error.getObjectName(), error.getDefaultMessage());

			});

			return errorMessage;
		}

		@ResponseStatus(HttpStatus.CONFLICT)
		@ExceptionHandler(UserAlreadyExistsException.class)
		public Map<String, String> UserAlreadyExistsExceptionHandler(UserAlreadyExistsException exception) {
			Map<String, String> errorMessage = new LinkedHashMap<>();

			errorMessage.put("Error message", exception.getMessage());

			return errorMessage;
		}

		@ResponseStatus(HttpStatus.NOT_FOUND)
		@ExceptionHandler(UserNotFoundException.class)
		public Map<String, String> UserNotFoundExceptionHandler(UserNotFoundException exception) {
			Map<String, String> errorMessage = new LinkedHashMap<>();

			errorMessage.put("Error message", exception.getMessage());

			return errorMessage;
		}

}
