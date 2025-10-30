package com.product.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.product.model.Category;

@Repository
public interface CategoryRepository extends MongoRepository<Category, String>{
	Category save(Category category);
	Optional<Category> findByCatId(String catId);
}
