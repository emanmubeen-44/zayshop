import { Box, Grid, Typography } from "@mui/material";
import React from "react";

function AboutSec1(){
    return(
        <>
        <Grid sx={{width:"100%",height:"max-content",backgroundColor:"#59AB6E",paddingTop:{xl:"70px",lg:"70px",md:"50px",sm:"30px",xs:"0px"},paddingBottom:"70px"}}>
            <Box sx={{width: "80%",height:"max-content",margin:"auto",display:"flex",flexDirection:{xl:"row",lg:"row",md:"row",sm:"column",xs:"column"}}}>
                <Box sx={{width:{xl:"67%",lg:"67%",md:"67%",sm:"100%",xs:"100%"},height:"300px",marginTop:"120px"}}>
                    <Typography variant="p" sx={{color:"white",fontSize:"38px",fontWeight:"500"}}>About Us</Typography>
                    <Typography variant="p" sx={{color:"white",fontSize:"18.3px",display:"block",fontWeight:"300",marginTop:"10px"}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</Typography>
                </Box>
                <Box sx={{width:{xl:"33%",lg:"33%",md:"33%",sm:"100%",xs:"100%"}}}>
                  <img src="imgi_1_about-hero.svg" alt="" className='slider_img1' />
                </Box>
            </Box>
        </Grid>
        </>
    )
}
export default AboutSec1