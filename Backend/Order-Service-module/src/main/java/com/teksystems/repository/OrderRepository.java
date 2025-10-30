package com.teksystems.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;

import com.teksystems.model.Order;

@Repository
public interface OrderRepository extends MongoRepository<Order,String> {

		Optional<Order> findById(String orderId);
	    
	  // List<Order> getOrdersBySellerId(Integer sellerId);
}
