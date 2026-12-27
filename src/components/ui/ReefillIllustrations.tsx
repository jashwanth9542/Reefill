interface IllustrationProps {
  className?: string;
}

/**
 * Custom architectural line-and-fill SVG illustration representing
 * Reefill Food Delivery from kitchen pass to doorstep handoff.
 */
export function DeliveryRouteIllustration({
  className = "",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      <rect width="360" height="112" rx="6" fill="#FAF3E8" />
      <rect
        x="0.5"
        y="0.5"
        width="359"
        height="111"
        rx="5.5"
        stroke="#55220F"
        strokeOpacity="0.14"
      />

      {/* Station 1: Kitchen Pass */}
      <g transform="translate(22 26)">
        <rect
          x="0"
          y="10"
          width="68"
          height="52"
          rx="4"
          fill="#FFFFFF"
          stroke="#55220F"
          strokeWidth="1.5"
        />
        <path
          d="M-4 14L34 2L72 14"
          stroke="#71320F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="14" y="26" width="40" height="22" rx="2" fill="#FDF1DE" />
        <rect
          x="24"
          y="30"
          width="20"
          height="16"
          rx="2"
          fill="#B08A3F"
          stroke="#55220F"
          strokeWidth="1.2"
        />
        <path
          d="M29 30C29 27 39 27 39 30"
          stroke="#55220F"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Dotted Route Arc 1 -> 2 */}
      <path
        d="M98 56C116 40 132 40 148 56"
        stroke="#B08A3F"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Station 2: Local Rider */}
      <g transform="translate(152 28)">
        <circle
          cx="14"
          cy="48"
          r="10"
          fill="#FFFFFF"
          stroke="#55220F"
          strokeWidth="1.75"
        />
        <circle
          cx="56"
          cy="48"
          r="10"
          fill="#FFFFFF"
          stroke="#55220F"
          strokeWidth="1.75"
        />
        <path
          d="M14 48H35L45 30H54L56 48"
          stroke="#55220F"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="4"
          y="22"
          width="22"
          height="20"
          rx="3"
          fill="#55220F"
          stroke="#55220F"
          strokeWidth="1.5"
        />
        <rect x="9" y="27" width="12" height="4" rx="1" fill="#E2C17A" />
        <circle
          cx="38"
          cy="14"
          r="6"
          fill="#B08A3F"
          stroke="#55220F"
          strokeWidth="1.5"
        />
      </g>

      {/* Dotted Route Arc 2 -> 3 */}
      <path
        d="M224 56C240 40 256 40 272 56"
        stroke="#B08A3F"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Station 3: Home Doorstep */}
      <g transform="translate(278 24)">
        <path
          d="M4 28L32 8L60 28V64H4V28Z"
          fill="#FFFFFF"
          stroke="#55220F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect
          x="22"
          y="36"
          width="20"
          height="28"
          rx="2"
          fill="#FDF1DE"
          stroke="#71320F"
          strokeWidth="1.5"
        />
        <circle cx="38" cy="50" r="1.75" fill="#B08A3F" />
      </g>
    </svg>
  );
}

/**
 * Custom branded illustration for Reefill Self-Collect counter pickup:
 * printed menu ticket + sealed twine parcel + restaurant pickup bar.
 */
export function SelfCollectCounterIllustration({
  className = "",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      <rect width="360" height="112" rx="6" fill="#FDF1DE" />
      <rect
        x="0.5"
        y="0.5"
        width="359"
        height="111"
        rx="5.5"
        stroke="#55220F"
        strokeOpacity="0.16"
      />

      {/* Counter top surface */}
      <rect x="24" y="76" width="312" height="14" rx="2" fill="#55220F" />
      <rect x="34" y="90" width="292" height="8" rx="1" fill="#71320F" />

      {/* Printed menu card ledger left */}
      <g transform="translate(46 24)">
        <rect
          x="0"
          y="4"
          width="54"
          height="48"
          rx="3"
          fill="#FFFFFF"
          stroke="#55220F"
          strokeWidth="1.5"
        />
        <rect x="8" y="13" width="28" height="4" rx="1" fill="#B08A3F" />
        <rect
          x="8"
          y="23"
          width="38"
          height="3"
          rx="1"
          fill="#71320F"
          fillOpacity="0.45"
        />
        <rect
          x="8"
          y="31"
          width="32"
          height="3"
          rx="1"
          fill="#71320F"
          fillOpacity="0.45"
        />
        <rect
          x="8"
          y="39"
          width="36"
          height="3"
          rx="1"
          fill="#71320F"
          fillOpacity="0.45"
        />
      </g>

      {/* Connector badge */}
      <path
        d="M112 52H144"
        stroke="#B08A3F"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Sealed kraft Self-Collect parcel center */}
      <g transform="translate(152 22)">
        <path
          d="M18 14C18 6 38 6 38 14"
          stroke="#55220F"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="4"
          y="14"
          width="48"
          height="40"
          rx="3"
          fill="#B08A3F"
          stroke="#55220F"
          strokeWidth="1.6"
        />
        <rect x="14" y="25" width="28" height="16" rx="2" fill="#FDF1DE" />
        <path
          d="M22 33L26 37L34 29"
          stroke="#55220F"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Connector right */}
      <path
        d="M216 52H248"
        stroke="#B08A3F"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Order Pickup Counter Bell & Cup right */}
      <g transform="translate(258 30)">
        <path
          d="M6 40C6 25 44 25 44 40H6Z"
          fill="#FFFFFF"
          stroke="#55220F"
          strokeWidth="1.5"
        />
        <circle
          cx="25"
          cy="23"
          r="3"
          fill="#B08A3F"
          stroke="#55220F"
          strokeWidth="1.4"
        />
        <rect x="4" y="40" width="42" height="6" rx="2" fill="#71320F" />
      </g>
    </svg>
  );
}

