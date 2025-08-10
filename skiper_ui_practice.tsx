"use client";
import ShareButton from "@/components/ui/share-button";
import FlipLink from "@/components/ui/text-effect-flipper";
import { TextScroll } from "@/components/ui/text-scroll";
import WrapButton from "@/components/ui/wrap-button";
import {
  Banana,
  Camera,
  ChartNoAxesColumnIncreasingIcon,
  Cloud,
  Share,
  Twitter,
  Youtube,
} from "lucide-react";
import React, { Children } from "react";
import { CardCarousel } from "@/components/ui/card-carousel";
import { SkiperCard } from "@/components/ui/skiper-card";
import card1 from "/public/card1.jpg";
import card2 from "/public/card2.jpg";
import card3 from "/public/card3.jpg";
import card4 from "/public/card4.jpg";
import card5 from "/public/card5.jpg";
import card6 from "/public/card6.jpg";
import { cn } from "@/lib/utils";
import ImageCursorTrail from "@/components/ui/image-cursortrail";
import MaskedDiv from "@/components/ui/masked-div";
import { ThemeProvider } from "@/components/ui/theme-provider";
import ThemeToggleButton from "@/components/ui/theme-toggle-button";

const page = () => {
  /*const images = [
    { src: "/card1.jpg", alt: "Card 1" },
    { src: "/card2.jpg", alt: "Card 2" },
    { src: "/card3.jpg", alt: "Card 3" },
    { src: "/card4.jpg", alt: "Card 3" },
    { src: "/card5.jpg", alt: "Card 3" },
    { src: "/card6.jpg", alt: "Card 3" },
  ];
  const images = [
    "https://plus.unsplash.com/premium_photo-1676478746990-4ef5c8ef234a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zmxvd2Vyc3xlbnwwfHwwfHx8MA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1676478746697-7f9b6256653e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1676272422129-d4d3e1d332a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1541275055241-329bbdf9a191?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Zmxvd2Vyc3xlbnwwfHwwfHx8MA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1677178628425-84a64dc416b6?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1677178628367-9469dff27f20?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wxfHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1682686581797-21ec383ead02?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxzZWFyY2h8OHx8Zmxvd2Vyc3xlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGZsb3dlcnN8ZW58MHx8MHx8fDA%3D",
    "https://plus.unsplash.com/premium_photo-1676068243733-df1880c2aef8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZsb3dlcnN8ZW58MHx8MHx8fDA%3D",
    "https://plus.unsplash.com/premium_photo-1674986175088-2d7dda41f7f8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1454262041357-5d96f50a2f27?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZsb3dlcnN8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1469259943454-aa100abba749?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZsb3dlcnN8ZW58MHx8MHx8fDA%3D",
  ]; */
  return (
    <div>
      {/*  <h1 className="text-white">Anshika the great</h1>
      <WrapButton>Get Started</WrapButton>
      <WrapButton href="https://github.com/" className="mt-20">
        <Camera className="animate-bounce" />
        Explore now
      </WrapButton>

      <ShareButton
        links={[
          { icon: Twitter },
          { icon: Banana },
          { icon: Cloud },
          { icon: Youtube },
        ]}
      >
        Share
      </ShareButton>
      <FlipLink href="https://github.com/">GitHUB</FlipLink>
      <FlipLink href="https://github.com/">Instagram</FlipLink>
      <FlipLink href="https://github.com/">Youtube</FlipLink>
      <div>
        <TextScroll
          default_velocity={20}
          text="Anshika the great"
          className="text-5xl font-bold text-white"
        ></TextScroll>
      </div> 

      <CardCarousel
        images={images}
        autoplayDelay={2000}
        showPagination={false}
        showNavigation={true}
      />
      <ImageCursorTrail
        items={images}
        maxNumberOfImages={5}
        distance={25}
        imgClass="sm:w-40 w-28 sm:h-48 h-36"
        className="max-w-4xl rounded-3xl"
      >
        <article className="relative z-50 flex flex-col items-center justify-center text-white">
          <h1 className="max-w-2xl text-center text-5xl font-semibold tracking-tight ">
            Images That Follow the Cursor Cooool Right
          </h1>
        </article>
      </ImageCursorTrail>*/}
      {/*      <MaskedDiv maskType="type-1" size={0.45} className="my-4">
        <video
          className="cursor-pointer transition-all duration-300 hover:scale-105"
          autoPlay
          loop
          muted
        >
          <source
            src="https://videos.pexels.com/video-files/7710243/7710243-uhd_2560_1440_30fps.mp4"
            type="video/mp4"
          />
        </video>
      </MaskedDiv>
      <MaskedDiv maskType="type-1" size={0.45} className="rotate-180 ">
        <video
          className="cursor-pointer transition-all duration-300 hover:scale-105"
          autoPlay
          loop
          muted
        >
          <source
            src="https://videos.pexels.com/video-files/18069803/18069803-uhd_1440_2560_24fps.mp4"
            type="video/mp4"
          />
        </video>
      </MaskedDiv>
      <MaskedDiv maskType="type-3" className="my-4">
        <video
          className="cursor-pointer transition-all duration-300 hover:scale-105"
          autoPlay
          loop
          muted
        >
          <source
            src="https://videos.pexels.com/video-files/18069166/18069166-uhd_2560_1440_24fps.mp4"
            type="video/mp4"
          />
        </video>
      </MaskedDiv>
      <MaskedDiv maskType="type-4" className="my-4">
        <video
          className="cursor-pointer transition-all duration-300 hover:scale-105"
          autoPlay
          loop
          muted
        >
          <source
            src="https://videos.pexels.com/video-files/7794285/7794285-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
      </MaskedDiv>
      <MaskedDiv maskType="type-2" className="my-4">
        <video
          className="cursor-pointer transition-all duration-300 hover:scale-105"
          autoPlay
          loop
          muted
        >
          <source
            src="https://videos.pexels.com/video-files/33260736/14170113_1920_1080_30fps.mp4"
            type="video/mp4"
          />
        </video>
      </MaskedDiv> */}
      <ThemeToggleButton
        variant="gif"
        url="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWt1cnk0dXgzY2cxbmlnZXplM3RuMGlycWtrcXJrMDQwZXNlemQ3YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/1Ii6E3Von004GlUY25/giphy.gif"
      />
      <ThemeToggleButton
        variant="gif"
        url="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbTQ4OW02ZjVxa2RwbjB6YXQ4YWYxc3Uwb3JvdGdsdjM1djZ5b3A3YSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/7TJXK0wFlYVeJYk3yH/giphy.gif"
      />
      <ThemeToggleButton
        variant="gif"
        url="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbzN0dG5iczEwMGE5N3Ric2twczdkOTBjNTg5Nmw4eXhudTBmNWd1dCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/dTTGr8dAYep2uZsj0h/giphy.gif"
      />
    </div>
  );
};

export default page;
