package com.review.service;

import java.util.List;
import java.util.Optional;

import com.review.exception.ReviewNotFoundException;
import com.review.model.Review;

public interface ReviewService {
	
	public String addReview(Review review);
	public void deleteReview(String reviewId) throws ReviewNotFoundException;
	public Review modifyReview(String reviewId,Review review) throws ReviewNotFoundException;
	public List<Review> getReviewsForProduct(String productId) throws ReviewNotFoundException;
	public Optional<Review> getReviewById(String reviewId);  
	public List<Review> getAllReview();  

}
