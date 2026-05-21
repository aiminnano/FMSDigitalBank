import logo from '../../images/logo-dark.svg'
import hamburger from '../../images/icon-hamburger.svg'
import close from '../../images/icon-close.svg'
import { useState } from 'react'


function Header(){

    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="grid place-items-center box-border font-publicSans">
                <div className='relative z-3 w-full max-w-[1440px] bg-white'>
                    <div className='relative flex items-center mt-5 mr-5.5 mb-5 ml-5.5 place-content-between sm:place-content-evenly sm:m-0 min-[1400px]:gap-16'>
                        <img src={logo} alt="" />
                        <div className='hidden sm:flex gap-[clamp(1.2rem,3vw,1.875rem)] items-center text-grey600 text-[15px]'>
                            <div className='hover:text-black hover:border-b-4 hover:[border-image:linear-gradient(to_left,#32d25d,#2cb6d8)_1] pt-7 pb-6 cursor-pointer h-[80px]'>Home</div>
                            <div className='hover:text-black hover:border-b-4 hover:[border-image:linear-gradient(to_left,#32d25d,#2cb6d8)_1] pt-7 pb-6 cursor-pointer h-[80px]'>About</div>
                            <div className='hover:text-black hover:border-b-4 hover:[border-image:linear-gradient(to_left,#32d25d,#2cb6d8)_1] pt-7 pb-6 cursor-pointer h-[80px]'>Contact</div>
                            <div className='hover:text-black hover:border-b-4 hover:[border-image:linear-gradient(to_left,#32d25d,#2cb6d8)_1] pt-7 pb-6 cursor-pointer h-[80px]'>Blog</div>
                            <div className='hover:text-black hover:border-b-4 hover:[border-image:linear-gradient(to_left,#32d25d,#2cb6d8)_1] pt-7 pb-6 cursor-pointer h-[80px]'>Careers</div>
                            
                        </div>
                        <button type='button' className='hidden sm:block rounded-full text-sm pt-3 pr-8 pb-3 pl-8 text-white bg-linear-to-bl from-green500 to-cyan400 hover:from-green500op50 hover:to-cyan400op50 font-medium cursor-pointer'>Request Invite</button>
                            
                        <div className='flex flex-col items-end sm:hidden'>    
                            <img src={hamburger} className={`${isOpen ? 'hidden' : 'block'} sm:hidden cursor-pointer`} onClick={() => setIsOpen(!isOpen)} alt="hamburger-icon" />
                            <img src={close} className={`${isOpen ? 'block' : 'hidden'}`} onClick={() => setIsOpen(!isOpen)} alt="close-icon" />
                            <div className={`${isOpen ? 'block' : 'hidden'} absolute top-16 flex flex-col gap-4 rounded-sm w-full items-center pt-7.5 pb-7.5 font-medium text-blue950 bg-white text-lg`}>
                                <div>Home</div>
                                <div>About</div>
                                <div>Contact</div>
                                <div>Blog</div>
                                <div>Careers</div>
                            </div>
                        </div>    
                    </div>
                    
                </div>
                <div className={`${isOpen ? 'fixed' : 'hidden'} top-0 right-0 z-2 w-full h-full bg-linear-to-b from-[#2d314d]/95 to-[#fafafa]/10`}></div>
            </div>
        </>
    )
}

export default Header;