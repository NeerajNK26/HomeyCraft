package com.login.controller;


import com.login.DTO.SellerDTO;
import com.login.DTO.UserDTO;
import com.login.exception.UserAlreadyExistsException;
import com.login.exception.UserNotFoundException;
import com.login.model.Seller;
import com.login.model.User;
import com.login.service.LoginService;
import com.login.util.JWTUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1")
//@CrossOrigin("http://localhost:3000")
public class LoginController {

    private LoginService loginService;
    

    @Autowired
    public  LoginController(LoginService loginService)
    {
        this.loginService=loginService;
    }

    @PostMapping("/user/register")
    public ResponseEntity<?>  register(@RequestBody @Valid User user) throws UserAlreadyExistsException
    {
          User newUser= loginService.register(user);
          return new ResponseEntity<User>(newUser, HttpStatus.CREATED); //201
    }

    @PostMapping("/user/login")
    public ResponseEntity<?>  login(@RequestBody UserDTO userDTO) throws  UserNotFoundException
    {
            User newUser= loginService.login(userDTO);
            Map<String,String> tokenGenerated= JWTUtil.generateToken(userDTO.getEmail());
            return new ResponseEntity<Map<String,String>>(tokenGenerated, HttpStatus.OK) ;//200
    }
    @PostMapping("/seller/register/{email}")
    public ResponseEntity<?>  register( @PathVariable String email, @RequestBody @Valid Seller seller) throws UserAlreadyExistsException
    {
          Seller newSeller= loginService.register(email,seller);
          return new ResponseEntity<Seller>(newSeller, HttpStatus.CREATED); //201
    }

    @PostMapping("/seller/login")
    public ResponseEntity<?>  login(@RequestBody SellerDTO sellerDTO) throws  UserNotFoundException
    {
            Seller newSeller = loginService.login(sellerDTO);
            Map<String,String> tokenGenerated= JWTUtil.generateToken(sellerDTO.getSellerId());
            return new ResponseEntity<Map<String,String>>(tokenGenerated, HttpStatus.OK) ;//200
    }
    
    @GetMapping("/user/get/{email}")
    public ResponseEntity<?> getUser(@PathVariable String email) throws UserNotFoundException
    {
		User newUser = loginService.getUserDetails(email);
		return new ResponseEntity<User>(newUser, HttpStatus.OK);
    	
    }
    
    @GetMapping("/seller/get/{email}")
    public ResponseEntity<?> getSeller(@PathVariable String email) throws UserNotFoundException
    {
		Seller newSeller = loginService.getSellerDetails(email); 
		return new ResponseEntity<Seller>(newSeller, HttpStatus.OK);
    	
    }
    
    @PutMapping("user/update/{email}")
    public ResponseEntity<?>updateUser(@RequestBody User user, @PathVariable String email) throws UserNotFoundException
    {
    	User newUser = loginService.updateUser(user, email);
    	return new ResponseEntity<User>(newUser, HttpStatus.OK);
    }
    @PutMapping("user/update/password/{email}/{password}")
    public ResponseEntity<?>updateUser( @PathVariable String email, @PathVariable String password) throws UserNotFoundException
    {
    	User newUser = loginService.updateUserPassword(email,password);
    	return new ResponseEntity<User>(newUser, HttpStatus.OK);
    }
}
