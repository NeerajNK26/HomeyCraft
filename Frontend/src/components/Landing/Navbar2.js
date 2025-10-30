import React, { useState } from 'react';
import { AppBar, Toolbar, Button, Modal } from '@mui/material';
import { Link } from 'react-router-dom';
import logohomey from '../assets/logohomey3.png'
import { useNavigate } from 'react-router-dom';

const Navbar2= () => {
    const navigate = useNavigate();
    const gotoprofile =() =>{
        
        navigate('/gotoProfile')
    } 
    const seeMyCart = ()=> {
        navigate('/cart')
    }

    return (
        <AppBar position="static" style={{ backgroundColor: '#FFFFFF', height: "90px" }}>
            <Toolbar>
            <Link to="/">
                <img src={logohomey} alt="Homeycraft logo" style={{ height: "80px", marginTop: "8px", width: "300px"}} />
                </Link>
                <div style={{ marginLeft: 'auto', marginTop: 20 }}>
                    <Button
                        style={{
                            color: '#fff',
                            background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                            borderRadius: '20px',
                            marginRight: '10px',
                            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                        }}
                        onClick={gotoprofile}
                    >
                       Profile
                    </Button>
                    <Button
                        onClick={seeMyCart}
                        style={{
                            color: '#fff',
                            background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                            borderRadius: '20px',
                            marginRight: '10px',
                            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                        }}
                    >
                        My cart
                    </Button>
                    {/* <Button
                        style={{
                            color: '#fff',
                            background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                            borderRadius: '20px',
                            marginRight: '10px',
                            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                        }}
                    >
                        Contact Us
                    </Button> */}
                </div>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar2;
