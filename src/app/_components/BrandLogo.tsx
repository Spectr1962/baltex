interface BrandLogoProps {
    size?: "sm" | "md";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
    const iconSize = size === "sm" ? "h-7 w-7" : "h-8 w-8";
    const textSize = size === "sm" ? "text-lg" : "text-xl";

    return (
        <span className="inline-flex items-center gap-2.5 select-none">
            <svg
                xmlns="http://w3.org"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className={`${iconSize} shrink-0 drop-shadow-[0_3px_8px_rgba(0,112,243,0.25)]`}
            >
                <defs>
                    <linearGradient
                        id="baltexBrandShield"
                        x1="8"
                        y1="6"
                        x2="56"
                        y2="58"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop offset="0%" stopColor="#1e3a8a" />
                        <stop offset="100%" stopColor="#0070f3" />
                    </linearGradient>
                </defs>
                <path
                    d="M32 4C22.5 8.5 14 10.5 9 11.5V30.5C9 45.2 18.8 55.6 32 60C45.2 55.6 55 45.2 55 30.5V11.5C50 10.5 41.5 8.5 32 4Z"
                    fill="url(#baltexBrandShield)"
                />
                <path
                    d="M23 18H41V23.5H29V28.5H35.5C40.2 28.5 43.5 31.3 43.5 35.8C43.5 40.5 40.1 43.5 35.2 43.5H23V18ZM29 33.5V38.5H34.6C36.7 38.5 38 37.5 38 36C38 34.4 36.7 33.5 34.6 33.5H29Z"
                    fill="#FFFFFF"
                />
            </svg>

            <span className={`${textSize} font-black tracking-tight text-[#1e3a8a]`}>
                БАЛТЭКС<span className="text-[#0070f3]">.</span>
            </span>
        </span>
    );
}
