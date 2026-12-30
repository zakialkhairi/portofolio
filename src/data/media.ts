import type { StaticImageData } from "next/image";
import ccnaItn from "@/images/certificates/ccna-itn.svg";
import ccnaSrwe from "@/images/certificates/ccna-srwe.svg";
import redhatRh104 from "@/images/certificates/redhat-rh104.svg";
import applytics from "@/images/projects/applytics.svg";
import esp32SolarBms from "@/images/projects/esp32-solar-bms.svg";
import finproKemjar from "@/images/projects/finpro-kemjar.svg";
import lintara from "@/images/projects/lintara.svg";
import multimodalRoute from "@/images/projects/multimodal-route.svg";

/** A missing key is fine: the explorer then shows the file icon. How to swap: src/images/README.md */
type ImageMap = Record<string, StaticImageData | undefined>;

/** Keyed by project slug. */
export const PROJECT_IMAGES: ImageMap = {
  lintara,
  "finpro-kemjar": finproKemjar,
  "esp32-smart-solar-tracker": esp32SolarBms,
  "multimodal-accessibility-route": multimodalRoute,
  applytics,
};

/** Keyed by certification id. */
export const CERTIFICATE_IMAGES: ImageMap = {
  "ccna-srwe": ccnaSrwe,
  "ccna-itn": ccnaItn,
  "redhat-rh104": redhatRh104,
};
