import { useState } from "react";
import "./ourServices.css";

const services = [
    {
        title: "Logo Design",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio mollitia maiores repellendus eaque suscipit.",
            image: "ser.webp"
    },
    {
        title: "Flex Printing",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus impedit natus soluta itaque.",
            image: "ser2.jpg"
    },
    {
        title: "Color Printing",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus doloremque beatae.",
            image: "ser2.avif"
    },
    {
        title: "Mug Printing",
        description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores provident.",
            image: "https://www.picturesalon.com/images/mugs/catmug.png"
    },
];

export default function OurServices() {
    const [active, setActive] = useState(0);

    return (
        <div className="ourServices">

            <div className="tabs">
                {services.map((item, index) => (
                    <div
                        key={index}
                        className={`service ${active === index ? "active" : ""}`}
                        onClick={() => setActive(index)}
                    >
                        <h1>
                            {String(index + 1).padStart(2, "0")}. {item.title}
                        </h1>
                    </div>
                ))}
            </div>

            <div key={active} className="content">
                <div  className="contentInner">
                    <h1>
                        {String(active + 1).padStart(2, "0")} {services[active].title}
                    </h1>

                    <p>{services[active].description}</p>
                </div>
                <img className="contentInner" src={services[active].image} alt="image" />
            </div>

        </div>
    );
}