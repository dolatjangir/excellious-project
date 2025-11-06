"use client"
import { useEffect, useState,useRef } from 'react';
import Home from '@/components/home/page'
import AOS from 'aos';
    import 'aos/dist/aos.css';
export default function page1() {

      // Example for React
    useEffect(() => {
      AOS.init({
        // Optional configuration options
        duration: 700, // Animation duration in milliseconds
        easing: 'ease-out-cubic', // Easing function
        once: false, // Whether animation should only happen once
        disable: 'phone', // Disable AOS on specific devices
      });
    }, []);

   
  const features = [
    {
      icon: "fa-solid fa-bullseye",
      title: "Audience Targeting",
      desc: "A greenfield airport commissioned by Noida International Airport Limited (NIAL) and owned by the Government of Uttar...",
    },
    {
      icon: "fa-solid fa-chart-pie",
      title: "Audience Analysis",
      desc: "A greenfield airport commissioned by Noida International Airport Limited (NIAL) and owned by the Government of Uttar...",
    },
    {
      icon: "fa-solid fa-paint-brush",
      title: "Creative Development",
      desc: "A greenfield airport commissioned by Noida International Airport Limited (NIAL) and owned by the Government of Uttar...",
    },
    {
      icon: "fa-solid fa-gauge-high",
      title: "Performance Monitoring",
      desc: "A greenfield airport commissioned by Noida International Airport Limited (NIAL) and owned by the Government of Uttar...",
    },
    {
      icon: "fa-solid fa-coins",
      title: "Tailored Bidding",
      desc: "A greenfield airport commissioned by Noida International Airport Limited (NIAL) and owned by the Government of Uttar...",
    },
    {
      icon: "fa-solid fa-chart-line",
      title: "Impact Measuring",
      desc: "A greenfield airport commissioned by Noida International Airport Limited (NIAL) and owned by the Government of Uttar...",
    },
  ];

  const tags = [
    "Daily performance and account health review",
    "Navigating changes to Amazon’s Terms of Service",
    "Inventory Planning & Management",
    "Fee Analysis",
    "Dispute Management & Reinstation",
    "Unauthorized Seller Removal",
    "Buyer Messages & Customer Service",
    "Product Review Monitoring",
    "Day Box Monitoring",
    "Account Profitability Rev. Analysis, Fees & Management",
    "Case Management disputes & Troubleshooting",
    "Measuring in-stock levels & Sales velocity",
  ];
  

 

  return (
    <>
    
    {/* and this page is border box  */}
    <div className="bg-[#0e0b2c] text-white font-sans">
      {/* Top Section */}
      <section className="max-w-7xl  mx-auto px-6 py-16 max-2xl:px-3">
        <h2 className="text-center text-2xl md:text-3xl font-semibold mb-12  ">
          Ad-Attributed Revenue Growth By 73% On Amazon
        </h2>

        <div
        className=" grid md:grid-cols-3 ">
          {features.map((item, index) => {
           
            return (
             <div
              data-aos="zoom-in-up"
        key={index}
        className={`bg-transparent p-6  hover:bg-[#1f1d4a]
          border-[.1px] border-neutral-400 max-sm:border-x-0  
          ${index % 3 === 0 ? 'md:border-l-0' : ''}   
          ${(index + 1) % 3 === 0 ? 'md:border-r-0' : ''}
          ${index >= features.length - 3 ? 'md:border-b-0' : ''}
          ${index % 5 === 0 ? 'sm:border-b-0' : ''}
          ${index % 5 < 3 ? 'sm:border-t-0': ''}
          ${index == 1 ? 'md:border-x-0' : ''}
          ${index == 4 ? 'md:border-t-0 border-x-0' : ''}

          
        `}
      >
        <div  className="text-purple-400 text-3xl  mb-4 animate-pulse">
          <i className={item.icon}></i>
        </div>
        <h3  className="font-semibold max-lg:text-lg xl:text-xl 2xl:text-2xl  mb-2">{item.title}</h3>
        <p  className="text-gray-400   sm:text-sm lg:text-lg 2xl:text-xl ">{item.desc}</p>
      </div>
            );
          })}
        </div>
      </section>

      {/* Middle Section  max-w-6xl mx-auto*/}
      <>


</>
      {/* <section className="max-w-6xl mx-auto px-6 py-20">
        <h2  data-aos="flip-down" className="text-center text-2xl md:text-3xl font-semibold mb-6">
          Operations And Brand Protection
          <br />
          <span className="text-purple-300">Nailing The Brilliant Basics</span>
        </h2>

        <div  className="flex flex-wrap justify-center gap-3 mt-10">
          {tags.map((tag, i) => (
            <div
             data-aos="zoom-out-down"
              key={i}
              className="bg-[#18163f] border border-gray-700 text-gray-300 px-4 py-2 rounded-full text-sm"
            >
              {tag}
            </div>
          ))}
        </div>
      </section>Bottom Section */}
      {/*  */}
    </div>
  {/* this page is slider. name of home page */}
    <Home/>
    </> 
  );
  
};

<style>
</style>
