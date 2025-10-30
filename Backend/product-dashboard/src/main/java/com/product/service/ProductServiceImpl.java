package com.product.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.product.exception.CategoryIdNotFoundException;
import com.product.exception.ProductAlreadyExistsException;
import com.product.exception.ProductIdNotFoundException;
import com.product.exception.SellerIdNotFoundException;
import com.product.model.Category;
import com.product.model.Product;
import com.product.repository.CategoryRepository;
import com.product.repository.ProductRepository;

@Service
public class ProductServiceImpl implements ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @Autowired
    public ProductServiceImpl(ProductRepository productRepository,CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository=categoryRepository;
    }
    
    @Override
    public Product save(Product product) throws ProductAlreadyExistsException {
        Optional<Product> existingProduct = productRepository.findByProductName(product.getProductName());
        if (existingProduct.isPresent()) {
            throw new ProductAlreadyExistsException("Product with name " + product.getProductName() + " already exists.");
        } else {
            return productRepository.save(product);
        }
    }
    
	@Override
	public List<Product> getAll() {
		return productRepository.findAll();
	}
	
	@Override
	 public Optional<Product> getProductById(String productId) throws ProductIdNotFoundException {
	       Optional<Product> prods= productRepository.findById(productId);
	       if(prods.isEmpty()) {
	    	   throw new ProductIdNotFoundException("The product id not found");
	       }
		return productRepository.findById(productId);
	    }

	@Override
	public void deleteProd(String productId) throws ProductIdNotFoundException {
		 Optional<Product> prods= productRepository.findById(productId);
	       if(prods==null) {
	    	   throw new ProductIdNotFoundException("The product id not found");
	       }
		productRepository.deleteById(productId);
	}
	

	@Override
	public Product updateProd(String productId, Product product) throws ProductIdNotFoundException {
	    Optional<Product> prodFound = getProductById(productId);
	    if (prodFound.isPresent()) {
	        Product existingProduct = prodFound.get();
	        existingProduct.setProductName(product.getProductName());
	        existingProduct.setPrice(product.getPrice());
	        existingProduct.setCatId(product.getCatId());
	        existingProduct.setDescription(product.getDescription());
	        existingProduct.setSellerId(product.getSellerId());
	        existingProduct.setQuantity(product.getQuantity());
	        existingProduct.setColors(product.getColors());
	        existingProduct.setBrandName(product.getBrandName());
	        existingProduct.setOffers(product.getOffers());
	        existingProduct.setGiftOpt(product.isGiftOpt());
	        existingProduct.setImage(product.getImage());
	        existingProduct.setOfferPrice(product.getOfferPrice());
	        productRepository.save(existingProduct);
	        
	        System.out.println("Product updated");
	        return existingProduct;
	    } else {
	        System.out.println("Product not found");
	        return null; 
	    }
	}


	@Override
	public List<Product> getBySellerId(Integer SellerId) throws SellerIdNotFoundException {
		List<Product> prods=productRepository.findBySellerId(SellerId);
		if(prods.isEmpty()) {
			throw new SellerIdNotFoundException("Seller Id not found");
		}
		return productRepository.findBySellerId(SellerId);
	}

	@Override
	public Category saveCat(Category category) {
		return categoryRepository.save(category);
	}



	@Override
	public List<Category> getAllCat() {
		return categoryRepository.findAll();
	}

	@Override
	public Optional<Category> getCatById(String catId) throws CategoryIdNotFoundException {
		Optional<Category> prodByCat= categoryRepository.findByCatId(catId);
		if(prodByCat.isEmpty()) {
			throw new CategoryIdNotFoundException("Category id not found"); 
		}
		return categoryRepository.findByCatId(catId) ;
	}


	@Override
	public List<Product> getprodByCat(String catId) throws CategoryIdNotFoundException{
		List<Product> prodByCat= productRepository.findByCatId(catId);
		if(prodByCat.isEmpty()) {
			throw new CategoryIdNotFoundException("Category id not found");
		}
		return productRepository.findByCatId(catId);
	}

	@Override
	public List<Product> getProductByOffers() {
		return productRepository.findByOffers("Yes");
	}

	@Override
	public Product updateQuantity(String productId,Integer quantity) throws ProductIdNotFoundException {
		 Optional<Product> productFound= getProductById(productId);
		 if (productFound.isPresent()) {
		        Product ProductForQuant = productFound.get();
		        Integer newQuant = ProductForQuant.getQuantity()-quantity;
		        ProductForQuant.setQuantity(newQuant);
		        productRepository.save(ProductForQuant);
		        System.out.println("Quantity updated");
		        return ProductForQuant;
		 }  
		 System.out.println("Product not found");
		 return null;
	}		
}
