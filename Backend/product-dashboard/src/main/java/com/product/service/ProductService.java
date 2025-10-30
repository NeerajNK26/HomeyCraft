package com.product.service;

import java.util.List;

import java.util.Optional;

import com.product.exception.CategoryIdNotFoundException;
import com.product.exception.ProductAlreadyExistsException;
import com.product.exception.ProductIdNotFoundException;
import com.product.exception.SellerIdNotFoundException;
import com.product.model.Category;
import com.product.model.Product;

public interface ProductService {
public Product save(Product product) throws ProductAlreadyExistsException;
public List<Product> getAll();
public Optional<Product> getProductById(String productId) throws ProductIdNotFoundException;
public void deleteProd(String productId) throws ProductIdNotFoundException;
public List<Product> getBySellerId(Integer SellerId) throws SellerIdNotFoundException;
public Product updateProd(String productId, Product product) throws ProductIdNotFoundException;
public Category saveCat(Category category);
public List<Category> getAllCat();
public Optional<Category> getCatById(String catId) throws CategoryIdNotFoundException;
public List<Product>getprodByCat(String catId) throws CategoryIdNotFoundException;
public List<Product>getProductByOffers();
public Product updateQuantity(String productId,Integer quantity) throws ProductIdNotFoundException;
}
