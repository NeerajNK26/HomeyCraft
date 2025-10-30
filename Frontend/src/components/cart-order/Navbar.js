import React, { useState } from 'react';
import { AppBar, Toolbar, Button, Modal } from '@mui/material';
//import { Link } from 'react-router-dom';
import logohomey from './imagelogo.png'
import { useNavigate, Link  } from 'react-router-dom';
const Navbar = () => {
    
    
      const navigate = useNavigate();
      const myOrders=()=>{
        navigate('/my-orders');
      }

    return (
      <AppBar position="static" style={{ backgroundColor: '#FFFFFF', width: '100%' }}>
            <Toolbar>
            <Link to="/">
            <img src={logohomey} alt="Homeycraft logo" style={{height:"80px", marginTop:"8px",width:"300px"}} />
            </Link>
                <div style={{ marginLeft: 'auto', marginTop:20}}>
                {/* <Button
            style={{
              color: '#fff',
              background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
              borderRadius: '20px',
              marginRight: '10px',
              boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
            }}
            onClick={myOrders} 
          >
            My Orders
          </Button> */}
                  
                </div>
            </Toolbar>
            {/* <Modal
                open={showForm}
                onClose={handleClose}
                aria-labelledby="add-product-form"
                aria-describedby="form-to-add-new-product"
            >
                <div>
                    <ProductForm />
                </div>
            </Modal> */}
        </AppBar>
    );
};
 
export default Navbar;