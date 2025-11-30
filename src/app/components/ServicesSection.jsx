"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";

const ServicesSection = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data));
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 p-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold uppercase">Our Services Area</h1>
        <p className="w-1/2 mx-auto py-2 capitalize">
          The majority have suffered alteration in some form, by injected
          humour...
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service._id}
            className="p-4 shadow rounded-xl border space-y-2"
          >
            <Image
              src={service.img}
              width={314}
              height={208}
              alt={service.title}
              className="rounded-lg hover:scale-105 duration-200"
            />
            <h3 className="text-3xl font-semibold mt-3">{service.title}</h3>
            <span className="flex justify-between items-center text-red-400 text-xl">
              <h5>Price: {service.price}</h5>
              <FaArrowRight className="cursor-pointer" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;
