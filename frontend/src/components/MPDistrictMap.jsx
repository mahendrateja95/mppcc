import React, { useState } from 'react';
import { MapPin, Building2 } from 'lucide-react';

const MPDistrictMap = () => {
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  
  const regionalOffices = [
    { name: 'Bhopal', x: 300, y: 200, isHQ: true },
    { name: 'Indore', x: 150, y: 280, isHQ: false },
    { name: 'Ujjain', x: 180, y: 220, isHQ: false },
    { name: 'Gwalior', x: 350, y: 80, isHQ: false },
    { name: 'Jabalpur', x: 450, y: 180, isHQ: false },
    { name: 'Rewa', x: 520, y: 120, isHQ: false },
    { name: 'Satna', x: 480, y: 140, isHQ: false },
    { name: 'Sagar', x: 380, y: 160, isHQ: false },
    { name: 'Shahdol', x: 500, y: 100, isHQ: false },
    { name: 'Singrauli', x: 550, y: 80, isHQ: false },
    { name: 'Chhindwara', x: 420, y: 240, isHQ: false },
    { name: 'Dhar', x: 120, y: 250, isHQ: false },
    { name: 'Mandideep', x: 320, y: 210, isHQ: false },
    { name: 'Katni', x: 460, y: 160, isHQ: false },
    { name: 'Guna', x: 280, y: 140, isHQ: false }
  ];

  const districts = [
    // Northern Districts
    { name: 'Sheopur', path: 'M250,40 L300,35 L320,60 L290,80 L260,75 Z', color: '#e3f2fd' },
    { name: 'Morena', path: 'M300,35 L360,30 L380,55 L350,75 L320,60 Z', color: '#f3e5f5' },
    { name: 'Bhind', path: 'M360,30 L420,35 L440,60 L410,80 L380,55 Z', color: '#e8f5e8' },
    { name: 'Gwalior', path: 'M320,60 L380,55 L400,85 L370,105 L340,90 Z', color: '#fff3e0' },
    { name: 'Datia', path: 'M380,55 L420,60 L440,85 L410,105 L380,85 Z', color: '#fce4ec' },
    { name: 'Shivpuri', path: 'M290,80 L350,75 L370,105 L330,125 L300,110 Z', color: '#e0f2f1' },
    
    // Central Districts
    { name: 'Guna', path: 'M250,110 L300,105 L330,125 L300,145 L270,130 Z', color: '#f1f8e9' },
    { name: 'Ashoknagar', path: 'M300,105 L350,100 L370,125 L340,145 L310,130 Z', color: '#e8eaf6' },
    { name: 'Tikamgarh', path: 'M370,105 L420,100 L440,125 L410,145 L380,130 Z', color: '#fff8e1' },
    { name: 'Chhatarpur', path: 'M420,100 L470,105 L490,125 L460,145 L430,130 Z', color: '#fce4ec' },
    { name: 'Panna', path: 'M470,105 L520,100 L540,125 L510,145 L480,130 Z', color: '#e3f2fd' },
    { name: 'Sagar', path: 'M330,125 L380,120 L400,145 L370,165 L340,150 Z', color: '#f3e5f5' },
    { name: 'Damoh', path: 'M380,120 L430,125 L450,145 L420,165 L390,150 Z', color: '#e8f5e8' },
    { name: 'Katni', path: 'M430,125 L480,120 L500,145 L470,165 L440,150 Z', color: '#fff3e0' },
    
    // Western Districts
    { name: 'Neemuch', path: 'M80,120 L130,115 L150,140 L120,160 L90,145 Z', color: '#fce4ec' },
    { name: 'Mandsaur', path: 'M130,115 L180,120 L200,140 L170,160 L140,145 Z', color: '#e0f2f1' },
    { name: 'Ratlam', path: 'M90,160 L140,155 L160,180 L130,200 L100,185 Z', color: '#f1f8e9' },
    { name: 'Ujjain', path: 'M140,155 L190,150 L210,175 L180,195 L150,180 Z', color: '#e8eaf6' },
    { name: 'Shajapur', path: 'M190,150 L240,155 L260,175 L230,195 L200,180 Z', color: '#fff8e1' },
    { name: 'Agar', path: 'M210,175 L260,170 L280,195 L250,215 L220,200 Z', color: '#fce4ec' },
    { name: 'Dewas', path: 'M160,180 L210,175 L230,200 L200,220 L170,205 Z', color: '#e3f2fd' },
    { name: 'Indore', path: 'M130,200 L180,195 L200,220 L170,240 L140,225 Z', color: '#f3e5f5' },
    { name: 'Dhar', path: 'M100,225 L150,220 L170,245 L140,265 L110,250 Z', color: '#e8f5e8' },
    { name: 'Jhabua', path: 'M70,250 L120,245 L140,270 L110,290 L80,275 Z', color: '#fff3e0' },
    { name: 'Alirajpur', path: 'M50,275 L100,270 L120,295 L90,315 L60,300 Z', color: '#fce4ec' },
    
    // Central-South Districts
    { name: 'Rajgarh', path: 'M240,155 L290,150 L310,175 L280,195 L250,180 Z', color: '#e0f2f1' },
    { name: 'Bhopal', path: 'M280,195 L330,190 L350,215 L320,235 L290,220 Z', color: '#f1f8e9' },
    { name: 'Vidisha', path: 'M330,190 L380,185 L400,210 L370,230 L340,215 Z', color: '#e8eaf6' },
    { name: 'Raisen', path: 'M350,215 L400,210 L420,235 L390,255 L360,240 Z', color: '#fff8e1' },
    { name: 'Sehore', path: 'M290,220 L340,215 L360,240 L330,260 L300,245 Z', color: '#fce4ec' },
    { name: 'Hoshangabad', path: 'M360,240 L410,235 L430,260 L400,280 L370,265 Z', color: '#e3f2fd' },
    
    // Eastern Districts
    { name: 'Jabalpur', path: 'M420,165 L470,160 L490,185 L460,205 L430,190 Z', color: '#f3e5f5' },
    { name: 'Narsinghpur', path: 'M430,190 L480,185 L500,210 L470,230 L440,215 Z', color: '#e8f5e8' },
    { name: 'Dindori', path: 'M480,185 L530,180 L550,205 L520,225 L490,210 Z', color: '#fff3e0' },
    { name: 'Mandla', path: 'M470,230 L520,225 L540,250 L510,270 L480,255 Z', color: '#fce4ec' },
    { name: 'Seoni', path: 'M430,260 L480,255 L500,280 L470,300 L440,285 Z', color: '#e0f2f1' },
    { name: 'Chhindwara', path: 'M400,280 L450,275 L470,300 L440,320 L410,305 Z', color: '#f1f8e9' },
    { name: 'Balaghat', path: 'M470,300 L520,295 L540,320 L510,340 L480,325 Z', color: '#e8eaf6' },
    
    // Northern-East Districts
    { name: 'Rewa', path: 'M500,145 L550,140 L570,165 L540,185 L510,170 Z', color: '#fff8e1' },
    { name: 'Satna', path: 'M460,145 L510,140 L530,165 L500,185 L470,170 Z', color: '#fce4ec' },
    { name: 'Sidhi', path: 'M540,185 L590,180 L610,205 L580,225 L550,210 Z', color: '#e3f2fd' },
    { name: 'Singrauli', path: 'M580,225 L630,220 L650,245 L620,265 L590,250 Z', color: '#f3e5f5' },
    { name: 'Shahdol', path: 'M520,225 L570,220 L590,245 L560,265 L530,250 Z', color: '#e8f5e8' },
    { name: 'Umaria', path: 'M510,270 L560,265 L580,290 L550,310 L520,295 Z', color: '#fff3e0' },
    { name: 'Anuppur', path: 'M560,265 L610,260 L630,285 L600,305 L570,290 Z', color: '#fce4ec' }
  ];

  return (
    <div className="relative bg-white rounded-2xl p-6 shadow-inner">
      <svg 
        viewBox="0 0 700 400" 
        className="w-full h-auto max-h-[500px] border-2 border-blue-200 rounded-xl bg-gradient-to-br from-slate-50 to-blue-50"
      >
        {/* Districts */}
        {districts.map((district, index) => (
          <g key={index}>
            <path
              d={district.path}
              fill={hoveredDistrict === district.name ? '#3b82f6' : district.color}
              stroke="#1e40af"
              strokeWidth="1"
              className="cursor-pointer transition-all duration-300 hover:stroke-2"
              onMouseEnter={() => setHoveredDistrict(district.name)}
              onMouseLeave={() => setHoveredDistrict(null)}
            />
            {hoveredDistrict === district.name && (
              <text
                x={district.path.split(' ')[0].substring(1).split(',')[0]}
                y={district.path.split(' ')[0].substring(1).split(',')[1]}
                className="fill-white text-xs font-bold pointer-events-none"
                textAnchor="middle"
              >
                {district.name}
              </text>
            )}
          </g>
        ))}
        
        {/* Regional Office Markers */}
        {regionalOffices.map((office, index) => (
          <g key={index}>
            <circle
              cx={office.x}
              cy={office.y}
              r={office.isHQ ? "8" : "6"}
              fill={office.isHQ ? "#10b981" : "#3b82f6"}
              stroke="white"
              strokeWidth="2"
              className="cursor-pointer hover:scale-125 transition-transform duration-300"
            />
            <text
              x={office.x}
              y={office.y - 12}
              className={`text-xs font-bold ${office.isHQ ? 'fill-emerald-700' : 'fill-blue-700'} pointer-events-none`}
              textAnchor="middle"
            >
              {office.name}
            </text>
            {office.isHQ && (
              <text
                x={office.x}
                y={office.y + 20}
                className="text-xs font-semibold fill-emerald-600 pointer-events-none"
                textAnchor="middle"
              >
                (HQ)
              </text>
            )}
          </g>
        ))}
        
        {/* Legend */}
        <g transform="translate(20, 320)">
          <rect x="0" y="0" width="200" height="70" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="8" opacity="0.95"/>
          <text x="10" y="20" className="text-sm font-bold fill-slate-700">Legend</text>
          <circle cx="20" cy="35" r="6" fill="#3b82f6" stroke="white" strokeWidth="2"/>
          <text x="35" y="40" className="text-xs fill-slate-600">Regional Office</text>
          <circle cx="20" cy="55" r="8" fill="#10b981" stroke="white" strokeWidth="2"/>
          <text x="35" y="60" className="text-xs fill-slate-600">Head Office</text>
        </g>
        
        {/* Title */}
        <text x="350" y="30" className="text-lg font-bold fill-slate-800" textAnchor="middle">
          Madhya Pradesh - MPPCB Office Network
        </text>
      </svg>
      
      {hoveredDistrict && (
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
          <div className="text-sm font-semibold">{hoveredDistrict} District</div>
        </div>
      )}
    </div>
  );
};

export default MPDistrictMap;