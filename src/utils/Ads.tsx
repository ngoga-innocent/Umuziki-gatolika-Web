import { useEffect } from "react";

interface AdBannerProps {
  adSlot: string; // your ad unit ID
  style?: React.CSSProperties;
}

export default function AdBanner({ adSlot, style }: AdBannerProps) {
  useEffect(() => {
    // Check if the script is already loaded
    if (!(window as any).adsbygoogle) {
      const script = document.createElement("script");
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7686783138491855";
      script.async = true;
      script.crossOrigin = "anonymous";
      document.body.appendChild(script);
    }

    // Push the ad
    try {
      (window as any).adsbygoogle = (window as any).adsbygoogle || [];
      (window as any).adsbygoogle.push({});
    } catch (e) {
      console.error("Adsense error:", e);
    }
  }, []);

  return (
    <ins className="adsbygoogle"
         style={{ display: "block", ...(style || {}) }}
         data-ad-client="ca-pub-7686783138491855"
         data-ad-slot={adSlot}
         data-ad-format="auto"
         data-full-width-responsive="true">
    </ins>
  );
}
