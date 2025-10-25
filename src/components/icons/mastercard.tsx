import { SVGProps } from "react";

export function MastercardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" role="img" aria-labelledby="pi-mastercard">
        <title id="pi-mastercard">Mastercard</title>
        <g fill="#EB001B">
            <path d="M35,0H3C1.3,0,0,1.3,0,3v18c0,1.7,1.4,3,3,3h32c1.7,0,3-1.3,3-3V3C38,1.3,36.6,0,35,0z"/>
        </g>
        <g fill="#F79E1B">
            <circle cx="15" cy="12" r="7"/>
            <circle cx="23" cy="12" r="7"/>
            <path d="M23,12c0,3.9-3.1,7-7,7s-7-3.1-7-7s3.1-7,7-7S23,8.1,23,12z" fill="#FF5F00"/>
        </g>
    </svg>
  );
}
