import React, { useState, useEffect } from 'react';
import { Button, Card, CardContent, Typography, Modal } from '@mui/material';
import axios from 'axios';
import Navbar from './Navbar';

import UpdateForm from './Updateform';
import SellerDisplayOnClick from './SellerDisplayOnClick';
import Footer from '../auth-profile/footer';
import { useNavigate } from 'react-router-dom';
 
const ProductList = () => {
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const sellerId = localStorage.getItem('sellerId');
  const token = localStorage.getItem('userLogin')
 
  const handleOpenDetailsModal = (productId) => {
    setSelectedProductId(productId);
    setShowDetailsModal(true);
    const product = products.find(product => product.productId === productId);
    setSelectedProduct(product);
  };
 
  const handleOpenUpdateModal = (productId) => {
    setSelectedProductId(productId);
    setShowUpdateModal(true);
    const product = products.find(product => product.productId === productId);
    setSelectedProduct(product);
  };
 
  const handleClose = () => {
    setSelectedProductId(null);
    setShowDetailsModal(false);
    setShowUpdateModal(false);
  };
 
  const [products, setProducts] = useState([]);
  const sellerToken = localStorage.getItem('sellerLogin')
  useEffect(() => {
    axios.get(`http://localhost:10000/api/protected/product/gets/${sellerId}`,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error('Error fetching products:', error);
      });
  });
  const navigate = useNavigate()
  const deleteProduct = (productId) => {
    axios.delete(`http://localhost:10000/api/protected/product/delete/${productId}`,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        console.log('Product deleted:', response.data);
        setProducts(prevProducts => prevProducts.filter(product => product.productId !== productId));
      })
      .catch(error => {
        console.error('Error deleting product:', error);
      });
  };
 
  return (
    <section style={{ backgroundColor: "#eee", minHeight: "100vh" }}>
      <Navbar />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: "20px", justifyContent: "center" }}>
        {products.map(product => (
          <Card key={product.productId} style={{ width: '300px', height: "430px", borderRadius: "15px" }}>
            <CardContent style={{ padding: 0 }}>
              <img
                src={`data:image/jpeg;base64,${product.image}`}
                alt="Product Image"
                style={{ width: "300px", height: "200px", cursor: "pointer" }}
                onClick={() => handleOpenDetailsModal(product.productId)}
              />
              <div align="center">
              <Typography variant="h7" style={{textAlign:"center"}}>
                {product.productName}
              </Typography>
              </div>
              <div style={{ textAlign: 'left' , padding:"8px"}}>
                <Typography color="textSecondary" variant="body2">
                  Quantity: {product.quantity}
                </Typography>
                <Typography color="textSecondary" variant="body2">
                  Colors: {Array.isArray(product.colors) ? product.colors.join(', ') : ''}
                </Typography>
                <Typography color="textSecondary" variant="body2">
                  Brand Name: {product.brandName}
                </Typography>
                <Typography color="textSecondary" variant="body2">
                  Gift Option: {product.giftOpt ? 'Yes' : 'No'}
                </Typography>
              </div>
              <div align="center">
                {product.offers && product.offerPrice ? (
                  <>
                    <Typography color="textSecondary" variant="body2">
                      Price: <span style={{ textDecoration: 'line-through' }}>{product.price} Rs</span>
                    </Typography>
                    <Typography color="textPrimary" variant="body1">
                      Get this item for: {product.offerPrice} Rs
                    </Typography>
                  </>
                ) : <Typography color="textSecondary" variant="body2">
                  Price: {product.price} Rs
                  <br />
                  <br />
                </Typography>
                }
 
 
              </div>
              <br />
              <div align="center">
                <Button className="hover-effect"
                  onClick={() => deleteProduct(product.productId)}
                  variant="contained"
                  color="error"
                  size="small"
                  style={{
                    color: '#000000',
                    background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                    borderRadius: '20px',
                    marginRight: '10px',
                    boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                  }}
                >
                  Delete
                </Button>
                <Button
                  onClick={() => handleOpenUpdateModal(product.productId)}
                  variant="contained"
                  color="primary"
                  size="small"
                  style={{
                    color: '#000000',
                    background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                    borderRadius: '20px',
                    marginRight: '10px',
                    boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                    transition: 'background-color 0.3s ease'
                  }}
                >
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
     
        <Modal
          open={showDetailsModal}
          onClose={handleClose}
          aria-labelledby="product-details"
          aria-describedby="detailed-information-about-product"
        >
         
            <SellerDisplayOnClick selectedProductId={selectedProductId}/>
     
        </Modal>
     
        <Modal
          open={showUpdateModal}
          onClose={handleClose}
          aria-labelledby="update-product"
          aria-describedby="update-product-information"
        >
         
            <UpdateForm productId={selectedProductId} handleClose={handleClose} product={selectedProduct} />
       
        </Modal>
      </div>
      <Footer/>
    </section>

  );
};
 
export default ProductList;