import React from 'react';

export const getProblemVisual = (visualId: string | undefined) => {
  if (!visualId) return null;

  switch (visualId) {
    case 'c1-1':
      return <Chapter1Problem1Visual />;
    case 'c1-2':
      return <Chapter1Problem2Visual />;
    case 'c1-4':
      return <Chapter1Problem4Visual />;
    case 'c1-5':
      return <Chapter1Problem5Visual />;
    case 'c1-8':
      return <Chapter1Problem8Visual />;
    case 'c2-5':
      return <Chapter2Problem5Visual />;
    case 'c2-6':
      return <Chapter2Problem6Visual />;
    case 'c2-8':
      return <Chapter2Problem8Visual />;
    case 'c2-9':
      return <Chapter2Problem9Visual />;
    case 'c2-10':
      return <Chapter2Problem10Visual />;
    case 'c2-14':
      return <Chapter2Problem14Visual />;
    case 'c3-6':
      return <Chapter3Problem6Visual />;
    case 'c3-11':
      return <Chapter3Problem11Visual />;
    case 'c3-14':
      return <Chapter3Problem14Visual />;
    case 'c4-2':
      return <Chapter4Problem2Visual />;
    case 'c4-10':
      return <Chapter4Problem10Visual />;
    case 'c4-10b':
      return <Chapter4Problem10bVisual />;
    case 'c6-1':
      return <Chapter6Problem1Visual />;
    case 'c6-2':
      return <Chapter6Problem2Visual />;
    case 'c6-12':
      return <Chapter6Problem12Visual />;
    case 'c6-13':
      return <Chapter6Problem13Visual />;
    case 'c7-1':
      return <Chapter7Problem1Visual />;
    case 'c7-3':
      return <Chapter7Problem3Visual />;
    case 'c7-7':
      return <Chapter7Problem7Visual />;
    default:
      return null;
  }
};

const Chapter1Problem1Visual = () => {
  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 300 160" className="max-w-[300px]">
        {/* Top Row */}
        <rect x="60" y="10" width="50" height="60" fill="#F3F4F6" stroke="black" strokeWidth="2" />
        <rect x="125" y="10" width="50" height="60" fill="#F3F4F6" stroke="black" strokeWidth="2" />
        <rect x="190" y="10" width="50" height="60" fill="#F3F4F6" stroke="black" strokeWidth="2" />
        
        {/* Bottom Row */}
        <rect x="60" y="80" width="50" height="60" fill="#F3F4F6" stroke="black" strokeWidth="2" />
        <rect x="125" y="80" width="50" height="60" fill="#F3F4F6" stroke="black" strokeWidth="2" />
        <rect x="190" y="80" width="50" height="60" fill="#F3F4F6" stroke="black" strokeWidth="2" />
        
        {/* Minus Sign */}
        <line x1="10" y1="110" x2="40" y2="110" stroke="black" strokeWidth="3" />
        
        {/* Subtraction Line */}
        <line x1="10" y1="150" x2="250" y2="150" stroke="black" strokeWidth="3" />
      </svg>
    </div>
  );
};

const Chapter1Problem2Visual = () => {
  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 300 160" className="max-w-[300px]">
        {/* Top Row - 3 boxes */}
        <rect x="60" y="10" width="50" height="60" fill="#F3F4F6" stroke="#4B79A1" strokeWidth="2" />
        <rect x="125" y="10" width="50" height="60" fill="#F3F4F6" stroke="#4B79A1" strokeWidth="2" />
        <rect x="190" y="10" width="50" height="60" fill="#F3F4F6" stroke="#4B79A1" strokeWidth="2" />
        
        {/* Bottom Row - 2 boxes (aligned right) */}
        <rect x="125" y="80" width="50" height="60" fill="#F3F4F6" stroke="#4B79A1" strokeWidth="2" />
        <rect x="190" y="80" width="50" height="60" fill="#F3F4F6" stroke="#4B79A1" strokeWidth="2" />
        
        {/* Minus Sign */}
        <line x1="10" y1="110" x2="40" y2="110" stroke="#4B79A1" strokeWidth="3" />
        
        {/* Subtraction Line */}
        <line x1="10" y1="150" x2="250" y2="150" stroke="#4B79A1" strokeWidth="3" />
      </svg>
    </div>
  );
};

const Chapter1Problem4Visual = () => {
  const renderFigure = (n: number, xOffset: number) => {
    const size = 15;
    const spacing = 2;
    const cols = n;
    const rows = n + 1;
    const rects = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        rects.push(
          <rect
            key={`${n}-${r}-${c}`}
            x={xOffset + c * (size + spacing)}
            y={100 - (r + 1) * (size + spacing)}
            width={size}
            height={size}
            fill="white"
            stroke="black"
            strokeWidth="1"
          />
        );
      }
    }

    return (
      <g key={`fig-${n}`}>
        {rects}
        <text x={xOffset + (cols * (size + spacing)) / 2 - size/2} y={120} fontSize="14" fontWeight="bold">{n}</text>
      </g>
    );
  };

  return (
    <div className="flex justify-center bg-white p-4 rounded-lg w-full overflow-x-auto">
      <svg width="100%" height="auto" viewBox="0 0 450 140" className="min-w-[400px]">
        <text x="10" y="120" fontSize="14" fontWeight="bold">Figure:</text>
        {renderFigure(1, 70)}
        {renderFigure(2, 110)}
        {renderFigure(3, 170)}
        {renderFigure(4, 250)}
        {renderFigure(5, 350)}
      </svg>
    </div>
  );
};

