package com.review.repo;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Repository;

import com.review.exception.ReviewNotFoundException;
import com.review.model.Review;


@Repository
@Component
public interface ReviewRepository extends MongoRepository<Review,String>  {
	
	List<Review> findByProductId(String productId) throws ReviewNotFoundException;
}
