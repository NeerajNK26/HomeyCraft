package com.product.model;

import java.util.List;

import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.mapping.MongoId;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import org.springframework.data.annotation.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Document
public class Product {
@Id
private String productId;
@NotNull(message = " Cannot be Null")
@NotEmpty(message = "Cannot be Empty")
private String productName;
@NotNull(message = " Cannot be Null")
private Integer price;
@NotNull(message = " Cannot be Null")
@NotEmpty(message = "Cannot be Empty")
private String catId;
@NotNull(message = " Cannot be Null")
@NotEmpty(message = "Cannot be Empty")
private String description;
@NotNull(message = " Cannot be Null")
private Integer sellerId;
@NotNull(message = " Cannot be Null")
@Min(value = 0, message = "Quantity must be non-negative")
private  Integer quantity;
@NotNull(message = " Cannot be Null")
@NotEmpty(message = "Cannot be Empty")
private List<String> colors;
@NotNull(message = " Cannot be Null")
@NotEmpty(message = "Cannot be Empty")
private String brandName;
@NotNull(message = " Cannot be Null")
@NotEmpty(message = "Cannot be Empty")
private String offers;
@NotNull(message = " Cannot be Null")
private boolean giftOpt;
@NotNull(message = " Cannot be Null")
@NotEmpty(message = "Cannot be Empty")
private String image;
@NotNull(message = " Cannot be Null")
private Integer offerPrice;
public Product() {
	super();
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
public String getCatId() {
	return catId;
}
public void setCatId(String catId) {
	this.catId = catId;
}
public String getDescription() {
	return description;
}
public void setDescription(String description) {
	this.description = description;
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
public List<String> getColors() {
	return colors;
}
public String getImage() {
    return image;
}

public void setImage(String image) {
    this.image = image;
}
public void setColors(List<String> colors) {
	this.colors = colors;
}
public String getBrandName() {
	return brandName;
}
public void setBrandName(String brandName) {
	this.brandName = brandName;
}
public String getOffers() {
	return offers;
}
public void setOffers(String offers) {
	this.offers = offers;
}
public boolean isGiftOpt() {
	return giftOpt;
}
public void setGiftOpt(boolean giftOpt) {
	this.giftOpt = giftOpt;
}
public Integer getOfferPrice() {
	return offerPrice;
}
public void setOfferPrice(Integer offerPrice) {
	this.offerPrice = offerPrice;
}
//public Product(@NotNull(message = " Cannot be Null") @NotEmpty(message = "Cannot be Empty") String productName,
//		@NotNull(message = " Cannot be Null") Integer price,
//		@NotNull(message = " Cannot be Null") @NotEmpty(message = "Cannot be Empty") String catId,
//		@NotNull(message = " Cannot be Null") @NotEmpty(message = "Cannot be Empty") String description,
//		@NotNull(message = " Cannot be Null") Integer sellerId,
//		@NotNull(message = " Cannot be Null") @Min(value = 0, message = "Quantity must be non-negative") Integer quantity,
//		@NotNull(message = " Cannot be Null") @NotEmpty(message = "Cannot be Empty") List<String> colors,
//		@NotNull(message = " Cannot be Null") @NotEmpty(message = "Cannot be Empty") String brandName,
//		@NotNull(message = " Cannot be Null") @NotEmpty(message = "Cannot be Empty") String offers,
//		@NotNull(message = " Cannot be Null") boolean giftOpt,
//		@NotNull(message = " Cannot be Null") @NotEmpty(message = "Cannot be Empty") String image,
//		@NotNull(message = " Cannot be Null") Integer offerPrice) {
//	super();
//	this.productName = productName;
//	this.price = price;
//	this.catId = catId;
//	this.description = description;
//	this.sellerId = sellerId;
//	this.quantity = quantity;
//	this.colors = colors;
//	this.brandName = brandName;
//	this.offers = offers;
//	this.giftOpt = giftOpt;
//	this.image = image;
//	this.offerPrice = offerPrice;
//}


}
