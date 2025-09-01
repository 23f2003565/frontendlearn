import "boxicons/css/boxicons.min.css";
import Spline from "@splinetool/react-spline";

const Hero = () => {
  return (
    <main className="relative flex flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)] lg:mt-20">
      <div data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine" className="relative max-w-xl w-full ml-[5%] z-10 mt-12 lg:mt-0 flex flex-col">
        
        <div className="relative w-full sm:w-48 h-10 mb-4 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full">
          <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-1 w-[calc(100%-6px)] h-[calc(100%-6px)]">
            <i className="bx bx-diamond"></i>
            INTRODUCING
          </div>
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider my-6">
          Email for <br />
          DEVELOPERS
        </h1>
        
        <p className="text-base sm:text-lg tracking-wider text-gray-400 max-w-[25rem]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque id molestiae atque laudantium dolore explicabo. Repellendus dolorum voluptate necessitatibus nihil unde odit veniam dicta veritatis facere optio quaerat, voluptas saepe!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mt-12">
          <a
            className="border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] bg-gray-300 text-black hover:text-white flex items-center gap-2"
            href="#"
          >
            Documentation
            <i className="bx bx-box"></i>
          </a>
          <a
            className="border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] bg-gray-300 text-black hover:text-white flex items-center gap-2"
            href="#"
          >
            Get Started
            <i className="bx bx-box"></i>
          </a>
        </div>
      </div>
      
      <div className="relative w-full h-[300px] sm:h-[400px] lg:h-full lg:w-1/2 flex justify-center items-center mt-12 lg:mt-0">
        <Spline
          className="w-full h-full"
          scene="https://prod.spline.design/kpqWupXShKulkNXc/scene.splinecode"
        />
      </div>
    </main>
  );
};

export default Hero;