import React from 'react';

const Button = ({className, children}) => {
    return (
        <button className={`${className} bg-blue hover:bg-blue-hover text-white text-button px-[12px] py-[8px] rounded`}>
            {children}
        </button>
    );
};

export default Button;