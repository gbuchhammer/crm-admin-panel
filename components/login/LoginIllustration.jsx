export default function LoginIllustration({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Halo circular de fondo */}
      <circle cx="860" cy="330" r="330" fill="rgba(255,255,255,0.05)" />
      <circle cx="860" cy="330" r="330" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

      {/* Nubes */}
      <g fill="rgba(255,255,255,0.14)">
        <ellipse cx="700" cy="150" rx="90" ry="34" />
        <ellipse cx="760" cy="132" rx="60" ry="26" />
        <ellipse cx="1000" cy="360" rx="70" ry="26" />
        <ellipse cx="1055" cy="345" rx="45" ry="20" />
      </g>

      {/* Avioncito de papel */}
      <g transform="translate(945,90) rotate(18)">
        <path d="M0 0 L96 34 L0 68 L18 34 Z" fill="#20B39C" />
        <path d="M0 0 L46 34 L18 34 Z" fill="#17997F" />
      </g>

      {/* Teléfono derecho (parcialmente cortado) */}
      <g transform="translate(1080,150)">
        <rect x="0" y="0" width="150" height="300" rx="26" fill="#2B2140" />
        <rect x="8" y="10" width="134" height="280" rx="18" fill="#DCD3EE" />
        <circle cx="75" cy="70" r="26" fill="#7A4FA0" />
        <rect x="30" y="112" width="90" height="10" rx="5" fill="#B7A7D6" />
        <rect x="30" y="132" width="60" height="10" rx="5" fill="#C9BDE2" />
      </g>
      <g fill="#D8B98C">
        <circle cx="1070" cy="230" r="16" />
        <circle cx="1070" cy="268" r="16" />
        <circle cx="1070" cy="306" r="16" />
      </g>

      {/* Silueta de la ciudad */}
      <g fill="rgba(30,10,50,0.35)">
        <rect x="0" y="560" width="70" height="140" />
        <rect x="80" y="520" width="55" height="180" />
        <rect x="145" y="580" width="40" height="120" />
        <rect x="195" y="500" width="65" height="200" />
        <rect x="270" y="545" width="50" height="155" />
        <rect x="330" y="470" width="70" height="230" />
        <rect x="410" y="555" width="45" height="145" />
        <rect x="465" y="510" width="60" height="190" />
        <rect x="535" y="565" width="50" height="135" />
        <rect x="595" y="480" width="75" height="220" />
        <rect x="680" y="540" width="55" height="160" />
        <rect x="745" y="500" width="65" height="200" />
        <rect x="820" y="570" width="45" height="130" />
        <rect x="875" y="525" width="60" height="175" />
        <rect x="945" y="490" width="70" height="210" />
        <rect x="1025" y="555" width="50" height="145" />
        <rect x="1085" y="510" width="60" height="190" />
        <rect x="1155" y="545" width="45" height="155" />
      </g>

      {/* Brazo sosteniendo el teléfono */}
      <g>
        <path
          d="M560 700 C555 610 560 540 610 500 C630 484 655 480 668 494 C680 507 672 528 655 540 C700 520 730 470 760 450 C778 438 800 442 806 460 C812 478 796 496 776 508 C736 534 700 560 690 610 C684 640 686 670 690 700 Z"
          fill="#E7C6A0"
        />
        <g fill="#D8B98C">
          <circle cx="778" cy="460" r="15" />
          <circle cx="792" cy="486" r="15" />
          <circle cx="800" cy="514" r="15" />
        </g>
      </g>

      {/* Teléfono principal */}
      <g transform="translate(640,330) rotate(-8)">
        <rect x="0" y="0" width="200" height="360" rx="30" fill="#241C3D" />
        <rect x="10" y="12" width="180" height="336" rx="20" fill="#E4DBF5" />
        <circle cx="100" cy="90" r="34" fill="#7A4FA0" />
        <path d="M60 150 a40 34 0 0 1 80 0 Z" fill="#8C5DB2" />
        <rect x="40" y="200" width="120" height="10" rx="5" fill="#B7A7D6" />
        <rect x="40" y="222" width="90" height="10" rx="5" fill="#C9BDE2" />
        <rect x="40" y="244" width="100" height="10" rx="5" fill="#C9BDE2" />
      </g>
    </svg>
  );
}
