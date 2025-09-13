import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const LinkBlock = ({title, icon, link}) => {
    return <Link 
            href={link} className="
                group flex items-center
              bg-light-blue 
              hover:bg-blue 
              transition 
              duration-200 
              rounded">
        <Image src={icon} alt={`icon ${title}`} width={38} height={38} />
        <span className="text-button pl-[14px] text-blue group-hover:text-white">  
            {title}
        </span>
    </Link>
}

const AboutSection = () => {
    const linkBlockList = [
        {
            title: "Производство",
            icon: "/icons/Brick.svg",
            link: "/"
        },
        {
            title: "Карьера",
            icon: "/icons/Case.svg",
            link: "/"
        },
        {
            title: "Контакты",
            icon: "/icons/Phone.svg",
            link: "/"
        },
        {
            title: "Документы",
            icon: "/icons/Blanc.svg",
            link: "/"
        },
    ]

    return (
        <div className="grid-cols-1 grid lg:grid-cols-2">
            <div className="px-xs20 py-sm sm:p-3xl order-2 lg:order-1">
                <h2 className="text-[32px] sm:text-[48px] font-semibold leading-[1] tracking-[-0.06em] mb-sm">О компании</h2>
                <div className="text">
                    <p className="mb-xxs">
                        Сегодня Кабельный завод «Кавказкабель» — это одно из крупнейших отечественных предприятий электротехнической промышленности. На заводе освоено производство более 800 наименований кабелей, которые применяются в нефтегазовой промышленности, транспортной инфраструктуре, энергетике, строительной сфере, машиностроении и металлургии. Уже несколько десятилетий эта продукция широко известна как в России, так и за рубежом.
                    </p>
                    <p className="mb-sm">
                        Есть знания и опыт. Есть современное оборудование. Есть квалифицированные кадры и профессиональная управленческая команда.
                    </p>
                </div>
                <div className="grid-cols-1 grid sm:grid-cols-2 gap-xxxs">
                    {
                        linkBlockList.map(({title, icon, link}, i) => {
                            return <LinkBlock key={i} title={title} icon={icon} link={link}/>
                        })
                    }
                </div>
            </div>
            <div className="relative w-full h-[330px] sm:h-[400] lg:h-full  order-1 lg:order-2">
                <Image
                    src="/images/about.png"
                    alt="Description"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw" />
            </div>   
        </div>
    );
};

export default AboutSection;