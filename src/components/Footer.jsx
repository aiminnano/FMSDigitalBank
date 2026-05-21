import logolight from '../../images/logo-light.svg'
import facebook from '../../images/icon-facebook.svg'
import youtube from '../../images/icon-youtube.svg'
import twitter from '../../images/icon-twitter.svg'
import pinterest from '../../images/icon-pinterest.svg'
import instagram from '../../images/icon-instagram.svg'

function Footer(){
    return(
        <>
            <div className='grid place-items-center bg-blue950 text-publicSans pt-14 pb-14'>
                <div className='flex flex-col items-center gap-8 w-full max-w-[1188px] md:flex-row md:place-content-between md:items-start md:pl-5 md:pr-5'>
                    <div className='flex flex-col gap-8 md:flex-row md:place-content-between md:gap-[clamp(5rem,9vw,10.25rem)] '>
                        <div className='flex flex-col items-center gap-8 md:items-start md:gap-14'>
                            <img src={logolight} alt="logo-light" />
                            <div className='flex items-center gap-4'>
                                <img src={facebook} className='cursor-pointer' alt="facebook-logo" />
                                <img src={youtube} className='cursor-pointer' alt="youtube-logo" />
                                <img src={twitter} className='cursor-pointer' alt="twitter-logo" />
                                <img src={pinterest} className='cursor-pointer' alt="pinterest-logo" />
                                <img src={instagram} className='cursor-pointer' alt="instagram-logo" />
                            </div>
                        </div>
                        <div className='flex flex-col items-center gap-3 text-white text-sm md:flex-row md:gap-[clamp(5rem,8vw,8rem)] '>
                            <div className='flex flex-col items-center gap-3 md:items-start md:gap-5 '>
                                <div className='hover:text-green500 cursor-pointer'>About Us</div>
                                <div className='hover:text-green500 cursor-pointer'>Contact</div>
                                <div className='hover:text-green500 cursor-pointer'>Blog</div>
                            </div>
                            <div className='flex flex-col items-center gap-3 md:items-start md:gap-5'>
                                <div className='hover:text-green500 cursor-pointer'>Careers</div>
                                <div className='hover:text-green500 cursor-pointer'>Support</div>
                                <div className='hover:text-green500 cursor-pointer'>Privacy Policy</div>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col items-center gap-5 md:items-end '>
                        <button type='button' className=' rounded-full text-sm pt-3 pr-8 pb-3 pl-8 text-white bg-linear-to-bl from-green500 to-cyan400 hover:from-lightgreen hover:to-lightblue font-medium cursor-pointer'>Request Invite</button>
                        <div className='text-grey600 text-[15px] '>© Digitalbank. All Right Reserved</div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer;