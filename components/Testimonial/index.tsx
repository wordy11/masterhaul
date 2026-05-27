"use client";
import React from "react";
import SectionHeader from "../Common/SectionHeader";

import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";

import { motion } from "framer-motion";
import SingleTestimonial from "./SingleTestimonial";
import { testimonialData } from "./testimonialData";

const Testimonial = () => {
  return (
    <>
      <section className="bg-[#0D0F12] py-20 border-b border-[#1F262E]">
        <div className="mx-auto max-w-c-1315 px-4 md:px-8 xl:px-0">
          <div className="mx-auto text-center">
            <SectionHeader
              headerInfo={{
                title: `OPERATIONAL METRICS`,
                subtitle: `Network Validation Logs`,
                description: `Real-time telemetry and validation data from active logistical deployment nodes and structural field operations.`,
              }}
            />
          </div>
        </div>

        <motion.div
          variants={{
            hidden: {
              opacity: 0,
              y: 10,
            },
            visible: {
              opacity: 1,
              y: 0,
            },
          }}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.4, delay: 0.1 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-c-1235 px-4 md:px-8 xl:mt-16 xl:px-0"
        >
          {/* Custom style injection for high-contrast tactical pagination dots */}
          <style jsx global>{`
            .swiper-pagination-bullet {
              background: #1F262E !important;
              opacity: 1 !important;
              border-radius: 2px !important;
              width: 8px !important;
              height: 8px !important;
            }
            .swiper-pagination-bullet-active {
              background: #00F0FF !important;
              box-shadow: 0 0 8px rgba(0, 240, 255, 0.4);
            }
          `}</style>

          <div className="swiper testimonial-01 pb-16">
            <Swiper
              spaceBetween={30}
              slidesPerView={2}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              modules={[Autoplay, Pagination]}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
              }}
              className="overflow-visible"
            >
              {testimonialData.map((review) => (
                <SwiperSlide key={review?.id} className="h-full">
                  <SingleTestimonial review={review} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Testimonial;