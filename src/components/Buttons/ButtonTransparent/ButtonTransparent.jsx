import React from 'react';

const Button = ({children}) => {
    return (
        <button className="px-[12px] py-[8px]">
            {children}
        </button>
    );
};

export default Button;