package com.login.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Seller {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY) 
	private Integer sellerId;
    private String email;
	@NotNull(message = "Password Cannot be Null")
	@NotEmpty(message = "Pasword Cannot be Empty")
    private String password;
    @NotNull(message = "Business Name Cannot be Null")
    @NotEmpty(message = "Business Name Cannot be Empty")
    private String businessName;
    @NotNull(message = "Contact Number Cannot be Null")
    @NotEmpty(message = "Contact Number Cannot be Empty")
    private String contactNumber;
    @NotNull(message = "Address Cannot be Null")
    @NotEmpty(message = "Address Cannot be Empty")
    private String address;
    @NotNull(message = "State Cannot be Null")
    @NotEmpty(message = "State Cannot be Empty")
    private String state;
    @NotNull(message = "Pincode Number Cannot be Null")
    @NotEmpty(message = "Pincode Number Cannot be Empty")
    private String pincode;
	public Seller(
			@NotNull(message = "Password Cannot be Null") @NotEmpty(message = "Pasword Cannot be Empty") String password,
			@NotNull(message = "Business Name Cannot be Null") @NotEmpty(message = "Business Name Cannot be Empty") String businessName,
			@NotNull(message = "Contact Number Cannot be Null") @NotEmpty(message = "Contact Number Cannot be Empty") String contactNumber,
			@NotNull(message = "Address Cannot be Null") @NotEmpty(message = "Address\t Cannot be Empty") String address,
			@NotNull(message = "State Cannot be Null") @NotEmpty(message = "State Cannot be Empty") String state,
			@NotNull(message = "Pincode Number Cannot be Null") @NotEmpty(message = "Pincode Number Cannot be Empty") String pincode) {
		super();
		this.password = password;
		this.businessName = businessName;
		this.contactNumber = contactNumber;
		this.address = address;
		this.state = state;
		this.pincode = pincode;
	}
	public Seller() {
		super();
	}
	public Integer getSellerId() {
		return sellerId;
	}
	public void setSellerId(Integer sellerId) {
		this.sellerId = sellerId;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public String getBusinessName() {
		return businessName;
	}
	public void setBusinessName(String businessName) {
		this.businessName = businessName;
	}
	public String getContactNumber() {
		return contactNumber;
	}
	public void setContactNumber(String contactNumber) {
		this.contactNumber = contactNumber;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
	}
	public String getState() {
		return state;
	}
	public void setState(String state) {
		this.state = state;
	}
	public String getPincode() {
		return pincode;
	}
	public void setPincode(String pincode) {
		this.pincode = pincode;
	}
    
    
    
}
