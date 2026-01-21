import { AppBar, Box, Button, Grid, List, ListItem, Typography } from "@mui/material";
import React from "react";
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import DensityMediumIcon from '@mui/icons-material/DensityMedium';
import { Link } from "react-router-dom";

function Navbar(){
    return(

        <>
        <AppBar sx={{width:"100%", height:"90px", backgroundColor:"white",position:"static"}}>
            <Box sx={{width:"84%", height:"100%",margin:"auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <Typography variant="h1" sx={{color:"#59AB6E",fontSize:"50px",fontWeight:"500"}}>Zay</Typography>
                <List  sx={{width:"600px",height:"100",display:{xl:"flex",lg:"flex",md:"flex",sm:"none",xs:"none"},justifyContent:"space-between",alignItems:"center"}}>
                    <Link to={"/"} className="link">
                    <ListItem className="li" sx={{color:"black",fontSize:"19px",fontWeight:"300"}}>Home</ListItem>
                    </Link>
                    <Link to={"/about"} className="link">
                    <ListItem className="li" sx={{color:"black",fontSize:"19px",fontWeight:"300"}}>About</ListItem>
                    </Link>
                    <Link className="link">
                    <ListItem className="li" sx={{color:"black",fontSize:"19px",fontWeight:"300"}}>Shop</ListItem>
                    </Link>
                    <Link className="link">
                    <ListItem className="li" sx={{color:"black",fontSize:"19px",fontWeight:"300"}}>Contact</ListItem>
                    </Link>
                </List>
                <Box sx={{width:"120px",height:"100%",display:{xl:"flex",lg:"flex",md:"flex",sm:"none",xs:"none"},justifyContent:"space-between",alignItems:"center",position:"relative"}}>
                    <SearchIcon sx={{color:"black",fontSize:"28px",fontWeight:"700"}}/>
                       <ShoppingCartIcon sx={{color:"black",fontSize:"28px",fontWeight:"700"}} />
   
                       <Box sx={{width:"25px",height:"20px",backgroundColor:"#E9EEF5",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",position:"absolute",left:"60px",top:"25px"}}>
                           <Typography sx={{color:"black",fontSize:"13px",fontWeight:"600"}}>7</Typography>
                       </Box>

                    <PersonIcon sx={{color:"black",fontSize:"28px",fontWeight:"700"}} />

                    <Box sx={{width:"35px",height:"23px",backgroundColor:"#E9EEF5",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",position:"absolute",left:"93px",top:"20px"}}>
                        <Typography sx={{color:"black",fontSize:"13px",fontWeight:"600"}}>+99</Typography>
                    </Box>
                </Box>

                <DensityMediumIcon sx={{color:"#C2BBC2",fontSize:"40px",display:{xl:"none",lg:"none",md:"none",sm:"flex",xs:"flex"}}}/>
            </Box>

        </AppBar>
        </>
    )
}

export default Navbar