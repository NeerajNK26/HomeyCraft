import React from 'react';
import { useState,useEffect } from 'react';
import { Container, Paper, Typography } from '@mui/material';
import axios from 'axios';
 
const SellerDisplayOnClick = ({ selectedProductId }) => {
    console.log(selectedProductId);
    const [products, setProducts] = useState([]);
   
    useEffect(() => {
       
          axios.get(`http://localhost:10000/api/product/${selectedProductId}`)
            .then(response => {
              setProducts(response.data);
              console.log(products)
            })
            .catch(error => {
              console.error('Error fetching products:', error);
            });
      }, []);
     
 
 
    return (
         <>
        <Container maxWidth="md" style={{ marginTop: '20px', position: "absolute", top: "35px", left: "220px", maxHeight: 'calc(100vh - 100px)', overflowY: 'auto' }}>
        <Paper elevation={10} style={{ padding: '20px', borderRadius: "20px", height: "470px", padding: "5px" }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src={`data:image/jpeg;base64,${products.image}`} alt="Product Image" style={{ width: "500px", height: "400px", borderRadius: "20px", marginTop:"30px"}} />
            <div style={{ marginLeft: "20px", flex: 1 }}>
              <div style={{ textAlign:"justify" }}>
                <Typography variant="h6" style={{ fontWeight: "bold" ,padding:"10px"}}>
                  {products.productName}
                </Typography>
                <Typography variant="h8" style={{padding:"10px"}}>
                  {products.brandName}
                </Typography>
              </div>
              <div style={{  textAlign:"justify" , padding:"10px"}}>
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
 
                <Typography variant="body2" style={{ textAlign:"justify"}}>
                  {products.description}
                </Typography>
                <br/>
 
                      <div style={{ display: 'flex', justifyContent: "left", alignItems: 'center', gap: "7px" }}>
                      <Typography color="textPrimary" variant="body1" style={{fontWeight:"bold"}}>
                      Avaialable colors:
                      </Typography>
                      <Typography color="textPrimary" variant="body1">
                      {products.colors}
                      </Typography>
                      </div>
                      <div style={{ display: 'flex', justifyContent: "left", alignItems: 'center', gap: "7px" }}>
                      <Typography color="textPrimary" variant="body1" style={{fontWeight:"bold"}}>
                    Quantity available:
                      </Typography>
                      <Typography color="textPrimary" variant="body1">
                {products.quantity}
                      </Typography>
                      </div>
              </div>
            </div>
 
           
          </div>
        </Paper>
      </Container>
     
   </>
 
    );
};
 
export default SellerDisplayOnClick;
 
