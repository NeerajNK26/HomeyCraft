import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, List, ListItem, ListItemText, Button, Box, Paper } from '@mui/material';
import Navbar from './Navbar';
import Footer from '../auth-profile/footer';
const Seller = () => {
  const sellerId = parseInt(localStorage.getItem('sellerId'))
  const [productList, setProductList] = useState([]);
  
  console.log(sellerId);
  const token= localStorage.getItem('userLogin')



  const sellerOrders = () => {
    axios.get(`http://localhost:10000/orders/get/seller/${sellerId}`,{headers: { Authorization: `Bearer ${token}` }})
      .then(res => {
        setProductList(res.data);
      }).catch(error => {
        console.error("Error fetching the sellerOrders:", error);
      });
  };

  useEffect(() => {
    sellerOrders();
  }, [sellerId]);

  const productStatus = (orderId, productId) => {
    axios.get(`http://localhost:10000/orders/update/product-status/${orderId}/${productId}`,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        console.log("Updated status:", response.data);
        const updatedProductStatus = response.data;
        setProductList(prevProductList => {
          return prevProductList.map(item => {
            if (item.orderId === orderId && item.productId === productId) {
              return { ...item, productstatus: updatedProductStatus };
            }
            return item;
          });
        });
      })
      .catch(error => {
        console.error("Couldn't update status:", error);
      });
  };

  return (
    <>
    <Navbar/>
    <section style={{ backgroundColor: "#eee", minHeight: "80vh", padding: "20px" }}>
    <Container>
      <Typography variant="h4" align="center" gutterBottom>
        Seller Orders
      </Typography>
      {productList.length === 0 ? (
        <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="60vh"
        flexDirection="column"
      >
        <Typography variant="h2" align="center" gutterBottom>
          You have no orders yet.
        </Typography></Box>
      ) : (
        <List>
          {productList.map(item => (
            <ListItem key={item.orderId} component={Paper} sx={{ mb: 2, p: 2 }}>
              <ListItemText
                primary={`Order ID: ${item.orderId}`}
                secondary={
                  <>
                    <Typography component="span" variant="body2" color="textPrimary">
                      Product ID: {item.productId}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="textPrimary">
                      Name: {item.productName}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="textPrimary">
                      Price: ₹ {item.price}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="textPrimary">
                      Quantity: {item.quantity}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="textPrimary">
                      Customization: {item.customization}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="textPrimary">
                      Status: {item.status}
                    </Typography>
                    <br />
                    <Typography component="span" variant="body2" color="textPrimary">
                      Product Status: {item.productstatus}
                    </Typography>
                  </>
                }
              />
              <Box>
                <Button  variant="contained"
                        color="error"
                        size="small"
                        style={{
                          color: '#fff',
                          background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                          borderRadius: '20px',
                          marginRight: '10px',
                          boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                        }}
                         onClick={() => productStatus(item.orderId, item.productId)}>
                  Process Order
                </Button>
              </Box>
            </ListItem>
          ))}
        </List>
      )}
    </Container>
    <div>
      <br/>
      <br/>
    </div>
    </section>
    <Footer/>
    </>
  );
};

export default Seller;
