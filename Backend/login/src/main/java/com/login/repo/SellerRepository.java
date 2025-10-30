package com.login.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.login.model.Seller;

@Repository
public interface SellerRepository extends JpaRepository<Seller,Integer>{

	Optional<Seller> findByEmail(String email);
	Optional<Seller> findBySellerId(Integer sellerId);
}