const Chapter1Problem5Visual = () => {
  const renderCube = (x: number, y: number, size: number, key: string) => {
    const skew = size * 0.4;
    return (
      <g key={key}>
        {/* Right side (back to front for 3D) */}
        <path d={`M ${x + size} ${y} L ${x + size + skew} ${y - skew} L ${x + size + skew} ${y + size - skew} L ${x + size} ${y + size} Z`} fill="#FFC107" stroke="#795548" strokeWidth="0.5" />
        {/* Top side */}
        <path d={`M ${x} ${y} L ${x + skew} ${y - skew} L ${x + size + skew} ${y - skew} L ${x + size} ${y} Z`} fill="#FFE082" stroke="#795548" strokeWidth="0.5" />
        {/* Front side */}
        <rect x={x} y={y} width={size} height={size} fill="#FFD54F" stroke="#795548" strokeWidth="0.5" />
      </g>
    );
  };

  const renderFigure = (n: number, xOffset: number) => {
    const size = 16;
    const cubes = [];

    // Top row: (0 to n, 0)
    for (let i = 0; i <= n; i++) {
      cubes.push(renderCube(xOffset + i * size, 30, size, `top-${n}-${i}`));
    }

    // Vertical column: (n, 1 to n)
    for (let i = 1; i <= n; i++) {
      cubes.push(renderCube(xOffset + n * size, 30 + i * size, size, `mid-${n}-${i}`));
    }

    // Bottom row: (n to 2n, n)
    for (let i = 1; i <= n; i++) {
      cubes.push(renderCube(xOffset + (n + i) * size, 30 + n * size, size, `bot-${n}-${i}`));
    }

    return (
      <g key={`fig-${n}`}>
        {cubes}
        <text x={xOffset + size} y={30 + (n + 2) * size + 15} fontSize="12" fontWeight="bold">fig. {n}</text>
      </g>
    );
  };

  return (
    <div className="flex justify-center bg-white p-4 rounded-lg w-full overflow-x-auto">
      <svg width="100%" height="auto" viewBox="0 0 450 140" className="min-w-[450px]">
        {renderFigure(1, 20)}
        {renderFigure(2, 130)}
        {renderFigure(3, 280)}
      </svg>
    </div>
  );
};

const Chapter1Problem8Visual = () => {
  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 300 160" className="max-w-[300px]">
        {/* Top Row - 3 boxes */}
        <rect x="60" y="10" width="50" height="60" fill="#E5E7EB" stroke="#7DA2C4" strokeWidth="2" />
        <rect x="125" y="10" width="50" height="60" fill="#E5E7EB" stroke="#7DA2C4" strokeWidth="2" />
        <rect x="190" y="10" width="50" height="60" fill="#E5E7EB" stroke="#7DA2C4" strokeWidth="2" />
        
        {/* Bottom Row - 2 boxes (aligned right) */}
        <rect x="125" y="80" width="50" height="60" fill="#E5E7EB" stroke="#7DA2C4" strokeWidth="2" />
        <rect x="190" y="80" width="50" height="60" fill="#E5E7EB" stroke="#7DA2C4" strokeWidth="2" />
        
        {/* Minus Sign */}
        <line x1="10" y1="110" x2="40" y2="110" stroke="#7DA2C4" strokeWidth="3" />
        
        {/* Subtraction Line */}
        <line x1="10" y1="150" x2="250" y2="150" stroke="#7DA2C4" strokeWidth="3" />
      </svg>
    </div>
  );
};

const Chapter2Problem5Visual = () => {
  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 300 200" className="max-w-[400px]">
        {/* Universal Set Box */}
        <rect x="10" y="10" width="280" height="180" fill="none" stroke="black" strokeWidth="2" />
        
        {/* Shaded region A - B (A only) */}
        {/* Intersection points are at x=150, y=100 +/- sqrt(2000) approx 55.28 and 144.72 */}
        <path 
          d="M 150 55.28 A 60 60 0 1 0 150 144.72 A 60 60 0 0 1 150 55.28 Z" 
          fill="#A0A0A0" 
        />
        
        {/* Circle Outlines */}
        <circle cx="110" cy="100" r="60" fill="none" stroke="black" strokeWidth="2" />
        <circle cx="190" cy="100" r="60" fill="none" stroke="black" strokeWidth="2" />
        
        {/* Labels */}
        <text x="110" y="35" textAnchor="middle" fontSize="22" fontWeight="normal" fontFamily="Arial, sans-serif">A</text>
        <text x="190" y="35" textAnchor="middle" fontSize="22" fontWeight="normal" fontFamily="Arial, sans-serif">B</text>
      </svg>
    </div>
  );
};

