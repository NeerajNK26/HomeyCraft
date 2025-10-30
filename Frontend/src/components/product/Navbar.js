import React, { useState } from 'react';
import { AppBar, Toolbar, Button, Modal } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import ProductForm from './Addproductform';
import logohomey from '../assets/logohomey3.png'
const Navbar = () => {
    const [showForm, setShowForm] = useState(false);

    const handleOpen = () => {
        setShowForm(true);
    };

    const handleClose = () => {
        setShowForm(false);
    };
    const navigate=useNavigate();
    function profilepage(){
        navigate("/gotoProfile")
    }

    return (
        <AppBar position="static" style={{ backgroundColor: '#FFFFFF', height: "90px" }}>
            <Toolbar>
            <Link to="/">
                <img src={logohomey} alt="Homeycraft logo" style={{ height: "80px", marginTop: "8px", width: "300px" }} />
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
                        onClick={handleOpen}
                    >
                        <span style={{ marginRight: '5px' }}>+</span> Add product
                    </Button>
                    <Button onClick={profilepage}
                        style={{
                            color: '#fff',
                            background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                            borderRadius: '20px',
                            marginRight: '10px',
                            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                        }}
                    >
                        My Profile
                    </Button>
                    
                </div>
            </Toolbar>
            <Modal
                open={showForm}
                onClose={handleClose}
                aria-labelledby="add-product-form"
                aria-describedby="form-to-add-new-product"
            >
                <div>
                    <ProductForm  handleClose={handleClose}/>
                </div>
            </Modal>
        </AppBar>
    );
};

export default Navbar;
