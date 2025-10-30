package com.login.service;

import com.login.DTO.SellerDTO;
import com.login.DTO.UserDTO;
import com.login.exception.UserAlreadyExistsException;
import com.login.exception.UserNotFoundException;
import com.login.model.Seller;
import com.login.model.User;
import com.login.repo.SellerRepository;
import com.login.repo.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class LoginServiceImpl implements LoginService {

	private UserRepository userRepository;
	private SellerRepository sellerRepository;

	@Autowired
	public LoginServiceImpl(UserRepository userRepository, SellerRepository sellerRepository) {

		this.userRepository = userRepository;
		this.sellerRepository = sellerRepository;
	}

	@Override
	public User register(User user) throws UserAlreadyExistsException {

		Optional<User> isUserExists = userRepository.findByEmail(user.getEmail());

		if (isUserExists.isPresent())
			throw new UserAlreadyExistsException("User Already Exists.....");
		else {
			String encyrptedPassword = BCrypt.hashpw(user.getPassword(), BCrypt.gensalt());

			user.setPassword(encyrptedPassword);

			User newUser = userRepository.save(user);
			return newUser;
		}

	}

	@Override
	public User login(UserDTO userDTO) throws UserNotFoundException {

		User userFound = null;
		Optional<User> isUserExists = userRepository.findByEmail(userDTO.getEmail());

		if (isUserExists.isPresent()) {
			userFound = isUserExists.get();

			boolean isValid = BCrypt.checkpw(userDTO.getPassword(), userFound.getPassword());

			if (isValid)
				return userFound;
			else
				throw new UserNotFoundException("User Not Found...");
		} else
			throw new UserNotFoundException("User Not Found...");
	}

	@Override
	public Seller register(String userEmail, Seller seller) throws UserAlreadyExistsException {
		Optional<Seller> isSellerExists = sellerRepository.findByEmail(seller.getEmail());

		if (isSellerExists.isPresent())
			throw new UserAlreadyExistsException("Seller Already Exists.....");
		else {
			Optional<User> user = userRepository.findByEmail(userEmail);
	        if (user.isPresent()) {
	            seller.setEmail(user.get().getEmail());
	            String encyrptedPassword = BCrypt.hashpw(seller.getPassword(), BCrypt.gensalt());

				seller.setPassword(encyrptedPassword);
				
				Seller newSeller = sellerRepository.save(seller);
				return newSeller;
	            
	        } else {
	            throw new RuntimeException("User not found with email: " + userEmail);
	        }
			
			
		}
	}

	@Override
	public Seller login(SellerDTO sellerDTO) throws UserNotFoundException {

		Seller sellerFound = null;
		Optional<Seller> isSellerExists = sellerRepository.findBySellerId(sellerDTO.getSellerId());

		if (isSellerExists.isPresent()) {
			sellerFound = isSellerExists.get();
			boolean isValid = BCrypt.checkpw(sellerDTO.getPassword(), sellerFound.getPassword());

			if (isValid)
				return sellerFound;
			else
				throw new UserNotFoundException("Seller Not Found...");
		} else
			throw new UserNotFoundException("Seller Not Found...");

	}

	@Override
	public User getUserDetails(String email) throws UserNotFoundException {
		User userFound = null;
		Optional<User> isUserExists = userRepository.findByEmail(email);

		if (isUserExists.isPresent()) {
			userFound = isUserExists.get();
				return userFound;
		}
		else
			throw new UserNotFoundException("User Not Found...");
	}

	@Override
	public Seller getSellerDetails(String email) throws UserNotFoundException {
		
		Seller sellerFound = null;
		Optional<Seller> isSellerExists = sellerRepository.findByEmail(email);

		if (isSellerExists.isPresent()) {
			sellerFound = isSellerExists.get();
				return sellerFound;
		} else
			throw new UserNotFoundException("Seller Not Found...");
	}

	@Override
	public User updateUser(User user, String email) throws UserNotFoundException {
		
		User userFound = null;
		Optional<User> isUserExists = userRepository.findByEmail(email);

		if (isUserExists.isPresent()) {
			userFound=isUserExists.get();
			userFound.setEmail(user.getEmail());
			userFound.setFirstName(user.getFirstName());
			userFound.setLastName(user.getLastName());
			userFound.setContactNumber(user.getContactNumber());
			userRepository.save(userFound);
			return userFound;
		}
		else
			throw new UserNotFoundException("User Not Found...");
	}

	@Override
	public User updateUserPassword(String email,String password) throws UserNotFoundException {
		
		User userFound = null;
		Optional<User> isUserExists = userRepository.findByEmail(email);

		if (isUserExists.isPresent()) {
			userFound=isUserExists.get();
			String encyrptedPassword = BCrypt.hashpw(password, BCrypt.gensalt());

			userFound.setPassword(encyrptedPassword);
			
			userRepository.save(userFound);
			return userFound;
		}
		else
			throw new UserNotFoundException("User Not Found...");
	}
}
