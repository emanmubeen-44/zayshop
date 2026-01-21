import { Box, Grid, Typography } from "@mui/material";
import Carousel from 'react-bootstrap/Carousel';
import React from "react";

function AboutSec3(){

    return(
        <>
        <Grid sx={{width:"100%",height:"max-content",backgroundColor:"#E9EEF5",display:"flex",alignItems:"center",flexDirection:"column",paddingBottom:"60px"}}>
            <Typography variant="p" sx={{color:"black",width:"90%",textAlign:"center",fontSize:"50px",fontWeight:"300",marginTop:"50px"}}>Our Services</Typography>
            <Typography variant="p" sx={{color:"black",width:{xl:"44%",lg:"44%",md:"44%",sm:"90%",xs:"90%"},fontSize:"19px",fontWeight:"300",textAlign:"center",marginTop:"10px"}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod Lorem ipsum dolor sit amet.</Typography>

             <Carousel>
               <Carousel.Item>
                <Box sx={{width:{xl:"900px",lg:"950px",md:"950px",sm:"550px",xs:"90%"},display:"flex",justifyContent:"center",gap:"20px",mt:"20px",alignItems:"center",border:"1px solid red",height:"max-content",paddingBottom:"70px",margin:"auto"}}>
                        <img src="levis.png" alt="" className="images" width={"16%"} height={"20%"} />
                        <img src="addidas.png" alt="" className="images" width={"16%"} height={"20%"} />
                        <img src="nike.png" alt="" className="images" width={"16%"} height={"20%"} />
                        <img src="hm.png" alt="" className="images" width={"16%"} height={"20%"} />
                </Box>
               </Carousel.Item>
               
               {/* <Carousel.Item>
                <Box sx={{width:"1000px",height:"max-content",marginTop:"50px",paddingBottom:"70px",margin:"auto"}}>
                    <Box sx={{width:"80%",height:"80px",margin:"auto",display:"flex",justifyContent:"space-between",mt:"70px"}}>
                        <img src="levis.png" alt="" className="images" />
                        <img src="addidas.png" alt="" className="images" />
                        <img src="nike.png" alt="" className="images" />
                        <img src="hm.png" alt="" className="images" />
                    </Box>
                </Box>
               </Carousel.Item>
         
               <Carousel.Item>
                <Box sx={{width:"1000px",height:"max-content",marginTop:"50px",paddingBottom:"70px",margin:"auto"}}>
                    <Box sx={{width:"80%",height:"80px",margin:"auto",display:"flex",justifyContent:"space-between",mt:"70px"}}>
                        <img src="levis.png" alt="" className="images" />
                        <img src="addidas.png" alt="" className="images" />
                        <img src="nike.png" alt="" className="images" />
                        <img src="hm.png" alt="" className="images" />
                    </Box>
                </Box>
               </Carousel.Item> */}
         
            </Carousel>
        </Grid>
    </>
  )
}


export default AboutSec3