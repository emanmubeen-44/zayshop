import { Box, Link, Typography } from '@mui/material';
import Carousel from 'react-bootstrap/Carousel';

function Slider() {
  return (
    <Carousel>
        {/*  */}
      <Carousel.Item>
         <Box sx={{height:{xl:"100vh",lg:"100vh",md:"100vh",sm:"max-content",xs:"max-content"},paddingBottom:"50px",backgroundColor:"#EFEFEF",display:"flex",justifyContent:"center",alignItems:"center"}}>
        <Box sx={{width:"80%",display:"flex",justifyContent:"space-between",alignItems:"center", flexDirection:{xl:"row",lg:"row",md:"row",sm:"column-reverse",xs:"column-reverse"}}}>
            <Box sx={{width:{xl:"46%",lg:"46%",md:"46%",sm:"100%",xs:"100%"},height:"45%",display:"flex",flexDirection:"column"}}>
                <Typography variant='p' sx={{color:"#59AB6E",fontSize:"45px",fontWeight:"450"}}>Zay <Box component="span" sx={{fontWeight:"300"}}>eCommerce</Box></Typography>
                <Typography variant='p' sx={{color:"black",fontSize:"30px",fontWeight:"350"}}>Tiny and Perfect eCommerce Template</Typography>
                <Typography variant='p' sx={{color:"black",fontSize:"18px",fontWeight:"350",marginTop:"5px"}}>Zay Shop is an eCommerce CSS template with latest version of Bootstrap 5 (beta 1). This template is 100% free provided by <Link sx={{color:"#59AB6E"}}>TemplateMo</Link> website. Image credits go to <Link sx={{color:"#59AB6E"}}>Freepik Stories</Link>, <Link sx={{color:"#59AB6E"}}>Unsplash</Link> and <Link sx={{color:"#59AB6E"}}>Icons 8</Link>.</Typography>
            </Box>
            <Box sx={{width:{xl:"50%",lg:"50%",md:"50%",sm:"100%",xs:"100%"},height:"100%"}}>
                <img src="sliderShoe.jpg" alt="" className='slider_img1' />
            </Box>
        </Box>
         </Box>
      </Carousel.Item>
      
      <Carousel.Item>
        <Box sx={{height:{xl:"100vh",lg:"100vh",md:"100vh",sm:"max-content",xs:"max-content"},paddingBottom:"50px",backgroundColor:"#EFEFEF",display:"flex",justifyContent:"center",alignItems:"center"}}>
        <Box sx={{width:"80%",height:"85%",display:"flex",justifyContent:"space-between",alignItems:"center",flexDirection:{xl:"row",lg:"row",md:"row",sm:"column-reverse",xs:"column-reverse"}}}>
            <Box sx={{width:{xl:"46%",lg:"46%",md:"46%",sm:"100%",xs:"100%"},height:"45%",display:"flex",flexDirection:"column"}}>
                <Typography variant='p' sx={{color:"black",fontSize:"45px",fontWeight:"450"}}>Proident occaecat</Typography>
                <Typography variant='p' sx={{color:"black",fontSize:"30px",fontWeight:"350"}}>Aliquip ex ea commodo consequat</Typography>
                <Typography variant='p' sx={{color:"black",fontSize:"18px",fontWeight:"350",marginTop:"5px"}}>You are permitted to use this Zay CSS template for your commercial websites. You are <Box component={"span"} sx={{fontWeight:"400"}}>not permitted</Box> to re-distribute the template ZIP file in any kind of template collection websites.</Typography>
            </Box>
            <Box sx={{width:{xl:"50%",lg:"50%",md:"50%",sm:"100%",xs:"100%"},height:"100%"}}>
                <img src="imgi_2_banner_img_02.jpg" alt="" className='slider_img1' />
            </Box>
        </Box>
        </Box>
      </Carousel.Item>

      <Carousel.Item>
        <Box sx={{height:{xl:"100vh",lg:"100vh",md:"100vh",sm:"max-content",xs:"max-content"},paddingBottom:"50px",backgroundColor:"#EFEFEF",display:"flex",justifyContent:"center",alignItems:"center"}}>
        <Box sx={{width:"80%",height:"85%",display:"flex",justifyContent:"space-between",alignItems:"center",flexDirection:{xl:"row",lg:"row",md:"row",sm:"column-reverse",xs:"column-reverse"}}}>
            <Box sx={{width:{xl:"46%",lg:"46%",md:"46%",sm:"100%",xs:"100%"},height:"45%",display:"flex",flexDirection:"column"}}>
                <Typography variant='p' sx={{color:"black",fontSize:"45px",fontWeight:"450"}}>Repr in voluptate</Typography>
                <Typography variant='p' sx={{color:"black",fontSize:"30px",fontWeight:"350"}}>Ullamco laboris nisi ut</Typography>
                <Typography variant='p' sx={{color:"black",fontSize:"18px",fontWeight:"350",marginTop:"5px"}}>We bring you 100% free CSS templates for your websites. If you wish to support TemplateMo, please make a small contribution via PayPal or tell your friends about our website. Thank you.</Typography>
            </Box>

            <Box sx={{width:{xl:"50%",lg:"50%",md:"50%",sm:"100%",xs:"100%"},height:"100%"}}>
                <img src="imgi_3_banner_img_03.jpg" alt="" className='slider_img1' />
            </Box>
        </Box>
        </Box>
      </Carousel.Item>

    </Carousel>
  );
}

export default Slider;