package com.review.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.review.exception.ReviewNotFoundException;
import com.review.model.Review;
import com.review.repo.ReviewRepository;


@Service
public class ReviewServiceImpl implements ReviewService{
	
	private ReviewRepository reviewRepository;

	@Autowired
	public ReviewServiceImpl(ReviewRepository reviewRepository) {
		super();
		this.reviewRepository = reviewRepository;
	}

	@Override
	public String addReview(Review review) {
		Review review2 = reviewRepository.save(review);
		return review2.getId();
	}

	@Override
	public void deleteReview(String reviewId) throws ReviewNotFoundException {
		Optional<Review> reviewfound = reviewRepository.findById(reviewId);
		if(reviewfound.isEmpty()) {
			throw new ReviewNotFoundException("The review not found");
		}
		reviewRepository.deleteById(reviewId);
	}

	@Override
	public Review modifyReview(String reviewId, Review review) throws ReviewNotFoundException {
		Optional<Review> reviewfound = reviewRepository.findById(reviewId);
        if (!reviewfound.isPresent()) {
        	throw new ReviewNotFoundException("The review not found");
        }
        Review existingRev = reviewfound.get();
        existingRev.setRating(review.getRating());
        existingRev.setReviews(review.getReviews());
        return reviewRepository.save(review);
	}
	@Override
	 public Optional<Review> getReviewById(String reviewId) {
	        return reviewRepository.findById(reviewId);
	    }
	
	@Override
	public List<Review> getReviewsForProduct(String productId) throws ReviewNotFoundException {
		List<Review> list = reviewRepository.findByProductId(productId);
		if (list == null || list.isEmpty()) throw new ReviewNotFoundException("Reviews Not Found...");
        else return (List<Review>) list;
	}

	@Override
	public List<Review> getAllReview() {
		return reviewRepository.findAll();
	}
	

}
