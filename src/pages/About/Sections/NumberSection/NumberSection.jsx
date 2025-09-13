import React from 'react';

const NumberSection = () => {
    const numberBlockList = [
        {
            number: "112",
            text: "типов кабеля"
        },
        {
            number: "800",
            text: "наименований кабельной продукции"
        },
        {
            number: "500",
            text: "человек в заводском коллективе"
        },
        {
            number: "25+",
            text: "наименований марок пластиката"
        },
    ]

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 mt-[1px]">
            {numberBlockList.map(({number, text}, i) => {
                return <div key={i} className="pl-md h-[140px] sm:h-[188px] flex flex-col justify-center border border-blue -ml-px -mt-px">
                    <h1 className="text-[58px] sm:text-[96px] font-semibold leading-[1] tracking-[-0.06em]">{number}</h1>
                    <p className="w-[80%] text-xs sm:text">{text}</p>
                </div>
            })}
        </div>
    );
};

export default NumberSection;