import online from '../../images/icon-online.svg'
import budgeting from '../../images/icon-budgeting.svg'
import onboarding from '../../images/icon-onboarding.svg'
import api from '../../images/icon-api.svg'

function Features(){
    return (
        <>
            <div className='relative grid place-items-center box-border font-publicSans bg-gray100 pt-15 pb-15 sm:pt-25 sm:pb-25 min-[1024px]:-mt-31 max-[1024px]:-mt-10 max-[640px]:-mt-2 sm:z-1'>
                <div className='flex flex-col items-center gap-7 w-full max-w-[1168px] sm:items-start max-[1024px]:pl-5 max-[1024px]:pr-5 max-[640px]:pl-5 sm:gap-15 max-[1200px]:pl-5 max-[1200px]:pr-5'>
                    <div className='flex flex-col gap-4 text-center w-full max-w-[330px] sm:text-start sm:max-w-[700px] sm:gap-5'>
                        <h1 className='font-normal text-[33px] leading-[1.2] text-blue950 sm:text-[clamp(1.8rem,3.1vw,2.5rem)]'>Why choose Digitalbank?</h1>
                        <p className='text-sm text-grey600 leading-[1.1] sm:leading-[1.5] sm:text-[clamp(.9rem,1.4vw,1.14rem)]'>We leverage Open Banking to turn your bank account into your financial hub. Control your finances like never before.</p>
                    </div>
                    <div className='flex flex-col items-center gap-4 sm:flex-row min-[640px]:gap-5 min-[1024px]:gap-9 min-[640px]:items-start'>
                        <div className='flex flex-col gap-5 items-center text-center w-full max-w-[320px] sm:text-start sm:items-start sm:max-w-[260px] sm:gap-4'>
                            <img src={online} className='p-4 sm:p-0 sm:pb-4' alt="online-icon" />
                            <div className='font-normal text-2xl sm:text-[clamp(1.3rem,2.7vw,1.5rem)] text-blue950'>Online Banking</div>
                            <p className='text-sm text-grey600 leading-[1.1] sm:leading-[1.6] sm:text-[clamp(.7rem,1.8vw,1rem)]'>Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.</p>
                        </div>
                        <div className='flex flex-col gap-5 items-center text-center w-full max-w-[320px] sm:text-start sm:items-start sm:max-w-[260px] sm:gap-4'>
                            <img src={budgeting} className='p-4 sm:p-0 sm:pb-4' alt="budgeting-icon" />
                            <div className='font-normal text-2xl sm:text-[clamp(1.3rem,2.7vw,1.5rem)] text-blue950'>Simple Budgeting</div>
                            <p className='text-sm text-grey600 leading-[1.1] sm:leading-[1.6] sm:text-[clamp(.7rem,1.8vw,1rem)]'>See exactly where your money goes each month. Receive notifications when you're close to hitting your limits.</p>
                        </div>
                        <div className='flex flex-col gap-5 items-center text-center w-full max-w-[320px] sm:text-start sm:items-start sm:max-w-[260px] sm:gap-4'>
                            <img src={onboarding} className='p-4 sm:p-0 sm:pb-4' alt="onboarding-icon" />
                            <div className='font-normal text-2xl sm:text-[clamp(1.3rem,2.7vw,1.5rem)] text-blue950'>Fast Onboarding</div>
                            <p className='text-sm text-grey600 leading-[1.1] sm:leading-[1.6] sm:text-[clamp(.7rem,1.8vw,1rem)]'>We don't do branches. Open your account in minutes online and start taking control of your finances right away.</p>
                        </div>
                        <div className='flex flex-col gap-5 items-center text-center w-full max-w-[320px] sm:text-start sm:items-start sm:max-w-[260px] sm:gap-4'>
                            <img src={api} className='p-4 sm:p-0 sm:pb-4' alt="api-icon" />
                            <div className='font-normal text-2xl sm:text-[clamp(1.3rem,2.7vw,1.5rem)] text-blue950'>Open API</div>
                            <p className='text-sm text-grey600 leading-[1.1] sm:leading-[1.6] sm:text-[clamp(.7rem,1.8vw,1rem)]'>Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Features;