const Chapter2Problem6Visual = () => {
  const renderMayan = (dots: number, bars: number, x: number, y: number) => {
    const elements = [];
    // Dots
    const dotRadius = 4;
    const dotSpacing = 12;
    const startX = x - ((dots - 1) * dotSpacing) / 2;
    for (let i = 0; i < dots; i++) {
      elements.push(<circle key={`dot-${i}`} cx={startX + i * dotSpacing} cy={y} r={dotRadius} fill="black" />);
    }
    // Bars
    const barWidth = 40;
    const barHeight = 6;
    const barSpacing = 10;
    for (let i = 0; i < bars; i++) {
      elements.push(<rect key={`bar-${i}`} x={x - barWidth / 2} y={y + 10 + i * barSpacing} width={barWidth} height={barHeight} fill="black" />);
    }
    return elements;
  };

  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full overflow-x-auto">
      <svg width="100%" height="auto" viewBox="0 0 400 180" className="min-w-[400px]">
        {/* Numeral 1 */}
        <g transform="translate(50, 20)">
          {renderMayan(2, 0, 0, 0)}
          <g transform="translate(0, 40)">{renderMayan(4, 1, 0, 0)}</g>
          <g transform="translate(0, 90)">{renderMayan(4, 3, 0, 0)}</g>
        </g>
        {/* Numeral 2 */}
        <g transform="translate(150, 20)">
          {renderMayan(1, 0, 0, 0)}
          <g transform="translate(0, 40)">{renderMayan(3, 3, 0, 0)}</g>
          <g transform="translate(0, 90)">{renderMayan(2, 3, 0, 0)}</g>
        </g>
        {/* Numeral 3 */}
        <g transform="translate(250, 20)">
          {renderMayan(2, 0, 0, 0)}
          <g transform="translate(0, 40)">{renderMayan(4, 0, 0, 0)}</g>
          <g transform="translate(0, 90)">{renderMayan(3, 1, 0, 0)}</g>
        </g>
        {/* Numeral 4 */}
        <g transform="translate(350, 20)">
          {renderMayan(2, 0, 0, 0)}
          <g transform="translate(0, 40)">{renderMayan(0, 2, 0, 0)}</g>
          <g transform="translate(0, 90)">{renderMayan(1, 0, 0, 0)}</g>
        </g>
      </svg>
    </div>
  );
};

