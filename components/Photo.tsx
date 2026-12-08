import Image from "next/image"

/** Portrait in a tall rounded frame. */
const Photo = () => (
  <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-[28px] bg-black/5 lg:mx-0">
    <Image
      src="/assets/photo.png"
      quality={80}
      fill
      sizes="(min-width: 960px) 360px, 90vw"
      alt="Portrait of Joren Bagadiong"
      className="object-cover object-top"
    />
  </div>
)

export default Photo
