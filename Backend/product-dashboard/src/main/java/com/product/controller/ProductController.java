package com.product.controller;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.product.exception.CategoryIdNotFoundException;
import com.product.exception.ProductAlreadyExistsException;
import com.product.exception.ProductIdNotFoundException;
import com.product.exception.SellerIdNotFoundException;
import com.product.model.Category;
import com.product.model.Product;
import com.product.service.ProductService;

@RestController
@RequestMapping("/api")
//@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {
	
	
	ProductService productService;
	@Autowired
	ProductController(ProductService ProductService){
		this.productService=ProductService;
	}
	
	@PostMapping("/protected/product/add") 
	public ResponseEntity<?> addItem(@RequestBody Product product)throws ProductAlreadyExistsException{
		Product prod = productService.save(product);
		 return new ResponseEntity<Product>(prod,HttpStatus.CREATED);
	}
	
	@GetMapping("/product/get")
	public ResponseEntity<?> getProd(){
		List<Product> prods=productService.getAll();
		 return new ResponseEntity<List<Product>>(prods,HttpStatus.OK);	
	}
	
	@GetMapping("/product/{productId}")
    public ResponseEntity<?> getById(@PathVariable String productId) throws ProductIdNotFoundException {
        Optional<Product> product = productService.getProductById(productId);
      
            return new ResponseEntity<>(product.get(), HttpStatus.OK);
    }
	@DeleteMapping("/protected/product/delete/{productId}")
	public ResponseEntity<?> deleteProd(@PathVariable String productId) throws ProductIdNotFoundException {
        Optional<Product> deletedprod = productService.getProductById(productId);
        productService.deleteProd(productId);
        System.out.println("Product deleted");
        return new ResponseEntity<>(deletedprod, HttpStatus.OK);  
    }
	@PutMapping("/protected/product/update/{productId}")
	public ResponseEntity<?> updateProd(@PathVariable String productId,@RequestBody Product product) throws ProductIdNotFoundException {
		Product updatedProd = productService.updateProd(productId,product);
		return new ResponseEntity<>(updatedProd, HttpStatus.OK);
	}
	
	@GetMapping("/protected/product/gets/{sellerId}") 
	public ResponseEntity<?> getBySeller(@PathVariable Integer sellerId) throws SellerIdNotFoundException {
	    List<Product> sellerProducts = productService.getBySellerId(sellerId);
	    return new ResponseEntity<List<Product>>(sellerProducts, HttpStatus.OK);
	}
	
	@PostMapping("/protected/category/add")
	public ResponseEntity<?> addCat(@RequestBody Category category){
		Category cat = productService.saveCat(category);
		 return new ResponseEntity<Category>(cat,HttpStatus.CREATED);
	}
	@GetMapping("/protected/category/get")
	public ResponseEntity<?> getAllCategory(){
		List<Category> catgs=productService.getAllCat();
		 return new ResponseEntity<List<Category>>(catgs,HttpStatus.OK);	
	}
	
	@GetMapping("/protected/category/get/{catId}")
	public ResponseEntity<?> getByCategId(@PathVariable String catId) throws CategoryIdNotFoundException {
	    Optional<Category> catDetailById = productService.getCatById(catId);
	    return new ResponseEntity< Optional<Category>>(catDetailById, HttpStatus.OK);
	}
	
	@GetMapping("/product/getp/{catId}")
	public ResponseEntity<?> getprodbyCatId(@PathVariable String catId) throws CategoryIdNotFoundException {
	    List<Product> prodByCat = productService.getprodByCat(catId);
	    return new ResponseEntity< List<Product>>(prodByCat, HttpStatus.OK);
	}
	@GetMapping("/product/getOffers")
	public ResponseEntity<?> getprodbyOffers() {
	    List<Product> prodByOffers = productService.getProductByOffers();
	    return new ResponseEntity<List<Product>>(prodByOffers, HttpStatus.OK);
	}
	@PutMapping("/protected/product/quantity/{productId}/{quantity}")
	public ResponseEntity<?> updateQuant(@PathVariable String productId,@PathVariable Integer quantity) throws ProductIdNotFoundException {
	   Product prodQuant = productService.updateQuantity(productId,quantity);
	    return new ResponseEntity<Product>(prodQuant, HttpStatus.OK);
}
}
