package com.login.model;

import jakarta.persistence.Entity;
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
public class User {
	
	@Id
    @NotNull(message = "Email Cannot be Null")
    @NotEmpty(message = "Email Cannot be Empty")
    private String email;
	@NotNull(message = "Password Cannot be Null")
	@NotEmpty(message = "Pasword Cannot be Empty")
    private String password;
    @NotNull(message = "First Name Cannot be Null")
    @NotEmpty(message = "First Name Cannot be Empty")
    private String firstName;
    @NotNull(message = "Last Name Cannot be Null")
    @NotEmpty(message = "Last Name Cannot be Empty")
    private String lastName;
    @NotNull(message = "Contact Number Cannot be Null")
    @NotEmpty(message = "Contact Number Cannot be Empty")
    private String contactNumber;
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
	public String getFirstName() {
		return firstName;
	}
	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}
	public String getLastName() {
		return lastName;
	}
	public void setLastName(String lastName) {
		this.lastName = lastName;
	}
	public String getContactNumber() {
		return contactNumber;
	}
	public void setContactNumber(String contactNumber) {
		this.contactNumber = contactNumber;
	}
	public User(@NotNull(message = "Email Cannot be Null") @NotEmpty(message = "Email Cannot be Empty") String email,
			@NotNull(message = "Password Cannot be Null") @NotEmpty(message = "Pasword Cannot be Empty") String password,
			@NotNull(message = "First Name Cannot be Null") @NotEmpty(message = "First Name Cannot be Empty") String firstName,
			@NotNull(message = "Last Name Cannot be Null") @NotEmpty(message = "Last Name Cannot be Empty") String lastName,
			@NotNull(message = "Contact Number Cannot be Null") @NotEmpty(message = "Contact Number Cannot be Empty") String contactNumber) {
		super();
		this.email = email;
		this.password = password;
		this.firstName = firstName;
		this.lastName = lastName;
		this.contactNumber = contactNumber;
	}
	public User() {
		super();
	}
    
    
    
}
