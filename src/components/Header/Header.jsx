import React from 'react';
import Logo from '../Logo/Logo';
import Link from 'next/link';
import Image from 'next/image';
import Button from '../Buttons/Button/Button';
import ButtonTransparent from '../Buttons/ButtonTransparent/ButtonTransparent';

const Header = () => {
    const menuLinks = [
        {
            title: "Каталог",
            link: "/catalog"
        },
        {
            title: "О компании",
            link: "/about"
        },
        {
            title: "Новости",
            link: "/news"
        },
        {
            title: "Контакты",
            link: "/contacts"
        },
        {
            title: "Где купить",
            link: "/order"
        }
    ]

    return (
        <div className="flex items-center justify-between px-xs20 py-xxxs sm:px-md sm:py-xs border-b border-light-gray">
            <Logo />
            <nav className="hidden lg:flex gap-xs">
                {
                    menuLinks.map(({title, link}, i) => {
                        return <Link
                                className="text-button"
                                key={i} 
                                href={link}>
                                    {title}
                                </Link>
                    })
                }
            </nav>
            <div className="flex items-center gap-xs">
                <div className="flex gap-xxxs">
                    <ButtonTransparent>
                        <Image width={22} height={22} src={"/icons/Search.svg"} alt="Icon search"/>
                    </ButtonTransparent>
                    <ButtonTransparent>
                        <Image width={22} height={22} src={"/icons/Basket.svg"} alt="Icon basket"/>
                    </ButtonTransparent>
                </div>

                <Button className="hidden lg:block">Заказать звонок</Button>

                <button className="lg:hidden bg-dark-blue px-[12px] py-[8px] rounded">
                    <Image width={22} height={22} src={"/icons/Burger.svg"} alt="Icon burger"/>
                </button>
            </div>
        </div>
    );
};

export default Header;