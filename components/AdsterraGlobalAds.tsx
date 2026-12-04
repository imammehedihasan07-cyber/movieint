"use client";

import Script from "next/script";

export default function AdsterraGlobalAds() {
  return (
    <>
      <Script
        id="adsterra-popunder-movieint"
        strategy="afterInteractive"
        data-cfasync="false"
        src="https://aarems.org/1/2dcb205603d06046c3a02aaf020b98c9"
      />
      <Script
        id="adsterra-social-bar-movieint"
        strategy="afterInteractive"
        data-cfasync="false"
        src="https://bancadeltempoidea.org/14/5059d0d1f474433eca2a5a76c255dbec"
      />
    </>
  );
}
