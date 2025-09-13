import React from 'react';
import Header from '@/components/Header/Header';
import AboutSection from './Sections/AboutSection/AboutSection';
import HistorySection from './Sections/HistorySection/HistorySection';
import NumberSection from './Sections/NumberSection/NumberSection';

const About = () => {
    return (
        <main>
            <Header />
            <AboutSection />
            <HistorySection />
            <NumberSection />
        </main>
    );
};

export default About;