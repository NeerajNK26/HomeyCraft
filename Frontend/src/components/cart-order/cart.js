import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Checkout from './checkout'; // Import the Checkout component
import { useNavigate } from 'react-router-dom';
import { Button, Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import Navbar from './Navbar';
import cartEmptyImage from './cartempty.png';
import Footer from '../auth-profile/footer';
import GotoProfile from '../auth-profile/gotoProfile';

// IMPORT PRODDETAINL FROM SHRAVAN

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();
  const userState = localStorage.getItem('userLogin');


  //   CONST [MYPROD, SETMYPROD] = USESTATE(NULL);
  //   FUNCTION HANDLE()
  // {
  //   SETMYPROD(PRODDETAINL);
  // }
  // CONST MYDET{
  //   CARTNAME:
  // }
  // Axios.POST(url,MYDATA)
  const prodId = localStorage.getItem('cartProductId')
  const userId = localStorage.getItem('userEmail')
  const token = localStorage.getItem('userLogin')
  //console.log(prodId);

  const fetchCartItems = () => {
    // Fetch cart items
    axios.get(`http://localhost:10000/cart/user/${userId}`, {headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        setCartItems(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the cart items!", error);
      });

    // Fetch total price
    axios.get(`http://localhost:10000/cart/user/total/${userId}`,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        setTotalPrice(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the total price!", error);
      });
  };

  useEffect(() => {
    fetchCartItems();
  },[userId]);

  const updateCartQuantity = (cartId, newQuantity) => {
    if (newQuantity < 1) {
      newQuantity = 1;  
    }
    console.log(cartId)
    console.log(newQuantity)
    console.log(token)
    axios.put(`http://localhost:10000/cart/update/${cartId}?quantity=${newQuantity}`,null, {headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        setCartItems(prevItems =>
          prevItems.map(item =>
            item.cartId === cartId ? { ...item, quantity: newQuantity } : item
          )
        );

        // Update total price
        fetchCartItems();
      })
      .catch(error => {
        console.error("There was an error updating the cart item!", error);
      });
  };

  const deleteCartItem = (cartId) => {
    axios.delete(`http://localhost:10000/cart/remove/${cartId}`,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        setCartItems(prevItems => prevItems.filter(item => item.cartId !== cartId));

        // Update total price
        fetchCartItems();
      })
      .catch(error => {
        console.error("There was an error deleting the cart item!", error);
      });



  };
  const handleCheckoutClick = () => {
    navigate('/checkout', { state: { userId, totalPrice } });
  };
  const handleContinueShopping = () => {
    navigate('/');
  }

  return (
    <>
      {userState ? (
        <div>
          <Navbar />
          <section style={{ backgroundColor: "#eee", minHeight: "80vh", padding: "20px" }}>
            <div className="cart-container">
              <Typography
                variant="h3"
                sx={{
                  textAlign: 'center',
                  textDecoration: 'underline',
                  marginBottom: '10px',  // Reduced space below "Your Cart"
                  marginTop: '20px'  // Reduced space above "Your Cart"
                }}
              >
                Your Cart
              </Typography>
              {cartItems.length === 0 ? (
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '80vh',  // Ensure content takes up at least 80% of the viewport height
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'row',  // Arrange children in a row
                      alignItems: 'center',  // Vertically center the children
                      marginBottom: '20px',  // Add space below this box
                    }}
                  >
                    <Box>
                      <Typography
                        variant="h2"
                        sx={{
                          textAlign: 'right',  // Align text to the right
                          color: "#FF5758",
                          marginBottom: '10px',  // Reduced space below "Your cart is empty!"
                        }}
                      >
                        Your cart is empty!
                      </Typography>

                      <Typography
                        variant="h3"
                        sx={{
                          textAlign: 'right',  // Align text to the right
                          color: "#FF5758",
                          marginBottom: '150px',  // Reduced space below "Continue Shopping"
                        }}
                      >
                        Continue Shopping
                      </Typography>
                    </Box>
                    <Avatar
                      src={cartEmptyImage}
                      sx={{
                        width: 200,  // Increased width of the avatar
                        height: 200,  // Increased height of the avatar
                        marginLeft: '30px',  // Increased space to the left of the avatar
                        marginBottom: '150px'
                      }}
                    />
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleContinueShopping}
                      sx={{

                        color: '#fff',
                        background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                        borderRadius: '20px',
                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                        padding: '10px 20px',
                        marginBottom: '30px'
                      }}
                    >
                      HOME
                    </Button>
                  </Box>


                </Box>
              ) : (
                <div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: "center" }}>
                    {cartItems.map(item => (
                      <Card key={item.cartId} style={{ display: 'flex', flexDirection: 'row', width: '80%', margin: '0 auto', borderRadius: "15px" }}>
                        <div style={{ width: '200px', height: '200px' }}>
                          {item.imageData && (
                            <img
                              src={`data:${item.contentType};base64,${item.imageData}`}
                              alt={item.productName}
                              style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                          )}
                        </div>
                        <CardContent style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: "16px" }}>
                          <div>
                            <Typography variant="h6">
                              {item.productName}

                            </Typography>
                            <Typography color="textSecondary" variant="body2">
                              Price: ₹ {item.price}
                            </Typography>
                            <Typography color="textSecondary" variant="body2">
                              Customization: {item.customization}
                            </Typography>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <Button
                                onClick={ ()=> updateCartQuantity(item.cartId, item.quantity + 1)}
                                variant="contained"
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
                                +
                              </Button>
                              <Typography>{item.quantity}</Typography>
                              <Button
                                onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)}
                                variant="contained"
                                size="small"
                                disabled={item.quantity === 1}
                                style={{
                                  color: '#000000',
                                  background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                                  borderRadius: '20px',
                                  marginRight: '10px',
                                  boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                                  transition: 'background-color 0.3s ease'
                                }}
                              >
                                -
                              </Button>
                            </div>
                            <Button
                              onClick={() => deleteCartItem(item.cartId)}
                              variant="contained"
                              color="error"
                              size="small"
                              style={{
                                color: '#fff',
                                background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                borderRadius: '20px',
                                marginRight: '10px',
                                boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                              }}
                            >
                              Remove
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Typography variant="h5" style={{ marginTop: "20px", textAlign: 'center' }}>
                    Total Price: ₹ {totalPrice}
                  </Typography>
                  <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleCheckoutClick}
                      style={{
                        color: '#fff',
                        background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                        borderRadius: '20px',
                        marginRight: '10px',
                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                      }}
                    >
                      Checkout
                    </Button>
                    <br></br>
                    <br></br>
                    <br></br><br></br>

                  </div>
                </div>
              )}
            </div>
          </section>
          <Footer />
        </div>) : (
        <div>
          <GotoProfile/>
          
        </div>
      )}
    </>
  );
};

export default Cart;
