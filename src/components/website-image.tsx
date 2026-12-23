import Image, { type ImageProps } from "next/image";
export function WebsiteImage(props:ImageProps){
  // Selected private-library assets are delivered only via our publication-checked route.
  const selected=typeof props.src==="string"&&(props.src.startsWith("/api/site-image/")||props.src.startsWith("/api/content-image/"));
  return <Image {...props} alt={props.alt} unoptimized={selected||props.unoptimized}/>;
}
