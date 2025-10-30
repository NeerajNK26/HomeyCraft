package com.teksystems.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "orders")
public class Order{
    @Id
    private String orderId;
    private List<?> cartData;
    private String buyerName;
    private String address;
    private String contact;
    private double amount;
    private String status;
    
   
 
	
	public String getOrderId() {
		return orderId;
	}
	public void setOrderId(String orderId) {
		this.orderId = orderId;
	}
	public List<?> getCartData() {
		return cartData;
	}
	public void setCartData(List<?> cartData) {
		this.cartData = cartData;
	}
	public String getBuyerName() {
		return buyerName;
	}
	public void setBuyerName(String buyerName) {
		this.buyerName = buyerName;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
	}
	public String getContact() {
		return contact;
	}
	public void setContact(String contact) {
		this.contact = contact;
	}
	public double getAmount() {
		return amount;
	}
	public void setAmount(double totalAmount) {
		this.amount = totalAmount;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public Order(List<?> cartData, String buyerName, String address, String contact) {
		super();
		this.cartData = cartData;
		this.buyerName = buyerName;
		this.address = address;
		this.contact = contact;
	}
	public Order() {
		super();
		;
	}
	@Override
	public String toString() {
		return "Order [cartData=" + cartData + "]";
	}


   

  
}
