"use client";

import { Image } from "@heroui/react";
import { useEffect, useState } from "react";

type PosterImageProps = React.ComponentProps<typeof Image>;

const FALLBACK_SRC = "/placeholder.svg";

function PosterImage({ src, ...props }: PosterImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <Image
      {...props}
      as="img"
      src={currentSrc || FALLBACK_SRC}
      onError={() => setCurrentSrc(FALLBACK_SRC)}
    />
  );
}

export { PosterImage };