const Chapter2Problem8Visual = () => {
  const renderVenn = (label: string, shadeType: string) => {
    let shading = null;
    if (shadeType === 'AUB') shading = <path d="M 40 50 A 30 30 0 1 1 80 50 A 30 30 0 1 1 40 50 Z" fill="#E5E7EB" />;
    if (shadeType === 'AnB') shading = <path d="M 60 30 A 30 30 0 0 1 60 70 A 30 30 0 0 1 60 30 Z" fill="#E5E7EB" />;
    
    return (
      <div className="flex flex-col items-center border border-gray-300 p-2 rounded">
        <svg width="120" height="100" viewBox="0 0 120 100">
          <rect x="5" y="5" width="110" height="90" fill="none" stroke="#4B79A1" strokeWidth="1" />
          <circle cx="45" cy="50" r="30" fill="none" stroke="#4B79A1" strokeWidth="1" />
          <circle cx="75" cy="50" r="30" fill="none" stroke="#4B79A1" strokeWidth="1" />
          <text x="35" y="35" fontSize="10">A</text>
          <text x="85" y="35" fontSize="10">B</text>
        </svg>
        <span className="mt-1 text-sm font-medium italic">{label}</span>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-white p-4 rounded-lg w-full">
      {renderVenn('A ∪ B', '')}
      {renderVenn('A ∩ B', '')}
      {renderVenn('Ā', '')}
      {renderVenn('Ā ∩ B̄', '')}
      {renderVenn('A − B', '')}
      {renderVenn('A − B̄', '')}
    </div>
  );
};

const Chapter2Problem9Visual = () => {
  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 300 200" className="max-w-[400px]">
        <rect x="10" y="10" width="280" height="180" fill="none" stroke="#4B79A1" strokeWidth="2" />
        <circle cx="110" cy="100" r="75" fill="none" stroke="#4B79A1" strokeWidth="2" />
        <circle cx="190" cy="100" r="75" fill="none" stroke="#4B79A1" strokeWidth="2" />
        <text x="60" y="40" fontSize="18" fontWeight="bold">A</text>
        <text x="240" y="40" fontSize="18" fontWeight="bold">B</text>
        
        {/* Shapes in A */}
        <rect x="70" y="50" width="40" height="20" fill="none" stroke="black" strokeWidth="1.5" />
        <path d="M 50 100 L 90 100 L 100 120 L 60 120 Z" fill="none" stroke="black" strokeWidth="1.5" />
        <path d="M 70 140 L 110 140 L 100 160 L 60 160 Z" fill="none" stroke="black" strokeWidth="1.5" />
        
        {/* Shape in Intersection */}
        <rect x="135" y="90" width="30" height="30" fill="none" stroke="black" strokeWidth="1.5" />
        
        {/* Shapes in B */}
        <path d="M 210 60 L 230 75 L 222 100 L 198 100 L 190 75 Z" fill="none" stroke="black" strokeWidth="1.5" />
        <path d="M 210 130 L 230 170 L 190 170 Z" fill="none" stroke="black" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

const Chapter2Problem10Visual = () => {
  return (
    <div className="flex justify-center bg-[#FDF6E3] p-6 rounded-lg w-full border border-[#D3C6AA]">
      <div className="grid grid-cols-2 gap-x-12 gap-y-4 font-serif text-2xl italic">
        <div>I = 1</div>
        <div>C = 100</div>
        <div>V = 5</div>
        <div>D = 500</div>
        <div>X = 10</div>
        <div>M = 1000</div>
        <div>L = 50</div>
      </div>
    </div>
  );
};

const Chapter2Problem14Visual = () => {
  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 300 300" className="max-w-[400px]">
        {/* Circles with semi-transparent colors */}
        <circle cx="100" cy="110" r="85" fill="rgba(100, 149, 237, 0.7)" stroke="black" strokeWidth="1" />
        <circle cx="200" cy="110" r="85" fill="rgba(144, 238, 144, 0.7)" stroke="black" strokeWidth="1" />
        <circle cx="150" cy="190" r="85" fill="rgba(255, 182, 193, 0.7)" stroke="black" strokeWidth="1" />
        
        {/* Labels - Serif, Italic */}
        <text x="90" y="70" textAnchor="middle" fontSize="18" fontFamily="Times New Roman, serif" fontStyle="italic">Math</text>
        <text x="210" y="70" textAnchor="middle" fontSize="18" fontFamily="Times New Roman, serif" fontStyle="italic">History</text>
        <text x="150" y="240" textAnchor="middle" fontSize="18" fontFamily="Times New Roman, serif" fontStyle="italic">Science</text>
        
        {/* Numbers - Serif */}
        <text x="90" y="115" textAnchor="middle" fontSize="20" fontFamily="Times New Roman, serif">18</text>
        <text x="210" y="115" textAnchor="middle" fontSize="20" fontFamily="Times New Roman, serif">19</text>
        <text x="150" y="275" textAnchor="middle" fontSize="20" fontFamily="Times New Roman, serif">6</text>
        
        {/* Intersections */}
        <text x="150" y="110" textAnchor="middle" fontSize="20" fontFamily="Times New Roman, serif">17</text>
        <text x="115" y="180" textAnchor="middle" fontSize="20" fontFamily="Times New Roman, serif">8</text>
        <text x="185" y="180" textAnchor="middle" fontSize="20" fontFamily="Times New Roman, serif">5</text>
        <text x="150" y="155" textAnchor="middle" fontSize="20" fontFamily="Times New Roman, serif">3</text>
        
        {/* Outside */}
        <text x="280" y="285" textAnchor="middle" fontSize="20" fontFamily="Times New Roman, serif">9</text>
      </svg>
    </div>
  );
};

const Chapter3Problem6Visual = () => {
  const renderTable = (symbol: string) => {
    const headers = ['', '0', '1', '2', '3', '4'];
    const rows = ['0', '1', '2', '3', '4'];
    
    return (
      <div className="flex flex-col items-center mb-8">
        <h3 className="text-lg font-semibold mb-2">Fill in the {symbol === '+' ? 'addition' : 'multiplication'} table in base five.</h3>
        <table className="border-collapse border-2 border-black text-xl">
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="border-2 border-black w-12 h-12 bg-gray-100 font-bold">
                  {i === 0 ? symbol : h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="border-2 border-black w-12 h-12 bg-gray-100 font-bold text-center">{r}</td>
                {rows.map((_, j) => (
                  <td key={j} className="border-2 border-black w-12 h-12"></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center bg-white p-6 rounded-lg w-full">
      {renderTable('+')}
      {renderTable('x')}
    </div>
  );
};

const Chapter3Problem11Visual = () => {
  const width = 400;
  const height = 150;
  const lineY = 100;
  const margin = 40;
  const startX = margin;
  const endX = width - margin;
  const totalUnits = 7;
  const unitWidth = (endX - startX) / totalUnits;

  const ticks = [];
  const labels = [];
  for (let i = 0; i <= totalUnits; i++) {
    const x = startX + i * unitWidth;
    ticks.push(<line key={`tick-${i}`} x1={x} y1={lineY - 10} x2={x} y2={lineY + 10} stroke="black" strokeWidth="1.5" />);
    labels.push(<text key={`label-${i}`} x={x} y={lineY + 30} textAnchor="middle" fontSize="16" fontFamily="Arial">{i}</text>);
  }

  const renderArrow = (from: number, to: number, label: string, y: number) => {
    const x1 = startX + from * unitWidth;
    const x2 = startX + to * unitWidth;
    return (
      <g>
        <line x1={x1} y1={y} x2={x2} y2={y} stroke="black" strokeWidth="1.5" />
        <path d={`M ${x2} ${y} L ${x2-8} ${y-4} L ${x2-8} ${y+4} Z`} fill="black" />
        <text x={(x1 + x2) / 2} y={y - 10} textAnchor="middle" fontSize="18" fontWeight="bold">{label}</text>
      </g>
    );
  };

  return (
    <div className="flex justify-center bg-white p-4 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox={`0 0 ${width} ${height}`} className="max-w-[500px]">
        {/* Number Line */}
        <line x1={startX - 10} y1={lineY} x2={endX + 20} y2={lineY} stroke="black" strokeWidth="2" />
        <path d={`M ${endX + 20} ${lineY} L ${endX + 12} ${lineY - 5} L ${endX + 12} ${lineY + 5} Z`} fill="black" />
        {ticks}
        {labels}

        {/* Arrows */}
        {renderArrow(0, 2, '2', 40)}
        {renderArrow(2, 5, '?', 40)}
        {renderArrow(0, 5, '5', 70)}
      </svg>
    </div>
  );
};

const Chapter3Problem14Visual = () => {
  const renderCircleWithDots = (x: number, y: number) => {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <circle cx="0" cy="0" r="40" fill="none" stroke="gray" strokeWidth="1.5" />
        <circle cx="-12" cy="0" r="6" fill="#A0D8EF" stroke="#4B79A1" strokeWidth="1" />
        <circle cx="12" cy="0" r="6" fill="#A0D8EF" stroke="#4B79A1" strokeWidth="1" />
      </g>
    );
  };

  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 240 240" className="max-w-[300px]">
        {renderCircleWithDots(60, 60)}
        {renderCircleWithDots(180, 60)}
        {renderCircleWithDots(60, 180)}
        {renderCircleWithDots(180, 180)}
      </svg>
    </div>
  );
};

const Chapter4Problem2Visual = () => {
  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 240 100" className="max-w-[300px]">
        {/* Quotient - "12" above the box, "remainder 4" to the right */}
        <text x="75" y="32" fontSize="22" fontFamily="Times New Roman, serif">
          <tspan x="75">12</tspan>
          <tspan dx="10">remainder 4</tspan>
        </text>
        
        {/* Division Bar and Curve */}
        <line x1="45" y1="40" x2="115" y2="40" stroke="black" strokeWidth="1.5" />
        <path d="M 45 40 Q 30 55 45 75" fill="none" stroke="black" strokeWidth="1.5" />
        
        {/* Divisor */}
        <text x="30" y="65" textAnchor="end" fontSize="22" fontFamily="Times New Roman, serif">10</text>
        
        {/* Shaded Dividend Box */}
        <rect x="55" y="48" width="60" height="25" fill="url(#diagonalHatchRedo)" stroke="black" strokeWidth="1" />
        
        <defs>
          <pattern id="diagonalHatchRedo" patternUnits="userSpaceOnUse" width="5" height="5">
            <path d="M-1,1 l2,-2 M0,5 l5,-5 M4,6 l2,-2" stroke="black" strokeWidth="1" />
          </pattern>
        </defs>
      </svg>
    </div>
  );
};

const Chapter4Problem10Visual = () => {
  return (
    <div className="flex flex-col items-center space-y-12 bg-white p-6 rounded-lg w-full">
      {/* Addition Part */}
      <div className="flex flex-col items-end font-serif text-2xl">
        <div className="flex space-x-8 mb-2">
          <span>5</span>
          <span>2</span>
          <span>7</span>
        </div>
        <div className="flex space-x-8 mb-4">
          <span className="mr-4">+</span>
          <span>3</span>
          <span>7</span>
          <span>4</span>
        </div>
        <div className="flex border-2 border-black">
          <div className="w-12 h-12 border-r-2 border-black"></div>
          <div className="w-12 h-12 border-r-2 border-black"></div>
          <div className="w-12 h-12"></div>
        </div>
      </div>

      {/* Multiplication Part */}
      <div className="flex flex-col items-end font-serif text-2xl">
        <div className="flex space-x-8 mb-2">
          <span>4</span>
          <span>2</span>
          <span>9</span>
        </div>
        <div className="flex space-x-8 mb-4">
          <span className="mr-4">x</span>
          <span>3</span>
          <span>1</span>
        </div>
        <div className="grid grid-cols-3 border-2 border-black mb-1">
          <div className="w-12 h-12 border-r-2 border-b-2 border-black"></div>
          <div className="w-12 h-12 border-r-2 border-b-2 border-black"></div>
          <div className="w-12 h-12 border-b-2 border-black"></div>
          <div className="w-12 h-12 border-r-2 border-black"></div>
          <div className="w-12 h-12 border-r-2 border-black"></div>
          <div className="w-12 h-12"></div>
        </div>
      </div>
    </div>
  );
};

const Chapter4Problem10bVisual = () => {
  return (
    <div className="flex justify-center bg-white p-6 rounded-lg w-full">
      <div className="flex flex-col items-end font-serif text-2xl">
        <div className="flex space-x-8 mb-2">
          <span>4</span>
          <span>2</span>
          <span>9</span>
        </div>
        <div className="flex space-x-8 mb-4">
          <span className="mr-4">x</span>
          <span>3</span>
          <span>1</span>
        </div>
        <div className="grid grid-cols-3 border-2 border-black mb-1">
          <div className="w-12 h-12 border-r-2 border-b-2 border-black"></div>
          <div className="w-12 h-12 border-r-2 border-b-2 border-black"></div>
          <div className="w-12 h-12 border-b-2 border-black"></div>
          <div className="w-12 h-12 border-r-2 border-black"></div>
          <div className="w-12 h-12 border-r-2 border-black"></div>
          <div className="w-12 h-12"></div>
        </div>
      </div>
    </div>
  );
};

const Chapter6Problem1Visual = () => {
  const radius = 50;
  const cx1 = 60;
  const cx2 = 180;
  const cy = 60;

  // Helper to create pie slices
  const createSlices = (cx: number, cy: number, r: number, total: number, shadedCount: number) => {
    const slices = [];
    const anglePerSlice = 360 / total;

    for (let i = 0; i < total; i++) {
      const startAngle = (i * anglePerSlice) * (Math.PI / 180);
      const endAngle = ((i + 1) * anglePerSlice) * (Math.PI / 180);
      
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);

      const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
      
      const isShaded = i < shadedCount; 
      
      slices.push(
        <path 
          key={i} 
          d={d} 
          fill={isShaded ? "#00796B" : "white"} 
          stroke="black" 
          strokeWidth="1.5"
        />
      );
    }
    return slices;
  };

  return (
    <div className="flex justify-center bg-white p-4 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox="0 0 240 120" className="max-w-[400px]">
         <g transform={`rotate(90, ${cx1}, ${cy})`}>
            {createSlices(cx1, cy, radius, 8, 8)}
         </g>
         <g transform={`rotate(90, ${cx2}, ${cy})`}>
            {createSlices(cx2, cy, radius, 8, 5)}
         </g>
      </svg>
    </div>
  );
};

const Chapter6Problem2Visual = () => {
  const width = 300;
  const height = 100;
  const margin = 30;
  const lineY = 60;
  const startX = margin;
  const endX = width - margin;
  const totalSegments = 7;
  const segmentWidth = (endX - startX) / totalSegments;

  const ticks = [];
  for (let i = 0; i <= totalSegments; i++) {
    const x = startX + i * segmentWidth;
    ticks.push(
      <line 
        key={i} 
        x1={x} y1={lineY - 5} 
        x2={x} y2={lineY + 5} 
        stroke="black" 
        strokeWidth="1.5" 
      />
    );
  }

  return (
    <div className="flex justify-center bg-white p-4 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox={`0 0 ${width} ${height}`} className="max-w-[500px]">
        <line x1={startX} y1={lineY} x2={endX} y2={lineY} stroke="gray" strokeWidth="2" />
        {ticks}
        <text x={startX} y={lineY + 25} textAnchor="middle" fill="#0000FF" fontSize="18" fontWeight="bold" fontFamily="Times New Roman">0</text>
        <text x={endX} y={lineY + 25} textAnchor="middle" fill="#0000FF" fontSize="18" fontWeight="bold" fontFamily="Times New Roman">1</text>
        
        {/* Point A at 1/7 */}
        <text x={startX + 1 * segmentWidth} y={lineY - 15} textAnchor="middle" fill="black" fontSize="18" fontWeight="bold" fontFamily="Times New Roman" fontStyle="italic">A</text>
        
        {/* Point B at 3/7 */}
        <text x={startX + 3 * segmentWidth} y={lineY - 15} textAnchor="middle" fill="black" fontSize="18" fontWeight="bold" fontFamily="Times New Roman" fontStyle="italic">B</text>
      </svg>
    </div>
  );
};

const Chapter6Problem12Visual = () => {
  const renderGrid = (rows: number, cols: number, innerRows: number, sideDots: number, id: string) => {
    const spacing = 30;
    const padding = 20;
    const radius = 4;
    
    // Dimensions
    const gridWidth = (cols - 1) * spacing;
    const gridHeight = (rows - 1) * spacing;
    const innerHeight = (innerRows - 1) * spacing;
    
    // Canvas size (extra width for side dots)
    const width = gridWidth + padding * 2 + 50; 
    const height = gridHeight + padding * 2;
    
    const dots = [];
    
    // Grid Dots
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dots.push(
          <circle 
            key={`${id}-dot-${r}-${c}`}
            cx={padding + c * spacing}
            cy={padding + r * spacing}
            r={radius}
            fill="black"
          />
        );
      }
    }
    
    // Side Dots
    for (let i = 0; i < sideDots; i++) {
        dots.push(
          <circle 
            key={`${id}-side-${i}`}
            cx={width - 20}
            cy={padding + i * spacing}
            r={radius}
            fill="black"
          />
        );
    }
    
    // Outer Rect (Surrounds all rows)
    const outerRect = (
        <rect
            x={5}
            y={5}
            width={gridWidth + padding * 2 - 10}
            height={gridHeight + padding * 2 - 10}
            rx={15}
            fill="none"
            stroke="black"
            strokeWidth="2.5"
        />
    );
    
    // Inner Rect (Surrounds top `innerRows`)
    const innerRect = (
        <rect
            x={10}
            y={10}
            width={gridWidth + padding * 2 - 20}
            height={innerHeight + padding * 2 - 20}
            rx={12}
            fill="none"
            stroke="black"
            strokeWidth="2"
        />
    );

    return (
        <svg key={id} width="100%" height="auto" viewBox={`0 0 ${width} ${height}`} className="max-w-[400px]">
            {outerRect}
            {innerRect}
            {dots}
        </svg>
    );
  };

  return (
    <div className="flex flex-col items-center space-y-8 p-4 w-full">
        {/* Top Diagram: 3x5, inner 2 rows, 3 side dots */}
        {renderGrid(3, 5, 2, 3, 'top')}
        
        {/* Bottom Diagram: 3x7, inner 2 rows, 2 side dots */}
        {renderGrid(3, 7, 2, 2, 'bottom')}
    </div>
  );
};

