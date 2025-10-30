package com.review.exception;

import com.review.model.Review;

public class ReviewNotFoundException extends Exception{

	public ReviewNotFoundException(String message) {
		super(message);
	}

	public ReviewNotFoundException() {
		super();
	}

}
