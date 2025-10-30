package com.teksystems.controller;

import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import com.teksystems.Exception.OrderIdNotFoundException;
import com.teksystems.Exception.SellerIdNotFoundException;
import com.teksystems.Exception.UserIdNotFoundException;
import com.teksystems.model.Order;
import com.teksystems.service.OrderService;



@RestController
@RequestMapping("/orders")
//@CrossOrigin("http://localhost:3000")
public class OrderController {

	@Autowired
	private RestTemplate restTemplate;


	@Autowired
	private OrderService orderService; 
	@PostMapping("/create")
	public ResponseEntity<?> createOrderFromCart(@RequestBody Map<String, String> orderDetails,@RequestHeader("Authorization") String token) {
	    String userId = orderDetails.get("userId");
	    String buyerName = orderDetails.get("buyerName");
	    String contact = orderDetails.get("contact");
	    String address = orderDetails.get("address");
	    
	    HttpHeaders headers = new HttpHeaders();
	    headers.set("Authorization", token);

	    HttpEntity<String> entity = new HttpEntity<>(headers);

	    
	    ResponseEntity<List<Map<String, Object>>> responseEntity = restTemplate.exchange(
	            "http://localhost:9200/cart/user/" + userId,
	            HttpMethod.GET,
	            entity,
	            new ParameterizedTypeReference<List<Map<String, Object>>>() {}
	    );


	    List<Map<String, Object>> cartItems = responseEntity.getBody();

	    double totalAmount = calculateTotalAmount(cartItems);

	    Order order = new Order();
	    order.setCartData(cartItems); 
	    order.setBuyerName(buyerName); 
	    order.setAddress(address); 
	    order.setContact(contact);
	    order.setStatus("Order-Confirmed"); 
	    order.setAmount(totalAmount); 
	    Order savedOrder = orderService.createOrder(order);

	    
	    return ResponseEntity.ok(savedOrder);
	}


	private double calculateTotalAmount(List<Map<String, Object>> cartItems) {
		return cartItems.stream()
				.mapToDouble(item -> (int) item.get("price") * (Integer) item.get("quantity"))
				.sum();
	}
	@GetMapping("/get/{userId}") 
	public List<Order> getOrders(@PathVariable String userId) throws UserIdNotFoundException {
		return orderService.getOrdersByUserId(userId);

	}
	@PostMapping("/success")
	public ResponseEntity<String> handlePaymentSuccess(@RequestBody Map<String, Object> order) throws OrderIdNotFoundException {
	    System.out.println("Received order: " + order); // Log the received order

	    String userId = (String) order.get("USERId");
	    String buyerName = (String) order.get("buyerName");
	    String orderId = (String) order.get("orderId");

	    if (orderId != null) {
	        // Save order and trigger email
	        String subject = "Order Confirmation";
	        String message = "Dear " + buyerName + "\n\nOrderID: " + orderId + ",\n\nYour order has been successfully placed.\n\nThank you for shopping with us!";
	        orderService.sendEmail(userId, subject, message);

	        return ResponseEntity.ok("Payment success and email sent.");
	    } else {
	        return ResponseEntity.badRequest().body("mail is not sent");
	    }
	}

   
	@GetMapping("/get/seller/{sellerId}")
	public List<Map<String, Object>> getSellerOrders(@PathVariable Integer sellerId) throws SellerIdNotFoundException{
		return orderService.getOrdersBySellerId(sellerId);
	}
   
//	  @GetMapping("/update/payment-status/{orderId}")
//	    public ResponseEntity<String> updateOrderStatus(@PathVariable String orderId) {
//	        try {
//	            orderService.updateOrderStatus(orderId);
//	            return ResponseEntity.ok("Order status updated successfully");
//	        } catch (RuntimeException e) {
//	            return ResponseEntity.status(404).body(e.getMessage());
//	        }
//	    }
	  
	  @GetMapping("/update/product-status/{orderId}/{productId}")
	  public ResponseEntity<String> updateProductStatus(@PathVariable String orderId, @PathVariable String productId) throws OrderIdNotFoundException {
	      try {
	          orderService.updateProductStatus(orderId, productId);
	          return ResponseEntity.ok("Delivered");
	      } catch (RuntimeException e) {
	          return ResponseEntity.status(404).body(e.getMessage());
	      }
	  }
	  
	  @PostMapping("/create/buynow")
	  public ResponseEntity<?> createOrderFromBuyNow(@RequestBody Map<String, Object> requestBody) {
	      // Extract orderDetails from the requestBody
	      Map<String, String> orderDetails = (Map<String, String>) requestBody.get("orderDetails");

	      // Extract productDetails from the requestBody
	      List<Map<String, Object>> productDetails = (List<Map<String, Object>>) requestBody.get("productDetails");

	      // Extract data from orderDetails
	      String buyerName = orderDetails.get("buyerName");
	      String contact = orderDetails.get("contact");
	      String address = orderDetails.get("address");

	      // Check for null values in orderDetails
	      if (buyerName == null || contact == null || address == null) {
	          return ResponseEntity.badRequest().body("Required data missing in orderDetails.");
	      }

	      // Check for null or empty productDetails
	      if (productDetails == null || productDetails.isEmpty()) {
	          return ResponseEntity.badRequest().body("Product details missing or empty.");
	      }

	      // Calculate total amount based on product details
	      double totalAmount = calculateTotalAmount(productDetails);

	      // Create an Order object
	      Order order = new Order();
	      order.setBuyerName(buyerName);
	      order.setAddress(address);
	      order.setContact(contact);
	      order.setStatus("Order-Confirmed");
	      order.setAmount(totalAmount);
	      order.setCartData(productDetails);

	      // Save order to the repository using OrderService
	      Order savedOrder = orderService.createOrder(order);

	      // Return the entire saved order with the response
	      return ResponseEntity.ok(savedOrder);
	  }



}