const Chapter6Problem13Visual = () => {
    return (
        <div className="flex justify-center p-4 w-full">
            <svg width="100%" height="auto" viewBox="0 0 400 80" className="max-w-[500px]">
                <rect x="0" y="20" width="120" height="40" stroke="#3B5998" strokeWidth="2.5" fill="none" />
                <rect x="140" y="20" width="120" height="40" stroke="#3B5998" strokeWidth="2.5" fill="none" />
                <rect x="280" y="20" width="120" height="40" stroke="#3B5998" strokeWidth="2.5" fill="none" />
            </svg>
        </div>
    );
};

const Chapter7Problem1Visual = () => {
  const width = 600;
  const height = 150;
  const lineY = 100;
  const rangeStart = -2;
  const rangeEnd = 2;
  const totalUnits = rangeEnd - rangeStart;
  const pixelsPerUnit = 120; 
  const axisStart = 60;
  const axisEnd = axisStart + totalUnits * pixelsPerUnit;

  // Arrow position 0.37
  const arrowValue = 0.37;
  const arrowX = axisStart + (arrowValue - rangeStart) * pixelsPerUnit;
  const arrowYBottom = lineY - 2;
  const arrowYTop = arrowYBottom - 60;

  const ticks = [];
  const labels = [];

  // Ticks at every 0.5 unit to match description
  const step = 0.5;
  for (let val = rangeStart; val <= rangeEnd; val += step) {
    const currentVal = Math.round(val * 10) / 10;
    const isMajor = Number.isInteger(currentVal);
    const x = axisStart + (currentVal - rangeStart) * pixelsPerUnit;
    
    ticks.push(
      <line 
        key={`tick-${currentVal}`} 
        x1={x} y1={lineY - (isMajor ? 10 : 6)} 
        x2={x} y2={lineY + (isMajor ? 10 : 6)} 
        stroke="black" 
        strokeWidth={isMajor ? "2" : "1.5"} 
      />
    );

    if (isMajor) {
      labels.push(
        <text 
          key={`label-${currentVal}`} 
          x={x} y={lineY + 35} 
          textAnchor="middle" 
          fill="black" 
          fontSize="20" 
          fontWeight="500" 
          fontFamily="Times New Roman"
        >
          {currentVal}
        </text>
      );
    }
  }

  return (
    <div className="flex justify-center bg-white p-4 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox={`0 0 ${width} ${height}`} className="max-w-[700px]">
        <line x1={axisStart - 20} y1={lineY} x2={axisEnd + 20} y2={lineY} stroke="black" strokeWidth="2" />
        <polygon points={`${axisStart - 20},${lineY} ${axisStart - 10},${lineY - 6} ${axisStart - 10},${lineY + 6}`} fill="black" />
        <polygon points={`${axisEnd + 20},${lineY} ${axisEnd + 10},${lineY - 6} ${axisEnd + 10},${lineY + 6}`} fill="black" />

        {ticks}
        {labels}

        <line x1={arrowX} y1={arrowYTop} x2={arrowX} y2={arrowYBottom} stroke="#5B9BD5" strokeWidth="8" />
        <polygon 
          points={`${arrowX},${arrowYBottom + 2} ${arrowX - 10},${arrowYBottom - 10} ${arrowX + 10},${arrowYBottom - 10}`} 
          fill="#5B9BD5" 
        />
      </svg>
    </div>
  );
};

