package com.teksystems.service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import com.teksystems.Exception.OrderIdNotFoundException;
import com.teksystems.Exception.SellerIdNotFoundException;
import com.teksystems.Exception.UserIdNotFoundException;
import com.teksystems.model.Order;

public interface OrderService {
	
	    Order createOrder(Order order);
	    
		List<Order> getOrdersByUserId(String userId) throws UserIdNotFoundException;
       
	    void sendEmail(String to, String subject, String text);

		//void updateOrderStatus(String orderId)throws  OrderIdNotFoundException;

		List<Map<String, Object>> getOrdersBySellerId(int sellerId)throws SellerIdNotFoundException;

		String updateProductStatus(String orderId, String productId)throws OrderIdNotFoundException;

	

}

