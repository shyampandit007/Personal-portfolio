import React, { useEffect, useState } from "react";
import { animateScroll as scroll } from "react-scroll";

function ScrollToTop() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setShow(window.pageYOffset > 300);
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        show && (
            <button
                onClick={() => scroll.scrollToTop()}
                className="fixed bottom-6 right-6 p-3 rounded-full cursor-pointer bg-gray-800 text-white shadow-lg hover:bg-gray-700 dark:bg-gray-200 dark:text-gray-800 transition"
            >
                Top
            </button>
        )
    )
}

export default ScrollToTop