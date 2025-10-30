package com.teksystems.model;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;




@Document(collection = "carts")
public class Cart {
    @Id
    private String cartId;
    private String productId;
    private String productName;
    private Integer price;
    private String userId;
    private Integer sellerId;
    @Min(value = 1, message = "Quantity must be at least 1")
    private Integer quantity;
    private String imageData; // Add field for image data
    private String customization;
    private String productstatus;
    
	public Cart() {
		
     this.productstatus= "processing";
	}

	public String getCartId() {
		return cartId;
	}

	public void setCartId(String cartId) {
		this.cartId = cartId;
	}

	public String getProductId() {
		return productId;
	}

	public void setProductId(String productId) {
		this.productId = productId;
	}

	public String getProductName() {
		return productName;
	}

	public void setProductName(String productName) {
		this.productName = productName;
	}

	public Integer getPrice() {
		return price;
	}

	public void setPrice(Integer price) {
		this.price = price;
	}

	public String getUserId() {
		return userId;
	}

	public void setUserId(String userId) {
		this.userId = userId;
	}

	public Integer getSellerId() {
		return sellerId;
	}

	public void setSellerId(Integer sellerId) {
		this.sellerId = sellerId;
	}

	public Integer getQuantity() {
		return quantity;
	}

	public void setQuantity(Integer quantity) {
		this.quantity = quantity;
	}

	public String getImageData() {
		return imageData;
	}

	public void setImageData(String imageData) {
		this.imageData = imageData;
	}

	public String getCustomization() {
		return customization;
	}

	public void setCustomization(String customization) {
		this.customization = customization;
	}

	public String getProductstatus() {
		return productstatus;
	}

	public void setProductstatus(String productstatus) {
		this.productstatus = productstatus;
	}

	public Cart(String productId, String productName, Integer price, String userId, Integer sellerId,Integer quantity,String imagedata,
			String customization) {
		super();
		this.productId = productId;
		this.productName = productName;
		this.price = price;
		this.userId = userId;
		this.sellerId = sellerId;
		this.quantity=quantity;
		this.imageData=imagedata;
		this.customization = customization;
	}
	
	
    
    
}
