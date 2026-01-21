import { Box, Grid, List, ListItem, Input, Typography, Button } from "@mui/material";
import React from "react";
import PlaceIcon from '@mui/icons-material/Place';
import PhoneEnabledIcon from '@mui/icons-material/PhoneEnabled';
import EmailIcon from '@mui/icons-material/Email';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FormControl, { useFormControl } from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormHelperText from '@mui/material/FormHelperText';

function ZayFooter() {


    function MyFormHelperText() {
        const { focused } = useFormControl() || {};

        const helperText = React.useMemo(() => {
            if (focused) {
                return 'This field is being focused';
            }

            return 'Helper text';
        }, [focused]);

        return <FormHelperText>{helperText}</FormHelperText>;
    }


    return (

        <>
            <Grid sx={{ width: "100%", backgroundColor: "#212934", padding: "1px",paddingBottom:"50px" }}>
                <Box sx={{
                    width: { xl: "1250px", lg: "1200px", md: "850px", sm: "550px", xs: "90%" },
                    height: "max-content", margin: "auto", marginTop: "20px", display: "flex", justifyContent: "space-between", flexWrap: "wrap"
                }}>
                    <Box sx={{ width: { xl: "27%", lg: "27%", md: "27%", sm: "100%", xs: "100%" }, height: "max-content",marginTop:{ xl: "0", lg: "0", md: "0", sm: "20px", xs: "20px" }}}>
                        <Typography variant="p" sx={{ color: "#50AB6E", fontSize: "33px", fontWeight: "500" }}>Zay Shop</Typography>

                        <Box sx={{ width: "100%", height: "45px", display: "flex", alignItems: "center" }}>
                            <PlaceIcon sx={{ color: "#CFD6E1", fontSize: "30px",mt:"20px" }} />
                            <Typography variant="p" sx={{ color: "#CFD6E1", fontSize: "19px", fontWeight: "300", marginLeft: "3px",mt:"20px" }}>123 Consectetur at ligula 10660</Typography>
                        </Box>

                        <Box sx={{ width: "100%", height: "45px", display: "flex", alignItems: "center" }}>
                            <PhoneEnabledIcon sx={{ color: "#CFD6E1", fontSize: "30px",mt:"10px" }} />
                            <Typography variant="p" className="phone" sx={{ color: "#CFD6E1", fontSize: "19px", fontWeight: "300", marginLeft: "3px",mt:"10px" }}>010-020-0340</Typography>
                        </Box>

                        <Box sx={{ width: "100%", height: "45px", display: "flex", alignItems: "center" }}>
                            <EmailIcon sx={{ color: "#CFD6E1", fontSize: "30px" }} />
                            <Typography variant="p" className="phone" sx={{ color: "#CFD6E1", fontSize: "19px", fontWeight: "300", marginLeft: "3px" }}>info@company.com</Typography>
                        </Box>
                    </Box>
                    <List sx={{ width: { xl: "27%", lg: "27%", md: "27%", sm: "100%", xs: "100%" }, height: "max-content",marginTop:{ xl: "0", lg: "0", md: "0", sm: "20px", xs: "20px" }}}>
                        <Typography variant="p" sx={{ width: "27%", color: "#CFD6E1", fontSize: "33px", fontWeight: "300" }}>Products</Typography>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350" ,padding:"0",mt:"10px" }}>Luxury</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350" ,padding:"0",mt:"10px" }}>Sports Wear</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350" ,padding:"0",mt:"10px" }}>Men's Shoes</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350" ,padding:"0",mt:"10px" }}>Women's Shoes</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350" ,padding:"0",mt:"10px" }}>Popular Dress</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350" ,padding:"0",mt:"10px" }}>Popular Accessories</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350" ,padding:"0",mt:"10px" }}>Sports Shoes</ListItem>
                    </List>

                    <List sx={{ width: { xl: "27%", lg: "27%", md: "27%", sm: "100%", xs: "100%" },marginTop:{ xl: "0", lg: "0", md: "0", sm: "20px", xs: "20px" }, height: "max-content"}}>
                        <Typography variant="p" sx={{  color: "#CFD6E1", fontSize: "33px", fontWeight: "300" }}>Further Info</Typography>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350",mt:"10px" ,padding:"0" }}>Home</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350",mt:"10px" ,padding:"0" }}>About Us</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350",mt:"10px" ,padding:"0" }}>Shop Locations</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350",mt:"10px" ,padding:"0" }}>FAQs</ListItem>
                        <ListItem className="phone" sx={{ color: "#CFD6E1", fontSize: "20px", fontWeight: "350",mt:"10px" ,padding:"0" }}>Contact</ListItem>
                    </List>
                </Box>
                <Box sx={{ width:{ xl: "1250px", lg: "1200px", md: "850px", sm: "550px", xs: "90%" }, border: "1px solid #cfd6e10e", margin: "auto", marginTop: "10px", }}></Box>
                <Box sx={{ width:{ xl: "1250px", lg: "1200px", md: "850px", sm: "550px", xs: "90%" }, height: "max-content", margin: "auto", marginTop: "35px", display: "flex", justifyContent: "space-between",flexWrap:"wrap" }}>
                    <Box sx={{ width:{ xl: "21%", lg: "21%", md: "21%", sm: "40%", xs: "75%" }, height: "100%", display: "flex",justifyContent: "space-between" }}>
                        <Box sx={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid rgba(128, 128, 128, 0.271)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <FacebookOutlinedIcon sx={{ width: "65%", height: "65%", color: "#CFD6E1" }} />
                        </Box>
                        <Box sx={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid rgba(128, 128, 128, 0.271)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <InstagramIcon sx={{ width: "65%", height: "65%", color: "#CFD6E1" }} />
                        </Box>
                        <Box sx={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid rgba(128, 128, 128, 0.271)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <TwitterIcon sx={{ width: "65%", height: "65%", color: "#CFD6E1" }} />
                        </Box>
                        <Box sx={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid rgba(128, 128, 128, 0.271)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <LinkedInIcon sx={{ width: "65%", height: "65%", color: "#CFD6E1" }} />
                        </Box>
                    </Box>
                    <Box sx={{ width:{ xl: "21%", lg: "25%", md: "30%", sm: "100%", xs: "100%" }, height: "35px",marginTop:{ xl: "0", lg: "0", md: "0", sm: "20px", xs: "20px" }}}>
                        <FormControl sx={{ width: '19ch', height: "35px"}}>
                            <OutlinedInput sx={{ color: "white", height: "40px" }} placeholder="Email Address" />
                        </FormControl>
                        <Button variant="text" sx={{ width: "90px", height: "38px", backgroundColor: "#59AB6E", color: "white", fontSize: "14px", fontWeight: "200" }}>Subscribe</Button>
                    </Box>
                </Box>
            </Grid>

        </>
    )
}

export default ZayFooter