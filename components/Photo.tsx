import Image from "next/image"

import { DrawRing } from "@/components/motion/DrawRing"

const Photo = () => {
  return (
    <div className="relative w-[128px] h-[128px] sm:w-[260px] sm:h-[260px] xl:w-[400px] xl:h-[400px]">
      <div className="absolute inset-[1%] rounded-full overflow-hidden">
        <Image
          src="/assets/photo.png"
          priority
          quality={80}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 640px) 260px, 128px"
          alt="Portrait of Joren Bagadiong"
          className="object-cover"
        />
      </div>
      <DrawRing
        size={512}
        className="absolute inset-0 w-full h-full text-accent"
      />
    </div>
  )
}

export default Photo
