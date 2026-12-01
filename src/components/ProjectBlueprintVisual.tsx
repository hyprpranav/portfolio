import React from 'react';

interface ProjectBlueprintProps {
  projectId: string;
  category: string;
  title: string;
}

export const ProjectBlueprintVisual: React.FC<ProjectBlueprintProps> = ({
  projectId,
  category,
  title,
}) => {
  const renderVisualContent = () => {
    switch (projectId) {
      case 'neoguard':
        return (
          <svg className="w-full h-full p-5" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="16" width="368" height="208" rx="10" stroke="#1d5230" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="32" y="42" fill="#c4f83e" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
              LAB_SPEC // NEOGUARD_CORE
            </text>

            <rect x="34" y="66" width="90" height="52" rx="6" fill="#07140c" stroke="#c4f83e" strokeWidth="1.5" />
            <text x="44" y="88" fill="#f4f9f5" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">MAX30102</text>
            <text x="44" y="104" fill="#9fc1a9" fontSize="9" fontFamily="Inter">SpO2 / Pulse</text>

            <rect x="34" y="134" width="90" height="52" rx="6" fill="#07140c" stroke="#22c55e" strokeWidth="1.5" />
            <text x="44" y="156" fill="#f4f9f5" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">TEMP_SENS</text>
            <text x="44" y="172" fill="#9fc1a9" fontSize="9" fontFamily="Inter">Skin Thermal</text>

            <path d="M124 92H158V120H180" stroke="#c4f83e" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M124 160H158V120H180" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="3 3" />

            <rect x="180" y="84" width="104" height="72" rx="8" fill="#0e2818" stroke="#c4f83e" strokeWidth="2" />
            <text x="195" y="111" fill="#f4f9f5" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">ESP32 MCU</text>
            <text x="195" y="127" fill="#c4f83e" fontSize="9" fontFamily="JetBrains Mono">Dual-Core RTOS</text>
            <text x="195" y="142" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono">PID Thermal Loop</text>

            <path d="M284 120H306" stroke="#c4f83e" strokeWidth="1.5" />
            <rect x="306" y="94" width="66" height="52" rx="6" fill="#07140c" stroke="#a3e635" strokeWidth="1.5" />
            <text x="314" y="117" fill="#ecfccb" fontSize="9" fontFamily="JetBrains Mono" fontWeight="600">WARMING</text>
            <text x="314" y="132" fill="#9fc1a9" fontSize="8" fontFamily="Inter">Closed-Loop</text>

            <circle cx="368" cy="34" r="3.5" fill="#c4f83e" />
            <text x="235" y="210" fill="#749e82" fontSize="9" fontFamily="JetBrains Mono">STATUS: TELEMETRY_ACTIVE</text>
          </svg>
        );

      case 'sentinel':
        return (
          <svg className="w-full h-full p-5" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="16" width="368" height="208" rx="10" stroke="#1d5230" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="32" y="42" fill="#c4f83e" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
              DOSIMETER // COLORIMETRIC_SPECTRA
            </text>

            <circle cx="94" cy="124" r="46" stroke="#c4f83e" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="94" cy="124" r="31" fill="#0e2818" stroke="#c4f83e" strokeWidth="1.5" />
            <text x="69" y="128" fill="#f4f9f5" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">H₂S FILM</text>

            <path d="M148 124H204" stroke="#22c55e" strokeWidth="2" />
            <text x="148" y="112" fill="#9fc1a9" fontSize="9" fontFamily="JetBrains Mono">ΔE Chromatic</text>

            <rect x="212" y="84" width="152" height="80" rx="8" fill="#07140c" stroke="#22c55e" strokeWidth="1.5" />
            <text x="226" y="109" fill="#f4f9f5" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">OPTICAL ANALYSIS</text>
            <text x="226" y="126" fill="#9fc1a9" fontSize="9" fontFamily="Inter">Concentration Curve</text>
            <text x="226" y="145" fill="#c4f83e" fontSize="9" fontFamily="JetBrains Mono">CALIBRATED: 0–100 PPM</text>
          </svg>
        );

      case 'smart-bms':
        return (
          <svg className="w-full h-full p-5" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="16" width="368" height="208" rx="10" stroke="#1d5230" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="32" y="42" fill="#c4f83e" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
              EV_LAB // ACTIVE_ISOLATION_LOOP
            </text>

            {['Measure', 'Calc', 'Compare', 'Isolate', 'Run'].map((step, idx) => (
              <g key={step} transform={`translate(${32 + idx * 68}, 88)`}>
                <rect
                  width="60"
                  height="52"
                  rx="6"
                  fill={step === 'Isolate' ? '#3f121d' : step === 'Run' ? '#0e2818' : '#07140c'}
                  stroke={step === 'Isolate' ? '#fb7185' : step === 'Run' ? '#c4f83e' : '#355843'}
                  strokeWidth="1.5"
                />
                <text x="8" y="25" fill="#f4f9f5" fontSize="9" fontFamily="JetBrains Mono" fontWeight="600">
                  {step}
                </text>
                <text x="8" y="40" fill="#9fc1a9" fontSize="7" fontFamily="JetBrains Mono">
                  0{idx + 1}
                </text>
                {idx < 4 && <path d="M60 26H68" stroke="#749e82" strokeWidth="1.5" />}
              </g>
            ))}

            <text x="32" y="178" fill="#c5dccb" fontSize="9.5" fontFamily="JetBrains Mono">
              ESR ESTIMATION: Instantaneous Voltage Sag
            </text>
            <text x="32" y="198" fill="#c4f83e" fontSize="9" fontFamily="JetBrains Mono">
              BYPASS: Solid-State MOSFET Matrix
            </text>
          </svg>
        );

      case 'smart-railway-safety':
        return (
          <svg className="w-full h-full p-5" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="16" width="368" height="208" rx="10" stroke="#1d5230" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="32" y="42" fill="#c4f83e" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
              EDGE_SAFETY // PLATFORM_ZONE
            </text>

            <line x1="36" y1="132" x2="364" y2="132" stroke="#c4f83e" strokeWidth="3" strokeDasharray="8 4" />
            <text x="36" y="121" fill="#c4f83e" fontSize="9" fontFamily="JetBrains Mono">
              PLATFORM DEMARCATION BOUNDARY
            </text>

            <rect x="36" y="146" width="328" height="46" fill="#07140c" rx="4" stroke="#1d5230" />
            <line x1="48" y1="161" x2="352" y2="161" stroke="#4e785d" strokeWidth="2" />
            <line x1="48" y1="176" x2="352" y2="176" stroke="#4e785d" strokeWidth="2" />
            <text x="155" y="172" fill="#9fc1a9" fontSize="9" fontFamily="JetBrains Mono">
              RAIL TRACK ZONE
            </text>

            <circle cx="104" cy="84" r="15" fill="#0e2818" stroke="#c4f83e" strokeWidth="1.5" />
            <text x="95" y="88" fill="#f4f9f5" fontSize="9" fontFamily="JetBrains Mono">PIR</text>
            <path d="M104 99V126" stroke="#c4f83e" strokeWidth="1.5" strokeDasharray="2 2" />

            <circle cx="286" cy="84" r="15" fill="#0e2818" stroke="#22c55e" strokeWidth="1.5" />
            <text x="275" y="88" fill="#f4f9f5" fontSize="8" fontFamily="JetBrains Mono">USNC</text>
            <path d="M286 99V126" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="2 2" />
          </svg>
        );

      case 'hfss-antenna':
        return (
          <svg className="w-full h-full p-5" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="16" width="368" height="208" rx="10" stroke="#1d5230" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="32" y="42" fill="#c4f83e" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
              HFSS // 5.8 GHz PATCH_ANTENNA
            </text>

            <rect x="52" y="72" width="166" height="122" rx="4" fill="#07140c" stroke="#355843" strokeWidth="1.5" />
            <text x="64" y="91" fill="#9fc1a9" fontSize="8.5" fontFamily="JetBrains Mono">FR-4 (εr = 4.4)</text>

            <rect x="80" y="98" width="110" height="70" fill="#0e2818" stroke="#c4f83e" strokeWidth="1.5" />
            <text x="96" y="135" fill="#f4f9f5" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="bold">PATCH (W × L)</text>

            <path d="M135 168V194" stroke="#c4f83e" strokeWidth="4" />
            <text x="144" y="188" fill="#c4f83e" fontSize="8" fontFamily="JetBrains Mono">50Ω Feed</text>

            <rect x="236" y="72" width="130" height="122" rx="4" fill="#07140c" stroke="#1d5230" strokeWidth="1.5" />
            <path d="M248 100Q280 102 301 168Q322 102 354 100" stroke="#c4f83e" strokeWidth="2.2" fill="none" />
            <text x="248" y="90" fill="#9fc1a9" fontSize="8" fontFamily="JetBrains Mono">S11 Resonance</text>
            <text x="266" y="184" fill="#22c55e" fontSize="8" fontFamily="JetBrains Mono">5.8 GHz &lt; -20 dB</text>
          </svg>
        );

      default:
        return (
          <svg className="w-full h-full p-5" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="16" width="368" height="208" rx="10" stroke="#1d5230" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="32" y="42" fill="#c4f83e" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
              LAB_SPEC // {category.toUpperCase().replace(/\s+/g, '_')}
            </text>

            <circle cx="80" cy="120" r="26" fill="#07140c" stroke="#c4f83e" strokeWidth="1.5" />
            <text x="64" y="124" fill="#f4f9f5" fontSize="9" fontFamily="JetBrains Mono" fontWeight="600">INPUT</text>

            <path d="M106 120H148" stroke="#c4f83e" strokeWidth="1.5" />

            <rect x="148" y="94" width="104" height="52" rx="8" fill="#0e2818" stroke="#c4f83e" strokeWidth="1.5" />
            <text x="166" y="117" fill="#f4f9f5" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="bold">PROCESS</text>
            <text x="176" y="132" fill="#c4f83e" fontSize="8" fontFamily="JetBrains Mono">SYSTEM</text>

            <path d="M252 120H294" stroke="#22c55e" strokeWidth="1.5" />

            <circle cx="320" cy="120" r="26" fill="#07140c" stroke="#22c55e" strokeWidth="1.5" />
            <text x="301" y="124" fill="#f4f9f5" fontSize="9" fontFamily="JetBrains Mono" fontWeight="600">OUTPUT</text>

            <text x="32" y="198" fill="#749e82" fontSize="9" fontFamily="JetBrains Mono">
              REF: {title.slice(0, 38)}
            </text>
          </svg>
        );
    }
  };

  return (
    <div className="w-full h-full bg-[#051009] flex items-center justify-center relative overflow-hidden select-none">
      <div className="absolute inset-0 bg-canopy-grid opacity-80" />
      <div className="relative w-full h-full z-10">{renderVisualContent()}</div>
    </div>
  );
};
