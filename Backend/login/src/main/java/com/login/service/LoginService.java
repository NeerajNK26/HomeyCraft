package com.login.service;

import org.springframework.stereotype.Service;

import com.login.DTO.SellerDTO;
import com.login.DTO.UserDTO;
import com.login.exception.UserAlreadyExistsException;
import com.login.exception.UserNotFoundException;
import com.login.model.Seller;
import com.login.model.User;

@Service
public interface LoginService {

    public User register(User user) throws UserAlreadyExistsException;

    public User login(UserDTO user) throws UserNotFoundException;
    
    public Seller register(String userEmail,Seller seller) throws UserAlreadyExistsException;

    public Seller login(SellerDTO sellerDTO) throws UserNotFoundException;
    
    public User getUserDetails(String email) throws UserNotFoundException;
    
    public Seller getSellerDetails(String email) throws UserNotFoundException;
    
    public User updateUser(User user, String email) throws UserNotFoundException;
    
    public User updateUserPassword(String email,String password) throws UserNotFoundException;

}