/**
 * Custom branded illustration representing Integrated Restaurant POS
 * unifying Delivery, Self-Collect, and exact menu ledger sync.
 */
export function RestaurantPosIllustration({
  className = "",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      <rect width="360" height="112" rx="6" fill="#55220F" />
      <rect
        x="0.5"
        y="0.5"
        width="359"
        height="111"
        rx="5.5"
        stroke="#E2C17A"
        strokeOpacity="0.32"
      />

      {/* Delivery ticket left */}
      <g transform="translate(26 26)">
        <rect
          x="0"
          y="0"
          width="74"
          height="60"
          rx="4"
          fill="#3D1708"
          stroke="#E2C17A"
          strokeOpacity="0.45"
        />
        <rect x="10" y="12" width="32" height="5" rx="1.5" fill="#E2C17A" />
        <rect
          x="10"
          y="25"
          width="54"
          height="4"
          rx="1"
          fill="#FDF1DE"
          fillOpacity="0.7"
        />
        <rect
          x="10"
          y="35"
          width="44"
          height="4"
          rx="1"
          fill="#FDF1DE"
          fillOpacity="0.45"
        />
        <rect x="10" y="45" width="26" height="5" rx="1" fill="#B08A3F" />
      </g>

      {/* Center Sync Arrow Left -> Terminal */}
      <path
        d="M106 56H126"
        stroke="#E2C17A"
        strokeWidth="2"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />

      {/* Central POS Screen */}
      <g transform="translate(130 16)">
        <rect
          x="0"
          y="0"
          width="100"
          height="66"
          rx="5"
          fill="#FFFFFF"
          stroke="#E2C17A"
          strokeWidth="2"
        />
        <rect x="10" y="10" width="44" height="6" rx="1.5" fill="#55220F" />
        <rect x="62" y="10" width="28" height="6" rx="1.5" fill="#B08A3F" />
        <rect x="10" y="24" width="80" height="12" rx="2" fill="#FDF1DE" />
        <rect x="16" y="28" width="38" height="4" rx="1" fill="#71320F" />
        <rect x="66" y="28" width="18" height="4" rx="1" fill="#55220F" />
        <rect x="10" y="42" width="80" height="12" rx="2" fill="#FAF3E8" />
        <rect x="16" y="46" width="46" height="4" rx="1" fill="#71320F" />
        <rect x="66" y="46" width="18" height="4" rx="1" fill="#B08A3F" />
        {/* Stand */}
        <path d="M44 66H56L62 80H38L44 66Z" fill="#E2C17A" />
      </g>

      {/* Sync Arrow Terminal -> Self-Collect Right */}
      <path
        d="M234 56H254"
        stroke="#E2C17A"
        strokeWidth="2"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />

      {/* Exact Menu Margin Ledger right */}
      <g transform="translate(260 26)">
        <rect
          x="0"
          y="0"
          width="74"
          height="60"
          rx="4"
          fill="#3D1708"
          stroke="#E2C17A"
          strokeOpacity="0.45"
        />
        <rect x="10" y="12" width="48" height="6" rx="1.5" fill="#FDF1DE" />
        <circle cx="24" cy="39" r="11" fill="#B08A3F" />
        <path
          d="M19 39L22.5 42.5L29.5 35.5"
          stroke="#3D1708"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="42" y="34" width="22" height="4" rx="1" fill="#E2C17A" />
        <rect
          x="42"
          y="42"
          width="16"
          height="3"
          rx="1"
          fill="#FDF1DE"
          fillOpacity="0.7"
        />
      </g>
    </svg>
  );
}
