package com.login.DTO;

public class SellerDTO {
	
	private Integer sellerId;
    private String password;
	public Integer getSellerId() {
		return sellerId;
	}
	public void setSellerId(Integer sellerId) {
		this.sellerId = sellerId;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public SellerDTO(Integer sellerId, String password) {
		super();
		this.sellerId = sellerId;
		this.password = password;
	}
	public SellerDTO() {
		super();
	}

}
