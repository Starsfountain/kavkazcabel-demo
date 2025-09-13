import React from 'react';
import Image from 'next/image';



const Logo = () => {
    return (
        <>
            <div className="hidden sm:block -mt-[8px]">
                <Image 
                    className="-mt-[4px]"
                    src={"/images/Logo.svg"} 
                    width={211} 
                    height={31.26} 
                    alt="Logo" 
                />
            </div>
  
            <div className="block sm:hidden -mt-[8px]">
                <Image 
                    className="-mt-[0px]"
                    src="/images/LogoMobile.svg" 
                    width={46} 
                    height={40} 
                    alt="Logo Mobile" 
                />
            </div>
        </>
    );
  };

export default Logo;