const Chapter7Problem3Visual = () => {
  // Scale definition
  // Range covering 7.07 (C) to 7.21 (B).
  // Let's show from 7.05 to 7.23 to have margins.
  const rangeStart = 7.05;
  const rangeEnd = 7.23;
  const step = 0.01;
  const pixelsPerStep = 40; 
  
  const width = (Math.round((rangeEnd - rangeStart) / step) * pixelsPerStep) + 80; // + margins
  const height = 140;
  const lineY = 80;
  const startX = 40;

  const ticks = [];
  const labels = [];
  const points = [];

  // Special points configuration
  const pointsToLabel = [
      { val: 7.07, label: 'C', color: 'black' },
      { val: 7.13, label: 'A', color: 'black' },
      { val: 7.21, label: 'B', color: 'black' }
  ];

  // Axis values configuration
  const axisLabels = [
      { val: 7.10, label: '7.1' },
      { val: 7.20, label: '7.2' }
  ];

  let tickCount = 0;
  // Use integer loop to avoid floating point accumulation errors
  const steps = Math.round((rangeEnd - rangeStart) / step);

  for (let i = 0; i <= steps; i++) {
      const currentVal = rangeStart + i * step;
      // Fix float precision for comparison (e.g. 7.1000000001)
      const roundedVal = Math.round(currentVal * 100) / 100;
      
      const x = startX + i * pixelsPerStep;
      
      const isBlue = roundedVal === 7.10 || roundedVal === 7.20;
      
      // Draw Tick
      ticks.push(
          <line 
            key={`tick-${i}`} 
            x1={x} y1={lineY - (isBlue ? 8 : 5)} 
            x2={x} y2={lineY + (isBlue ? 8 : 5)} 
            stroke={isBlue ? "#0000FF" : "black"} 
            strokeWidth={isBlue ? "2.5" : "1"} 
          />
      );

      // Draw Axis Label (7.1, 7.2)
      const axisLabel = axisLabels.find(l => Math.abs(l.val - roundedVal) < 0.001);
      if (axisLabel) {
          labels.push(
              <text 
                key={`axis-${i}`} 
                x={x} y={lineY + 30} 
                textAnchor="middle" 
                fill="#0000FF" 
                fontSize="18" 
                fontWeight="bold" 
                fontFamily="Times New Roman" 
                fontStyle="italic"
              >
                  {axisLabel.label}
              </text>
          );
      }

      // Draw Points (C, A, B)
      const pointLabel = pointsToLabel.find(p => Math.abs(p.val - roundedVal) < 0.001);
      if (pointLabel) {
          points.push(
              <text 
                key={`point-${i}`} 
                x={x} y={lineY - 20} 
                textAnchor="middle" 
                fill={pointLabel.color} 
                fontSize="24" 
                fontWeight="bold" 
                fontFamily="Times New Roman" 
                fontStyle="italic"
              >
                  {pointLabel.label}
              </text>
          );
      }
  }

  return (
    <div className="flex justify-center bg-white p-4 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox={`0 0 ${width} ${height}`} className="max-w-[800px]">
        {/* Main Line */}
        <line x1={startX} y1={lineY} x2={width - 40} y2={lineY} stroke="gray" strokeWidth="1.5" />
        
        {ticks}
        {labels}
        {points}
      </svg>
    </div>
  );
};

