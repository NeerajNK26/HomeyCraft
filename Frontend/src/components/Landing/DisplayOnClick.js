import React from 'react';
import { useState, useEffect } from 'react';
import { Formik } from 'formik';
import { TextField, Button, Checkbox, FormControlLabel, Container, Paper, Typography, MenuItem } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Modal } from 'react-bootstrap';
import Reviews from './Reviews';
const DisplayOnClick = ({ selectedProductId }) => {
  console.log(selectedProductId);
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [reviewModalOpen, setreviewModalOpen] = useState(false);

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  const token = localStorage.getItem('userLogin')
  useEffect(() => {

    axios.get(`http://localhost:10000/api/product/${selectedProductId}`,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        setProducts(response.data);
        console.log(products)
      })
      .catch(error => {
        console.error('Error fetching products:', error);
      });
  }, []);
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
    console.log(inputValue);
  };
  const handleClosereviewModal = () => {
    setreviewModalOpen(false);
  };

  const handleReviewsButtonClick = () => {
    setreviewModalOpen(true);
  };


  const [cartProduct, setCartProduct] = useState([]);
  const navigate = useNavigate();
  const userState = localStorage.getItem('userLogin');
  const handleCart = (productId) => {
    if (userState) {
      console.log(productId)
      axios.get(`http://localhost:10000/api/product/${productId}`,{headers: { Authorization: `Bearer ${token}` }})
        .then(response => {
          setCartProduct(response.data);
          console.log(response)
          console.log(cartProduct);
        })
        .catch(error => {
          console.error('Error fetching products:', error);
        });

      const addCartProduct =
      {
        productId: productId,
        productName: cartProduct.productName,
        price: cartProduct.price,
        quantity: 1,
        userId: localStorage.getItem('userEmail'),
        sellerId: cartProduct.sellerId,
        imageData: cartProduct.image,
        customization: inputValue,
        productstatus: "processing"
      }
      console.log(addCartProduct)
      if (addCartProduct.productName != null && addCartProduct.productId != null) {
        axios.post('http://localhost:10000/cart/add', addCartProduct,{headers: { Authorization: `Bearer ${token}` }}).then((response) => {
          alert("Item Added to cart")
          navigate('/cart')
        }).catch(error => {
          console.error('Error fetching products:', error);
        });
      }
    } else {
      navigate('/userLogin')
    }
  }

  const handleBuyNow = (productid) => {
    if (userState) {
      localStorage.setItem('productId', productid)
      navigate('/BuyNow');
    } else {
      navigate('/userLogin')
    }
  }

  return (
    <>
      <Container maxWidth="md" style={{ marginTop: '20px', position: "absolute", top: "35px", left: "220px", maxHeight: 'calc(100vh - 50px)', overflowY: 'auto' }}>
        <Paper elevation={10} style={{ padding: '20px', borderRadius: "20px", height: "580px", padding: "5px" }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src={`data:image/jpeg;base64,${products.image}`} alt="Product Image" style={{ width: "500px", height: "400px", borderRadius: "20px" }} />
            <div style={{ marginLeft: "20px", flex: 1 }}>
              <div style={{ textAlign: "justify" }}>
                <Typography variant="h6" style={{ fontWeight: "bold", padding: "10px" }}>
                  {products.productName}
                </Typography>
                <Typography variant="h8" style={{ padding: "10px" }}>
                  {products.brandName}
                </Typography>
              </div>
              <div style={{ textAlign: "justify", padding: "10px" }}>
                <div style={{ display: 'flex', justifyContent: "left", alignItems: 'center', gap: "7px" }}>
                  {products.offers && products.offerPrice ? (
                    <>
                      <Typography color="textPrimary" variant="body1" style={{ fontWeight: 'bold' }}>
                        Rs. {products.offerPrice}
                      </Typography>
                      <Typography color="textSecondary" variant="body2" style={{ textDecoration: 'line-through' }}>
                        Rs. {products.price}
                      </Typography>
                      <Typography color="textSecondary" variant="body2" style={{ color: "red" }} >
                        ({((products.price - products.offerPrice) / products.price * 100).toFixed(0)}%)
                      </Typography>
                    </>
                  ) : (
                    <Typography color="textPrimary" variant="body1" style={{ fontWeight: 'bold', textAlign: 'center' }}>
                      Rs {products.price}
                    </Typography>
                  )}
                </div>

                <Typography variant="body2" style={{ textAlign: "justify" }}>
                  {products.description}
                </Typography>
                <br />

                <div style={{ display: 'flex', justifyContent: "left", alignItems: 'center', gap: "7px" }}>
                  <Typography color="textPrimary" variant="body1" style={{ fontWeight: "bold" }}>
                    Avaialable colors:
                  </Typography>
                  <Typography color="textPrimary" variant="body1">
                    {products.colors}
                  </Typography>
                </div>
                <div style={{ display: 'flex', justifyContent: "left", alignItems: 'center', gap: "7px" }}>
                  <Typography color="textPrimary" variant="body1" style={{ fontWeight: "bold" }}>
                    Quantity available:
                  </Typography>
                  <Typography color="textPrimary" variant="body1">
                    {products.quantity}
                  </Typography>
                </div>
              </div>
            </div>

            <div style={{ position: "absolute", top: "430px", left: "78px" }}>
              <div style={{ display: 'flex', justifyContent: "left", alignItems: 'center', gap: "7px" }}>
                <Button
                  variant="contained"
                  onClick={() => handleCart(selectedProductId)}
                  color="primary"
                  size="small"
                  style={{
                    color: '#000000',
                    background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                    borderRadius: '20px',
                    boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                    transition: 'background-color 0.3s ease',
                    width: '200px'
                  }}
                >
                  <span style={{ padding: "5px" }}>+</span> Add To Cart
                </Button>

                <Button
                  variant="contained"
                  onClick={() => handleBuyNow(selectedProductId)}
                  color="primary"
                  size="small"
                  style={{
                    color: '#000000',
                    background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                    borderRadius: '20px',
                    boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                    transition: 'background-color 0.3s ease',
                    width: '200px'
                  }}
                >
                  <span style={{ padding: "5px" }}>+</span> Buy Item
                </Button>
                <div style={{ position: "absolute", top: "50px", left: "150px" }}>

                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    style={{
                      color: '#000000',
                      background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                      borderRadius: '20px',
                      boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                      transition: 'background-color 0.3s ease',
                      width: '100px',
                      padding: "10px"
                    }}
                    onClick={handleReviewsButtonClick}
                  >
                    Reviews
                  </Button>
                  <Reviews open={reviewModalOpen} onClose={handleClosereviewModal} prodId={products.productId} />
                </div>
              </div>
            </div>
          </div>
          <TextField
            label="Customization"
            value={inputValue}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
            variant="outlined"
            style={{ width: "200px", position: "absolute", left: "620px" }}
          />

        </Paper>
      </Container>
      {/* <Modal
  show={showModal}
  onHide={handleCloseModal}
  style={{ zIndex: 9999 }}
  dialogClassName="custom-modal"
>
  <Modal.Header closeButton>
    <Modal.Title>Reviews</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    sdfgjkjhfdgjkl;kjhgfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
  </Modal.Body>
  <Modal.Footer>
  </Modal.Footer>
</Modal> */}


    </>
  );
};

export default DisplayOnClick;
