package com.teksystems.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.teksystems.exception.CartIdNotFoundException;
import com.teksystems.exception.ItemAlreadyExistsException;
import com.teksystems.exception.UserIdNotFoundException;
import com.teksystems.model.Cart;
import com.teksystems.service.CartService;
import jakarta.validation.Valid;



import java.util.List;

@RestController
@RequestMapping("/cart")
//@CrossOrigin("http://localhost:3000")
public class Controller {

   
    private CartService cartService;
  
    @Autowired
    public Controller(CartService cartService) {
		super();
		this.cartService = cartService;
	}

	@PostMapping("/add")
    public Cart addToCart(@RequestBody @Valid Cart cart) {
        return cartService.addToCart(cart);
    }

    @GetMapping("/user/{userId}")
    public List<Cart> viewCart(@PathVariable String userId) throws UserIdNotFoundException{
    	
        return cartService.viewCart(userId);
    }

    @GetMapping("/user/total/{userId}")
    public double getTotalPrice(@PathVariable String userId)throws UserIdNotFoundException {
        return cartService.getTotalPrice(userId);
    }

    @DeleteMapping("/remove/{cartId}")
    public void removeFromCart(@PathVariable String cartId)throws CartIdNotFoundException {
        cartService.removeFromCart(cartId);
    }

    @PutMapping("/update/{cartId}")
    public Cart updateCartQuantity(@PathVariable String cartId,@RequestParam Integer quantity) {
         return  cartService.updateCartQuantity(cartId, quantity);
    }

    @DeleteMapping("/remove/cartdata/{userId}")
    public void removeCartData(@PathVariable String userId) throws UserIdNotFoundException{
        cartService.removeDataFromCart(userId);
    }

    
}
