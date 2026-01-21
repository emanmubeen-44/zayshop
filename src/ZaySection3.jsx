import { Box, Grid, Typography} from "@mui/material";
import React from "react";
import Rating from "./Ratting";


function ZaySection3(){

    return(

        <>
        <Grid sx={{width:"100%",height:"max-content",pb:"50px",backgroundColor:"#E9EEF5",display:"flex",alignItems:"center",flexDirection:"column"}}>
            <Typography variant="p" sx={{color:"black",fontSize:"50px",width:"90%",textAlign:"center",fontWeight:"300",marginTop:"50px"}}>Featured Product</Typography>
            <Typography variant="p" sx={{color:"black",fontSize:"19px",width:{xl:"43%",lg:"43%",md:"43%",sm:"90%",xs:"90%"},fontWeight:"300",textAlign:"center",marginTop:"10px"}}>Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</Typography>
            <Box sx={{width:{xl:"1200px",lg:"1150px",md:"900px",sm:"500px",xs:"80%"},flexWrap:"wrap",height:"max-content"
            ,marginTop:"40px",display:"flex",justifyContent:"space-between"}}>
                <Box sx={{width:{xl:"32%",lg:"32%",md:"32%",sm:"100%"},height:"max-content",border:"1px solid rgba(128, 128, 128, 0.271)"}}>
                    <Box sx={{width:"100%",height:"55%"}}>
                        <img src="./gymWeight.jpg" alt="" className="img2" />
                    </Box>
                        <Box sx={{width:"100%",backgroundColor:"white",marginTop:"-9px",paddingBottom:{xl:"30px",lg:"30px",md:"58px"}}}>
                            <Box sx={{width:"95%",height:"80%",margin:"auto",marginTop:"10px"}}>
                                <Box sx={{width:"100%",height:"35px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                                    <Box sx={{width:"150px",height:"100%"}}>
                                        <Rating />
                                    </Box>
                                    <Typography variant="p" sx={{color:"#BCBCCB",fontSize:"20px",fontWeight:"350"}}>$240.00</Typography>
                                </Box>
                                
                            <Typography variant="p" sx={{color:"black",fontSize:"28px",fontWeight:"350",marginTop:"10px",display:"block"}}>Gym Weight</Typography>
                            <Typography variant="p" sx={{color:"black",fontSize:'19.2px',fontWeight:"325",display:"block"}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt in culpa qui officia deserunt.</Typography>
                            <Typography variant="p" sx={{color:"#BCBCCB",fontSize:"20px",fontWeight:"350",marginTop:"10px",display:"block"}}>Reviews (24)</Typography>
                            </Box>
                        </Box>
                </Box>

                <Box sx={{width:{xl:"32%",lg:"32%",md:"32%",sm:"100%"},height:"max-content",border:"1px solid rgba(128, 128, 128, 0.271)",marginTop:{xl:"0",lg:"0",md:"0",sm:"100px",xs:"100px"}}}>
                    <Box sx={{width:"100%",height:"55%"}}>
                        <img src="./watchh.jpg" alt="" className="img2" />
                    </Box>
                     <Box sx={{width:"100%",backgroundColor:"white",marginTop:"-9px",paddingBottom:"30px"}}>
                            <Box sx={{width:"95%",height:"80%",margin:"auto",marginTop:"10px"}}>
                                <Box sx={{width:"100%",height:"35px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                                    <Box sx={{width:"150px",height:"100%"}}>
                                        <Rating />
                                    </Box>
                                    <Typography variant="p" sx={{color:"#BCBCCB",fontSize:"20px",fontWeight:"350"}}>$480.00</Typography>
                                </Box>
                                
                            <Typography variant="p" sx={{color:"black",fontSize:"28px",fontWeight:"350",marginTop:"10px",display:"block"}}>Cloud Nike Shoes</Typography>
                            <Typography variant="p" sx={{color:"black",fontSize:'19.2px',fontWeight:"325",display:"block"}}>Aenean gravida dignissim finibus. Nullam ipsum diam, posuere vitae pharetra sed, commodo ullamcorper.</Typography>
                            <Typography variant="p" sx={{color:"#BCBCCB",fontSize:"20px",fontWeight:"350",marginTop:"10px",display:"block"}}>Reviews (48)</Typography>
                            </Box>
                        </Box>
                </Box>

                <Box sx={{width:{xl:"32%",lg:"32%",md:"32%",sm:"100%"},height:"max-content",border:"1px solid rgba(128, 128, 128, 0.271)",marginTop:{xl:"0",lg:"0",md:"0",sm:"100px",xs:"100px"}}}>
                    <Box sx={{width:"100%",height:"55%"}}>
                        <img src="./imgi_9_feature_prod_03.jpg" alt="" className="img2" />
                    </Box>
                     <Box sx={{width:"100%",backgroundColor:"white",marginTop:"-9px",paddingBottom:"30px"}}>
                            <Box sx={{width:"95%",margin:"auto",marginTop:"10px"}}>
                                <Box sx={{width:"100%",height:"35px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                                    <Box sx={{width:"150px",height:"100%"}}>
                                        <Rating />
                                    </Box>
                                    <Typography variant="p" sx={{color:"#BCBCCB",fontSize:"20px",fontWeight:"350"}}>$360.00</Typography>
                                </Box>
                                
                            <Typography variant="p" sx={{color:"black",fontSize:"28px",fontWeight:"350",marginTop:"10px",display:"block"}}>Summer Addides Shoes</Typography>
                            <Typography variant="p" sx={{color:"black",fontSize:'19.2px',fontWeight:"325",display:"block"}}>Curabitur ac mi sit amet diam luctus porta. Phasellus pulvinar sagittis diam, et scelerisque ipsum lobortis nec.</Typography>
                            <Typography variant="p" sx={{color:"#BCBCCB",fontSize:"20px",fontWeight:"350",marginTop:"10px",display:"block"}}>Reviews (74)</Typography>
                            </Box>
                        </Box>
                </Box>
            </Box>

            
        </Grid>
        
        
        </>
    )
}

export default ZaySection3