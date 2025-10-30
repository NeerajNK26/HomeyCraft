package com.review.model;

import org.springframework.data.mongodb.core.mapping.Document;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Review {
	
	@Id
    private String Id;
	@NotNull(message = "Customer Email Cannot be Null")
	@NotEmpty(message = "Customer Email Cannot be Empty")
    private String customerEmail;
    @NotNull(message = "ProductId Cannot be Null")
    @NotEmpty(message = "ProductId Cannot be Empty")
    private String productId;
    @NotNull(message = "Reviews Cannot be Null")
    @NotEmpty(message = "Reviews Cannot be Empty")
    private String reviews;
    private int rating;
//	public Review(
//			@NotNull(message = "Customer Email Cannot be Null") @NotEmpty(message = "Customer Email Cannot be Empty") String customerEmail,
//			@NotNull(message = "ProductId Cannot be Null") @NotEmpty(message = "ProductId Cannot be Empty") String productId,
//			@NotNull(message = "Reviews Cannot be Null") @NotEmpty(message = "Reviews Cannot be Empty") String reviews,
//			int rating) {
//		super();
//		this.customerEmail = customerEmail;
//		this.productId = productId;
//		this.reviews = reviews;
//		this.rating = rating;
//	}
//	public Review() {
//		super();
//	}
	public String getId() {
		return Id;
	}
	public void setId(String id) {
		Id = id;
	}
	public String getCustomerEmail() {
		return customerEmail;
	}
	public void setCustomerEmail(String customerEmail) {
		this.customerEmail = customerEmail;
	}
	public String getProductId() {
		return productId;
	}
	public void setProductId(String productId) {
		this.productId = productId;
	}
	public String getReviews() {
		return reviews;
	}
	public void setReviews(String reviews) {
		this.reviews = reviews;
	}
	public int getRating() {
		return rating;
	}
	public void setRating(int rating) {
		this.rating = rating;
	}
    
   
	
}
