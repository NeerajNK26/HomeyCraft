package com.teksystems.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.teksystems.exception.CartIdNotFoundException;
import com.teksystems.exception.ItemAlreadyExistsException;
import com.teksystems.exception.UserIdNotFoundException;
import com.teksystems.model.Cart;
import com.teksystems.repository.CartRepository;


@Service
public class CartServiceImpl implements CartService {
    
    
    private CartRepository cartRepository;
   
    @Autowired
    public CartServiceImpl(CartRepository cartRepository) {
    	super();
    	this.cartRepository = cartRepository;
    }
    
    @Override
    public Cart addToCart(Cart cart) {
        List<Cart> cartItems = cartRepository.findByUserId(cart.getUserId());
 
        
        Optional<Cart> existingCartItem = cartItems.parallelStream()
            .filter(i -> i.getProductId().equals(cart.getProductId()))
            .findAny();
 
        if (existingCartItem.isPresent()) {
            
            Cart existingCart = existingCartItem.get();
            existingCart.setQuantity(existingCart.getQuantity() + 1);
            return cartRepository.save(existingCart);
        } else {
            
            return cartRepository.save(cart);
        }
    }
    

	@Override
    public List<Cart> viewCart(String userId) throws UserIdNotFoundException{
    	 List<Cart> cartItems = cartRepository.findByUserId(userId);
    	    
    	    if (cartItems.isEmpty()) {
    	        throw new UserIdNotFoundException("No cart items found for user ID: " + userId);
    	    }

    	    return cartItems;

    }

    @Override
    public int getTotalPrice(String userId) throws UserIdNotFoundException {
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        if (cartItems.isEmpty()) {
            throw new UserIdNotFoundException("User ID not found: " + userId);
        }
        return ((int) cartItems.stream()
                .mapToDouble(cart -> cart.getPrice() * cart.getQuantity())
                .sum());
    }

    @Override
    public void removeFromCart(String cartId) throws CartIdNotFoundException {
        if (!cartRepository.existsById(cartId)) {
            throw new CartIdNotFoundException("Cart ID not found: " + cartId);
        }
        cartRepository.deleteById(cartId);
    }

    @Override
    public Cart updateCartQuantity(String cartId, Integer quantity) {
        Cart cart = cartRepository.findById(cartId).orElseThrow(() -> new CartIdNotFoundException("Cart ID not found: " + cartId));
        cart.setQuantity(quantity);
        return cartRepository.save(cart);
    }

    @Override
    public int removeDataFromCart(String userId) throws UserIdNotFoundException  {
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        if (cartItems.isEmpty()) {
            throw new UserIdNotFoundException("User ID not found: " + userId);
        }
        return cartRepository.deleteByUserId(userId);
    }
}
