import React from 'react';
import Image from 'next/image';

const HistorySection = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 pt-xxxs sm:pt-0">
            <div className="relative w-full h-[330px] sm:h-[400] lg:h-full ">
                <Image
                    src="/images/history.png"
                    alt="Description"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw" />
            </div> 
            <div className="px-xs20 py-sm sm:p-3xl">
                <h2 className="text-[32px] sm:text-[48px] font-semibold leading-[1] tracking-[-0.06em] mb-xs">История компании</h2>
                <h4 className="h4 text-blue mb-xxs">
                    2003
                </h4>
                <p className="text">
                    Завод приступил к серийному выпуску кабелей силовых с изоляцией из сшитого полиэтилена на напряжение до 10кВ, кабелей, не распространяющих горение, с низким дымо- и газовыделением серии «нг-LS»; кабелей, не распространяющих горение, не содержащих галогенов серии «нг-HF»; проводов самонесущих изолированных (СИП).
                </p>
                <div className="flex gap-[8px] pt-sm sm:pt-[190px]">
                    {Array.from({ length: 15 }).map((_, idx) => (
                        <div
                            key={idx}
                            className={`w-[27px] h-[1px] ${idx === 2 ? 'bg-dark-blue' : 'bg-light-gray'}`}></div>
                    ))}
                </div>
            </div> 
        </div>
    );
};

export default HistorySection;