const Chapter7Problem7Visual = () => {
  const width = 500;
  const height = 120;
  const lineY = 50;
  const margin = 50;
  const startX = margin;
  const endX = width - margin;
  
  // 7 tick marks between start and end means 8 segments
  const segments = 8;
  const step = (endX - startX) / segments;
  
  const ticks = [];
  for (let i = 0; i <= segments; i++) {
    const x = startX + i * step;
    ticks.push(
      <line 
        key={i} 
        x1={x} y1={lineY - 5} 
        x2={x} y2={lineY + 5} 
        stroke="black" 
        strokeWidth="1.5" 
      />
    );
  }

  // Point A is at the middle (index 4)
  const midX = startX + 4 * step;

  return (
    <div className="flex justify-center bg-white p-4 rounded-lg w-full">
      <svg width="100%" height="auto" viewBox={`0 0 ${width} ${height}`} className="max-w-[600px]">
        {/* Main Line */}
        <line x1={20} y1={lineY} x2={width - 20} y2={lineY} stroke="black" strokeWidth="1.5" />
        
        {/* Left Arrow Head */}
        <polygon points={`20,${lineY} 26,${lineY-3} 26,${lineY+3}`} fill="black" />
        {/* Right Arrow Head */}
        <polygon points={`${width-20},${lineY} ${width-26},${lineY-3} ${width-26},${lineY+3}`} fill="black" />

        {/* Ticks */}
        {ticks}

        {/* Point A */}
        <circle cx={midX} cy={lineY} r={4} fill="black" />
        <text x={midX} y={lineY - 15} textAnchor="middle" fontSize="20" fontWeight="bold" fontFamily="Times New Roman" fontStyle="italic">A</text>

        {/* Labels below with upward arrows */}
        {/* 0.005 */}
        <text x={startX} y={lineY + 45} textAnchor="middle" fontSize="18" fontFamily="Times New Roman">0.005</text>
        <line x1={startX} y1={lineY + 28} x2={startX} y2={lineY + 12} stroke="black" strokeWidth="1" />
        <polygon points={`${startX},${lineY + 12} ${startX - 3},${lineY + 18} ${startX + 3},${lineY + 18}`} fill="black" />

        {/* 0.006 */}
        <text x={endX} y={lineY + 45} textAnchor="middle" fontSize="18" fontFamily="Times New Roman">0.006</text>
        <line x1={endX} y1={lineY + 28} x2={endX} y2={lineY + 12} stroke="black" strokeWidth="1" />
        <polygon points={`${endX},${lineY + 12} ${endX - 3},${lineY + 18} ${endX + 3},${lineY + 18}`} fill="black" />

      </svg>
    </div>
  );
};