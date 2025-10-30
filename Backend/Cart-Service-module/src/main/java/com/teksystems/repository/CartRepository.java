package com.teksystems.repository;


import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.teksystems.model.Cart;

import java.util.Collection;
import java.util.List;

@Repository
public interface CartRepository extends MongoRepository<Cart, String> {

          List<Cart> findByUserId(String userId);
         int  deleteByUserId(String userId);
   
}
