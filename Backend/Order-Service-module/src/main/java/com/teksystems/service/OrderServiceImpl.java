package com.teksystems.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.teksystems.Exception.OrderIdNotFoundException;
import com.teksystems.Exception.SellerIdNotFoundException;
import com.teksystems.Exception.UserIdNotFoundException;
import com.teksystems.model.Order;
import com.teksystems.repository.OrderRepository;



@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private JavaMailSender mailSender;
    
    @Override
    public Order createOrder(Order order) {
        return orderRepository.save(order);
    }

    @Override
    public List<Order> getOrdersByUserId(String userId) throws  UserIdNotFoundException{
        List<Order> allOrders = orderRepository.findAll();
        List<Order> userOrders = new ArrayList<>();

        for (Order order : allOrders) {
            if (order.getCartData() != null && !order.getCartData().isEmpty()) {
                Map<String, Object> cartDataMap = (Map<String, Object>) order.getCartData().get(0);
                
                String orderUserId = (String) cartDataMap.get("userId");

                if (orderUserId != null && orderUserId.equals(userId)) {
                    userOrders.add(order);
                }
            }
        }

        if (userOrders.isEmpty()) {
            throw new UserIdNotFoundException("No orders found for user ID: " + userId);
        }

        return userOrders;
    }

    @Override
    public void sendEmail(String to, String subject, String text) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject(subject);
        message.setText(text);
        message.setFrom("homeycraft111@gmail.com");
        mailSender.send(message);
    }


    @Override
    public List<Map<String, Object>> getOrdersBySellerId(int sellerId) throws SellerIdNotFoundException {
        List<Order> allOrders = orderRepository.findAll();
        List<Map<String, Object>> sellerOrders = new ArrayList<>();

        for (Order order : allOrders) {
            if (order.getCartData() != null && !order.getCartData().isEmpty()) {
                for (Object item : order.getCartData()) {
                    Map<String, Object> cartItem = (Map<String, Object>) item;
                    Integer cartItemSellerId = (Integer) cartItem.get("sellerId");
                    if (cartItemSellerId != null && cartItemSellerId == sellerId) {
                        Map<String, Object> orderDetails = Map.of(
                            "orderId", order.getOrderId(),
                            "Status", order.getStatus(),
                            "productstatus", cartItem.get("productstatus"),
                            "productId", cartItem.get("productId"),
                            "productName", cartItem.get("productName"),
                            "quantity", cartItem.get("quantity"),
                            "price", cartItem.get("price"),
                            "customization", cartItem.get("customization")
                        );
                        sellerOrders.add(orderDetails);
                    }
                }
            }
        }

        if (sellerOrders.isEmpty()) {
            throw new SellerIdNotFoundException("No orders found for seller ID: " + sellerId);
        }

        return sellerOrders;
    }

    @Override
    public String updateProductStatus(String orderId, String productId) throws OrderIdNotFoundException{
        Optional<Order> optionalOrder = orderRepository.findById(orderId);
        if (optionalOrder.isPresent()) {
            Order order = optionalOrder.get();
            boolean productFound = false;

            for (Object item : order.getCartData()) {
                Map<String, Object> cartItem = (Map<String, Object>) item;
                if (productId.equals(cartItem.get("productId"))) {
                    cartItem.put("productstatus", "Delivered");
                    productFound = true;
                }
            }

            if (productFound) {
                orderRepository.save(order);
                return "Delivered";
            } else {
                throw new OrderIdNotFoundException("Product not found with ID: " + productId);
            }
        } else {
            throw new OrderIdNotFoundException("Order not found with ID: " + orderId);
        }
    }
}