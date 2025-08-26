import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const HeroCarousel = () => {
  const slides = [
    {
      id: 1,
      image: "/images/slide1.jpg", // Replace with your image path
      heading: "Find, List & Connect, The one stop Business Marketplace & Directory",
      description:
        "Join thousands of businesses and customers connecting through Price Check 24. List your business, discover services, and explore job opportunities—all in one place.",
    },
    {
      id: 2,
      image: "/images/slide2.jpg",
      heading: "Grow Your Business with Us",
      description:
        "Reach new customers, post opportunities, and get listed in the top business directory.",
    },
  ];

  return (
    <Carousel
      autoPlay
      infiniteLoop
      showThumbs={false}
      showStatus={false}
      interval={5000}
      showArrows={false}
      swipeable
    >
      {slides.map((slide) => (
        <div key={slide.id} className="relative h-[500px] md:h-[480px]">
          <img src={slide.image} alt="" className="object-cover w-full h-full" />

          <div className="absolute inset-0 bg-black bg-opacity-50 flex  pt-16 rounded-2xl sm:px-12 px-4">
            <div className="text-white space-y-4  sm:w-4/5 w-full ">
              <h2 className="text-2xl md:text-4xl font-bold sm:text-left">{slide.heading}</h2>
              <p className="text-sm md:text-base  sm:text-left">{slide.description}</p>
              <div className="flex flex-col  items-start justify-center gap-2">
                <button className="bg-theme text-pcText px-4 py-2 rounded-md">
                  Choose a Location
                </button>
                <div className="flex py-4  bg-gray-100 rounded-xl">
                  <input
                  type="text"
                  placeholder="I am Looking for"
                  className="px-3 rounded-md w-48 text-gray-800  text-sm"
                />
                <input
                  type="text"
                  placeholder="Enter keyword of service/products here"
                  className="px-3  rounded-md w-80  text-gray-800 text-sm"
                />
                </div>
                {/* <button className="bg-darkTheme text-white px-4 py-2 rounded-md">
                  Explore
                </button> */}
              </div>
              <p className="text-sm underline text-left">
                Download App
              </p>
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );
};

export default HeroCarousel;
