import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import PercentIcon from '@mui/icons-material/Percent';
import PersonIcon from '@mui/icons-material/Person';

function AboutSec2(){
    return(

        <>
          <Grid sx={{width:"100%",height:"max-content",display:"flex",alignItems:"center",flexDirection:"column",paddingBottom:"100px"}}>
            <Typography variant="p" sx={{color:"black",width:"90%",textAlign:"center",fontSize:"50px",fontWeight:"300",marginTop:"50px"}}>Our Services</Typography>
            <Typography variant="p" sx={{color:"black",width:{xl:"44%",lg:"44%",md:"44%",sm:"90%",xs:"90%"},fontSize:"19px",fontWeight:"300",textAlign:"center",marginTop:"10px"}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod Lorem ipsum dolor sit amet.</Typography>
            <Box sx={{width:{xl:"1200px",lg:"1100px",md:"800px",sm:"80%",xs:"80%"},height:"max-content",marginTop:"50px",display:"flex",justifyContent:"space-between",flexWrap:"wrap"}}>

              <Box className="box_" sx={{width:{xl:"23%",lg:"23%",md:"47%",sm:"47%",xs:"100%"},height:"100%",paddingBottom:"25px",paddingTop:"25px"
              ,boxShadow:"0px 2px 10px 5px rgba(0, 0, 0, 0.07)",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",marginTop:{xl:"0",lg:"0",md:"0",sm:"50px",xs:"0"}}}>
                <LocalShippingIcon className="icon_" sx={{color:"#69BB7E",fontSize:"95px"}} />
                <Typography className="text_" variant="p" sx={{color:"black",fontSize:"20px",fontWeight:"500"}}>Delivery Services</Typography>
              </Box>

              <Box className="box_" sx={{width:{xl:"23%",lg:"23%",md:"47%",sm:"47%",xs:"100%"},height:"100%",paddingBottom:"25px",paddingTop:"25px",boxShadow:"0px 2px 10px 5px rgba(0, 0, 0, 0.07)",
              display:"flex",alignItems:"center",flexDirection:"column",justifyContent:"center",marginTop:{xl:"0",lg:"0",md:"0",sm:"50px",xs:"50px"}}}>
                <CurrencyExchangeIcon className="icon_" sx={{color:"#69BB7E",fontSize:"60px"}}/>
                <Typography className="text_" variant="p" sx={{color:"black",fontSize:"20px",fontWeight:"500",mt:"30px"}}>Shipping & Return</Typography>
              </Box>

              <Box className="box_" sx={{width:{xl:"23%",lg:"23%",md:"47%",sm:"47%",xs:"100%"},height:"100%",paddingBottom:"30px",paddingTop:"30px",boxShadow:"0px 2px 10px 5px rgba(0, 0, 0, 0.07)",
              display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",marginTop:{xl:"0",lg:"0",md:"50px",sm:"50px",xs:"50px"}}}>
                <PercentIcon className="icon_" sx={{color:"#69BB7E",fontSize:"60px"}}/>
                <Typography className="text_" variant="p" sx={{color:"black",fontSize:"20px",fontWeight:"500",mt:"20px"}}>Promotion</Typography>
              </Box>

              <Box className="box_" sx={{width:{xl:"23%",lg:"23%",md:"47%",sm:"47%",xs:"100%"},height:"100%",paddingBottom:"30px",paddingTop:"30px",boxShadow:"0px 2px 10px 5px rgba(0, 0, 0, 0.07)"
              ,display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",marginTop:{xl:"0",lg:"0",md:"50px",sm:"50px",xs:"50px"}}}>
                <PersonIcon className="icon_" sx={{color:"#69BB7E",fontSize:"80px"}}/>
                <Typography className="text_" variant="p" sx={{color:"black",fontSize:"20px",fontWeight:"500"}}>24 Hours Service</Typography>
              </Box>
            </Box>
          </Grid>
        
        </>
    )
}

export default AboutSec2