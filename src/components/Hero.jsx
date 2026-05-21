import bgmobile from '../../images/bg-intro-mobile.svg'
import mockups from '../../images/image-mockups.png'
import bgdesktop from '../../images/bg-intro-desktop.svg'

function Hero(){
    return (
        <>
            <div className="grid place-items-center font-publicSans">
                <div className="w-full max-w-[1440px] overflow-hidden">
                    <div className='relative flex flex-col sm:flex-row max-[640px]:gap-8 sm:items-center justify-center min-[1400px]:gap-38 max-[1400px]:gap-0 min-[1400px]:-right-[clamp(1rem,10vw,9.5rem)] max-[1400px]:-right-20 max-[640px]:right-0'>
                        <div className='sm:order-2'>
                            <img src={bgmobile} className='absolute sm:hidden z-0 -top-16.5 w-full' alt="intro-mobile" />
                            <img src={mockups} className='relative z-2 max-[640px]:-mt-31 pl-4 pr-4 sm:z-4 sm:right-1 min-[1400px]:-mt-39 max-[1400px]:-mt-0 sm:min-w-[420px]  ' alt="mockup-designs" />
                            <img src={bgdesktop} className='hidden sm:block sm:absolute sm:-top-64 z-1 sm:-right-80 ' alt="intro-desktop" />
                        </div>
                        <div className='relative flex flex-col gap-6 items-center text-center ml-5 mr-5 max-[640px]:pb-15 min-[1400px]:pb-15 max-[1400px]:pb-0 text-blue950 sm:order-1 sm:items-start sm:text-start sm:max-w-[450px] sm:min-w-[250px] sm:justify-center sm:gap-7 sm:-left-5 sm:-top-5  '>
                            <div className='text-[40px] leading-[1.1] sm:text-[clamp(2rem,4vw,3.44rem)] sm:font-light sm:leading-[1.2]'>Next generation digital banking</div>
                            <p className='text-grey600 leading-[1.1] text-[15px] sm:font-light sm:text-[clamp(0.94rem,1.31vw,1.125rem)] sm:leading-[1.5]'>Take your financial life online. Your Digitalbank account will be a one-stop-shop for spending, saving, budgeting, investing, and much more.</p>
                            <button type='button' className=' rounded-full text-sm pt-3 pr-8 pb-3 pl-8 text-white bg-linear-to-bl from-green500 to-cyan400 hover:from-green500op50 hover:to-cyan400op50 font-medium cursor-pointer'>Request Invite</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero;