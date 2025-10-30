package com.review.contoller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.review.exception.ReviewNotFoundException;
import com.review.model.Review;
import com.review.service.ReviewServiceImpl;

@RestController
@RequestMapping("/api/v1")
//@CrossOrigin("http://localhost:3000")
public class ReviewController {
	
	private ReviewServiceImpl reviewService;

	@Autowired
	public ReviewController(ReviewServiceImpl reviewService) {
		super();
		this.reviewService = reviewService;
	}
	
	@PostMapping("/review/add")
	public ResponseEntity<?> addReview(@RequestBody Review review) {
		return new ResponseEntity<>(reviewService.addReview(review),HttpStatus.CREATED);
	}
	
	@GetMapping("/review/get")
	public ResponseEntity<?> get() {
		return new ResponseEntity<>(reviewService.getAllReview(),HttpStatus.OK);
	}
	
	@GetMapping("/review/get/{reviewId}")
	public ResponseEntity<?> getReview(@RequestBody String reviewId) {
		return new ResponseEntity<>(reviewService.getReviewById(reviewId),HttpStatus.OK);
	} 
	
	@PutMapping("/review/modify/{reviewId}")
	public ResponseEntity<?> modifyReview(@PathVariable String reviewId,@RequestBody Review review) throws ReviewNotFoundException {
			return new ResponseEntity<>(reviewService.modifyReview(reviewId,review),HttpStatus.OK);
	}
	
	@DeleteMapping("/review/delete/{reviewId}")
	public ResponseEntity<?> deleteReview(@PathVariable String reviewId) throws ReviewNotFoundException {
		reviewService.deleteReview(reviewId);
		return new ResponseEntity<>(HttpStatus.OK);
	}
	
	
	@GetMapping("/review/gets/{productId}")
	public ResponseEntity<?> getReviews(@PathVariable String productId) throws ReviewNotFoundException {
			return new ResponseEntity<>(reviewService.getReviewsForProduct(productId),HttpStatus.OK);
	}

}
