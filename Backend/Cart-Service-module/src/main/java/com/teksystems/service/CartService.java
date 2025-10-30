package com.teksystems.service;

import java.util.List;

import com.teksystems.exception.CartIdNotFoundException;
import com.teksystems.exception.ItemAlreadyExistsException;
import com.teksystems.exception.UserIdNotFoundException;
import com.teksystems.model.Cart;

import jakarta.validation.Valid;


public interface CartService {
    Cart addToCart(Cart cart);
    List<Cart> viewCart(String userId) throws UserIdNotFoundException;
    int getTotalPrice(String userId) throws UserIdNotFoundException;
    void removeFromCart(String cartId) throws CartIdNotFoundException;
    Cart updateCartQuantity(String cartId, Integer quantity);
	int removeDataFromCart(String userId)throws UserIdNotFoundException;
}
