import React, { useState, useEffect } from 'react';
import { Button, Card, CardContent, Typography, Modal,Grid,IconButton} from '@mui/material';
import axios from 'axios';
import Navbar2 from './Navbar2';
import { catid } from './LandingPage';
import DisplayOnClick from './DisplayOnClick';
import Footer from '../auth-profile/footer';
import { useNavigate } from 'react-router-dom';
import { Sort } from '@mui/icons-material';
const DisplayByCat = () => {

  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(false);
  const [sortedByOffer, setSortedByOffer] = useState(false);
  const [sortedByPrice, setSortedByPrice] = useState(false);
  const handleOpen = (productId) => {
    setShowForm(true);
    setSelectedProductId(productId)
  };
  console.log(catid)
  const handleClose = () => {
    setShowForm(false);
  };
  const cat = { catid }
  console.log(cat);
  const token = localStorage.getItem('userLogin')
  const sortProductsByOfferPrice = () => {
    const sortedProducts = [...products];
    sortedProducts.sort((a, b) => {

        const effectivePriceA = a.offerPrice || a.price;
        const effectivePriceB = b.offerPrice || b.price;


        return effectivePriceA - effectivePriceB;
    });


    setSortedByPrice(!sortedByPrice);

    if (sortedByPrice) {
        sortedProducts.reverse();
    }

    setProducts(sortedProducts);
};
  useEffect(() => {
    const storedCatId = localStorage.getItem('catid');
    if (storedCatId) {
      axios.get(`http://localhost:10000/api/product/getp/${storedCatId}`,{headers: { Authorization: `Bearer ${token}` }})
        .then(response => {
          setProducts(response.data);
          console.log(1)
        })
        .catch(error => {
          console.error('Error fetching products:', error);
        });
    }
  }, []);

  

  const [cartProduct, setCartProduct] = useState([]);
  const navigate = useNavigate();
  const userState = localStorage.getItem('userLogin');
  const handleCart =(productId)=>{
    if(userState){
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
        userId:localStorage.getItem('userEmail'),
        sellerId: cartProduct.sellerId,
        imageData:cartProduct.image,
        customization: "No customization specified",
        productstatus:"processing"
      }
      console.log(addCartProduct)
    if(addCartProduct.productName != null && addCartProduct.productId !=null){
    axios.post('http://localhost:10000/cart/add',addCartProduct,{headers: { Authorization: `Bearer ${token}` }}).then((response)=>{
      alert("Item Added to cart")
      navigate('/cart')
    }).catch(error => {
      console.error('Error fetching products:', error);
    });  
  } 
}else{
  navigate('/userLogin')
  } 
  }

  const handleBuyNow =(productid)=>{
    if(userState){
    localStorage.setItem('productId',productid)
    navigate('/BuyNow');
    }else{
      navigate('/userLogin')
      }
  }

  return (
    <section style={{ backgroundColor: "#eee", minHeight: "100vh" }}>
      <Navbar2 />
      <br />
     
      <div style={{ display: 'flex', justifyContent: "left", alignItems: 'center', gap: "7px" }}>
                <Typography variant="h4" style={{ textAlign: 'left', marginLeft: '65px', marginTop: '50px' }}>
                    Items in this category
                </Typography>
                <div style={{ marginLeft: '700px', marginTop: '30px' }}>
                    <IconButton onClick={sortProductsByOfferPrice}>
                        <Sort />
                    </IconButton>
                    <Typography variant="subtitle1">Sort by Price</Typography>
                </div>
            </div>
            <Grid container spacing={2} justifyContent="center" style={{ marginTop: '20px' }}>
                {products.map((product) => (
                    <Grid item key={product.productId}>
          <Card key={product.productId} style={{ width: '250px', height: "370px", boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)', borderRadius: '10px', overflow: 'hidden', margin: "20px" }} >
            <CardContent style={{ padding: 0 }}>
              <img src={`data:image/jpeg;base64,${product.image}`} alt="Product Image" style={{ width: "100%", height: "200px", objectFit: 'cover' ,cursor:"pointer"}} onClick={() => handleOpen(product.productId)} />
              <div style={{ padding: '8px' }}>
              <div align="center">
                <Typography variant="h7"style={{  fontWeight:"bold" ,textAlign: 'center', textTransform: 'camelcase'}}>
                  {product.productName}
                </Typography>
                </div>
                <div style={{ display: 'flex', justifyContent: "center", alignItems: 'center', marginBottom: '8px', gap: "7px" }}>
                  {product.offers && product.offerPrice ? (
                    <>

                      <Typography color="textPrimary" variant="body1" style={{ fontWeight: 'bold' }}>
                        Rs. {product.offerPrice}
                      </Typography>
                      <Typography color="textSecondary" variant="body2" style={{ textDecoration: 'line-through' }}>
                        Rs. {product.price}
                      </Typography>
                      <Typography color="textSecondary" variant="body2" style={{ color: "red" }} >
                        ({((product.price - product.offerPrice) / product.price * 100).toFixed(0)}%)
                      </Typography>
                    </>
                  ) : (
                    <Typography color="textPrimary" variant="body1" style={{ fontWeight: 'bold', textAlign: 'center' }}>
                      Rs {product.price}
                    </Typography>
                  )}
                </div>
                <div>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={()=>{handleCart(product.productId)}}
                    size="small"
                    style={{
                      color: '#000000',
                      background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                      borderRadius: '20px',
                      marginBottom: '10px',
                      boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                      transition: 'background-color 0.3s ease',
                      width: '100%'
                    }}
                  >
                    <span style={{ padding: "5px" }}>+</span> Add To Cart
                  </Button>

                  <Button
                    variant="contained"
                    onClick={()=>handleBuyNow(selectedProductId)}
                    color="primary"
                    size="small"
                    style={{
                      color: '#000000',
                      background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                      borderRadius: '20px',
                      boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                      transition: 'background-color 0.3s ease',
                      width: '100%'
                    }}
                  >
                    <span style={{ padding: "5px" }}>+</span> Buy Item
                  </Button>
                </div>


              </div>
            </CardContent>
          </Card>

          </Grid>
                ))}
                </Grid>
   
      <Modal
        open={showForm}
        onClose={handleClose}
        aria-labelledby="add-product-form"
        aria-describedby="form-to-add-new-product"
      >
        <div>
          <DisplayOnClick selectedProductId={selectedProductId} />
        </div>
      </Modal>
      <Footer />
    </section>
  );
};

export default DisplayByCat;