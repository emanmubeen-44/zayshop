import { Box, Grid, Typography, Button } from "@mui/material";
import React from "react";

function ZaySection2(){
    return(

        <>
        <Grid sx={{width:"100%",backgroundColor:"white",display:"flex",alignItems:"center",flexDirection:"column",paddingBottom:"100px"}}>
            <Typography variant="p" sx={{color:"black",width:"90%",textAlign:"center",fontSize:"50px",fontWeight:"300",marginTop:"50px"}}>Categories of The Month</Typography>
            <Typography variant="p" sx={{color:"black",width:{xl:"45%",lg:"45%",md:"45%",sm:"90%",xs:"90%"},fontSize:"19px",fontWeight:"300",textAlign:"center",marginTop:"10px"}}>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</Typography>
            <Box sx={{width:{xl:"1200px",lg:"1200px",md:"800px",sm:"500px",xs:"80%"},marginTop:"80px",display:"flex",justifyContent:"space-between",flexWrap:"wrap"}}>

                <Box sx={{width:{xl:"30%",lg:"30%",md:"30%",sm:"100%"},display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"space-between"}}>
                    <Box sx={{width:"100%",borderRadius:"50%",border:"1px solid rgba(128, 128, 128, 0.271)"}}>
                        <img src="./watch.jpg" alt="" className="img1" />
                    </Box>
                    <Typography variant="p" sx={{fontSize:"20px",fontWeight:"500",marginTop:"15px"}}>Watches</Typography>
                    <Button variant="text" sx={{width:"100px",height:"40px",backgroundColor:"#59AB6E",color:"white",fontSize:"15px",fontWeight:"300",marginTop:"15px"}}>Go Shop</Button>
                </Box>

                <Box sx={{width:{xl:"30%",lg:"30%",md:"30%",sm:"100%"},height:"100%",marginTop:{xl:"0",lg:"0",md:"0",sm:"100px",xs:"100px"},display:"flex",flexDirection:"column",alignItems:"center",justifyContent:'space-between'}}>
                    <Box sx={{width:"100%",borderRadius:"50%",border:"1px solid rgba(128, 128, 128, 0.271)"}}>
                        <img src="./shoe.jpg" alt="" className="img1" />
                    </Box>
                    <Typography variant="p" sx={{fontSize:"20px",fontWeight:"500",marginTop:"15px"}}>Shoes</Typography>
                    <Button variant="text" sx={{width:"100px",height:"40px",backgroundColor:"#59AB6E",color:"white",fontSize:"15px",fontWeight:"300",marginTop:"15px"}}>Go Shop</Button>
                </Box>

                <Box sx={{width:{xl:"30%",lg:"30%",md:"30%",sm:"100%"},marginTop:{xl:"0",lg:"0",md:"0",sm:"100px",xs:"100px"},height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"space-between"}}>
                    <Box sx={{width:"100%",border:"1px solid rgba(128, 128, 128, 0.271)",borderRadius:"50%"}}>
                        <img src="./glasses.jpg" alt="" className="img1" />
                    </Box>
                    <Typography variant="p" sx={{fontSize:"20px",fontWeight:"500",marginTop:"15px"}}>Accessories</Typography>
                    <Button variant="text" sx={{width:"100px",height:"40px",backgroundColor:"#59AB6E",color:"white",fontSize:"15px",fontWeight:"300",marginTop:"15px"}}>Go Shop</Button>
                </Box>
            </Box>


        </Grid>

        
        </>
    )
}

export default ZaySection2