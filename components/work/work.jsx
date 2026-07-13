import React, { useEffect, useRef } from "react";
import "./work.css";

function Work() {
    const workRef = useRef(null);
    const titleRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!workRef.current || !titleRef.current) return;

            const section = workRef.current;
            const title = titleRef.current;

            const rect = section.getBoundingClientRect();

            const sectionTop = window.scrollY + rect.top;
            const sectionHeight = section.offsetHeight;
            console.log(rect)
            const start = sectionTop;
            const end = sectionTop + sectionHeight - window.innerHeight;

            let progress = (window.scrollY - start) / (end - start);

            progress = Math.max(0, Math.min(progress, 1));
            console.log("progress: ", progress)
            // ---------- FONT SIZE ----------
            const minSize = window.innerWidth <= 768 ? 100 : 130;
            const maxSize = window.innerWidth <= 768 ? 210 : 380;

            const fontSize = minSize + (maxSize - minSize) * progress;

            title.style.fontSize = `${fontSize}px`;

            // ---------- POSITION ----------

            if (progress <= 0) {
                title.style.position = "absolute";
                title.style.top = "120px";
                title.style.bottom = "auto";
                title.style.left = "50%";
                title.style.transform = "translateX(-50%)";
            }

            else if (progress < 0.85) {
                title.style.position = "fixed";
                title.style.top = "50%";
                title.style.bottom = "auto";
                title.style.left = "50%";
                title.style.transform = "translate(-50%, -50%)";
            }

            else {
                title.style.position = "absolute";
                title.style.top = "auto";
                title.style.bottom = "60px";
                title.style.left = "50%";
                title.style.transform = "translateX(-50%)";
            }
        };

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    return (
        <section ref={workRef} className="work">

            <h1 ref={titleRef}>WORK</h1>

            <div className="workPhotos">
                <img className="workimg1" src="/mywork.jpg" alt="" />
                <img className="workimg2" src="/myworkCard.png" alt="" />
                <img className="workimg3" src="/myworkPapers.jpg" alt="" />
                <img className="workimg4" src="/myworkPostdesign.jpg" alt="" />
                <img className="workimg5" src="/myworktoo.jpg" alt="" />
            </div>

        </section>
    );
}

export default Work;