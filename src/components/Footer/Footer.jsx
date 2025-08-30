import React from 'react';
import {Link} from 'react-router-dom';
import logo from '../../assets/images/logo.jpg';
import {RiTwitterFill} from 'react-icons/ri';
import {AiFillYoutube, AiFillInstagram} from 'react-icons/ai'
import {BiLogoFacebook} from 'react-icons/bi';


const socialLinks =[
    {
    path: "",
    icon: <AiFillYoutube className="group-hover:text-white w-7 h-9"/>,
    },

        {
        path: "",
        icon: <BiLogoFacebook className="group-hover:text-white w-7 h-9"/>,
        },

            {
            path: "",
            icon: <AiFillInstagram className="group-hover:text-white w-7 h-9"/>,
            },

                 {
                path: "",
                icon: <RiTwitterFill className="group-hover:text-white w-7 h-9"/>,
                },
];


const quickLinks01=[

            {
                path: "/home",
                display: <div className='hover:text-primaryColor'>Home</div>,
                
            },

            {
                path: "/about",
                display: <div className='hover:text-primaryColor'>About Us</div>,
            },

            {
                path: "/ourprojects",
                display: <div className='hover:text-primaryColor'>Our projects</div>,
            },

            {
                 path: "/board-of-directors",
                 display: <div className='hover:text-primaryColor'>Board of Directors</div>,
             },

];

        const quickLinks02=[

            {
                path: "/supportAndPartnership",
                display: <div className='hover:text-primaryColor'>Support</div>,
            },

       

            {
                path: "/contact",
                display: <div className='hover:text-primaryColor'>Find us</div>,
            },

            {
                path: "/contact",
                display: <div className='hover:text-primaryColor'>Get an Opinion</div>,
            },

        ];


        const quickLinks03=[

            {
                path: "/donate",
                display: <div className='hover:text-primaryColor'>Donate</div>,
            },

            {
                path: "/contact",
                display: <div className='hover:text-primaryColor'>Contact Us</div>,
            },  
        ];


const Footer = () => {
    const year = new Date().getFullYear()

    return(
        <footer className="pb-16 pt-10" style={{ background: 'linear-gradient(to right, rgba(173, 216, 230, 0.8), rgba(135, 206, 235, 0.8))' }}
        >
            <div className="container text-black">
                <div className="flex justify-between flex-col md:flex-row flex-wrap gap-[30px]">
                    <div>
                    <img src={logo} alt="Company Logo" className='w-20 h-14'/> 


                        
                        <p className="text-[16px] leading-7 font-[400] text-textColor mt-4">Connect with us:</p>
                        <div className="flex items-center gap-3 mt-4">
                            {socialLinks.map((link, index)=> <Link to={link.path} key={index} 
                            className="w-9 h-9 border-solid border-[#181A1E] rounded-full flex items-center 
                            justify-center group hover:bg-primaryColor hover:hover-none ">
                                {link.icon}
                            </Link>)}
                        </div>
                    </div>


                    <div>
                    <h2 className="text-[20px] leading-[30px] font-[700] mb-6 text-headingColor ">Quick Links</h2>
                    <ul>
                        {quickLinks01.map((item,index)=> <li key={index} className="mb-4  "><Link to={item.path} className="text-[16px] leading-7 font-[400] text-black" >{item.display}</Link></li>
                        
                        )}
                    </ul>
                </div>

                <div>
                    <h2 className="text-[20px] leading-[30px] font-[700] mb-6 text-headingColor">I want to:</h2>
                    <ul>
                        {quickLinks02.map((item,index)=> <li key={index} className="mb-4"><Link to={item.path} className="text-[16px] leading-7 font-[400] text-black" >{item.display}</Link></li>
                        
                        )}
                    </ul>
                </div>

                <div>
                    <h2 className="text-[20px] leading-[30px] font-[700] mb-6 text-headingColor">Support</h2>
                    <ul>
                        {quickLinks03.map((item,index)=> <li key={index} className="mb-4"><Link to={item.path} className="text-[16px] leading-7 font-[400] text-black" >{item.display}</Link></li>
                        
                        )}
                    </ul>
                </div>

                <div>
                    <h2 className="text-[20px] leading-[30px] font-[700] mb-6 text-headingColor">Partners</h2>
                    <ul>
                         <li  className=" mb-4 text-[16px] leading-7 font-[400] text-black" > Star Ghana Foundation</li>
                        
                      
                    </ul>
                </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;