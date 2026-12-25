"use client";

import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { Icon } from "@iconify/react";
import NextLink from "next/link";
import { TouchEvent, useEffect, useRef, useState } from "react";

export interface CarouselImage {
  id: number;
  src: string;
  title: string;
  des: string;
  href: string;
}

interface CarouselProps {
  images: CarouselImage[];
}

const SLIDE_INTERVAL = 3500;
const SWIPE_DISTANCE = 50;

export default function Carousel({ images }: Readonly<CarouselProps>) {
  const [position, setPosition] = useState(0);
  const touchStart = useRef(0);
  // The list can get shorter while the page is open
  const index = position % images.length;

  const move = (step: number) =>
    setPosition((index + step + images.length) % images.length);

  // Starts over after every change, so a slide always stays its full time
  useEffect(() => {
    const timer = setTimeout(() => move(1), SLIDE_INTERVAL);

    return () => clearTimeout(timer);
  }, [index, images.length]);

  const handleTouchEnd = (event: TouchEvent) => {
    const distance = touchStart.current - event.changedTouches[0].clientX;

    if (Math.abs(distance) > SWIPE_DISTANCE) move(Math.sign(distance));
  };

  return (
    <div
      className="relative h-[40vh] w-full overflow-hidden sm:h-[75vh]"
      onTouchEnd={handleTouchEnd}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
    >
      {images.map((image, i) => (
        <div
          key={image.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full transition-transform duration-700 ease-in-out ${
            i === index ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <Image
            removeWrapper
            alt={image.title}
            className="h-full w-full rounded-none object-cover"
            src={image.src}
          />
          <NextLink
            className="absolute bottom-10 left-10 z-10 hidden rounded-xl bg-white/50 p-4 text-black backdrop-blur-md sm:block"
            href={image.href}
            tabIndex={i === index ? 0 : -1}
          >
            <h2 className="text-xl font-bold">{image.title}</h2>
            <p className="text-sm">{image.des}</p>
          </NextLink>
        </div>
      ))}

      {images.length > 1 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-6">
          <Button
            isIconOnly
            aria-label="Ảnh trước"
            className="pointer-events-auto bg-white/30 hover:bg-white/50"
            variant="light"
            onPress={() => move(-1)}
          >
            <Icon icon="mdi:chevron-left" width={30} />
          </Button>
          <Button
            isIconOnly
            aria-label="Ảnh sau"
            className="pointer-events-auto bg-white/30 hover:bg-white/50"
            variant="light"
            onPress={() => move(1)}
          >
            <Icon icon="mdi:chevron-right" width={30} />
          </Button>
        </div>
      )}
    </div>
  );
}
