import React from 'react';
import { X, MapPin, Building2, Phone, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const HeadOfficesModal = ({ isOpen, onClose }) => {
  const regionalOffices = [
    { name: 'RO Bhopal', type: 'Regional Office', isHQ: false },
    { name: 'HO Bhopal', type: 'Head Office', isHQ: true },
    { name: 'RO Ujjain', type: 'Regional Office', isHQ: false },
    { name: 'RO Gwalior', type: 'Regional Office', isHQ: false },
    { name: 'RO Rewa', type: 'Regional Office', isHQ: false },
    { name: 'RO Indore', type: 'Regional Office', isHQ: false },
    { name: 'RO Satna', type: 'Regional Office', isHQ: false },
    { name: 'RO Sagar', type: 'Regional Office', isHQ: false },
    { name: 'RO Shahdol', type: 'Regional Office', isHQ: false },
    { name: 'RO Singrauli', type: 'Regional Office', isHQ: false },
    { name: 'RO Chhindwara', type: 'Regional Office', isHQ: false },
    { name: 'RO Dhar', type: 'Regional Office', isHQ: false },
    { name: 'RO Mandideep', type: 'Regional Office', isHQ: false },
    { name: 'RO Katni', type: 'Regional Office', isHQ: false },
    { name: 'RO Jabalpur', type: 'Regional Office', isHQ: false },
    { name: 'RO Guna', type: 'Regional Office', isHQ: false }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-hidden animate-in fade-in-0 zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-100 to-blue-50 p-8 relative overflow-hidden border-b border-gray-200">
          <div className="relative z-10 flex justify-between items-center">
            <div>
              <h2 className="text-4xl font-bold mb-2 flex items-center gap-3 text-gray-900">
                <Building2 className="h-10 w-10 text-blue-600" />
                HEAD OFFICES
              </h2>
              <p className="text-gray-600 text-lg">Madhya Pradesh Pollution Control Board Network</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-600 hover:bg-gray-200 rounded-full w-12 h-12 p-0 transition-all duration-300 hover:scale-110"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Map Section */}
          <div className="mb-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-3">
                <MapPin className="h-8 w-8 text-blue-600" />
                MADHYA PRADESH DISTRICT MAP
              </h3>
              <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-full mx-auto"></div>
            </div>
            
            {/* Interactive Map Container */}
            <Card className="shadow-2xl border-0 overflow-hidden bg-gradient-to-br from-blue-50 to-emerald-50">
              <CardContent className="p-8">
                <div className="flex justify-center">
                  <img 
                    src="/map.png" 
                    alt="Madhya Pradesh District Map" 
                    className="max-w-full h-auto rounded-lg shadow-lg border border-gray-200"
                    style={{ maxHeight: '500px' }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Regional Offices Section */}
          <div>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-3">
                <Building2 className="h-6 w-6 text-blue-600" />
                MADHYA PRADESH REGIONAL OFFICES
              </h3>
              <div className="h-0.5 w-24 bg-blue-600 rounded-full mx-auto"></div>
            </div>

            {/* Offices Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {regionalOffices.map((office, index) => (
                <Card 
                  key={index}
                  className={`transition-all duration-200 hover:shadow-md border ${
                    office.isHQ 
                      ? 'bg-blue-50 border-blue-200 hover:border-blue-300' 
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                      office.isHQ ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Building2 className="h-6 w-6" />
                    </div>
                    <h4 className="font-semibold text-sm text-gray-800 mb-2">
                      {office.name}
                    </h4>
                    <Badge 
                      variant="secondary"
                      className={`text-xs ${
                        office.isHQ 
                          ? 'bg-blue-100 text-blue-700 border-blue-200' 
                          : 'bg-gray-100 text-gray-700 border-gray-200'
                      }`}
                    >
                      {office.type}
                    </Badge>
                    
                    {/* Contact Info for HO */}
                    {office.isHQ && (
                      <div className="mt-3 pt-3 border-t border-blue-200 space-y-2 text-xs text-gray-600">
                        <div className="flex items-center justify-center gap-1">
                          <Phone className="h-3 w-3" />
                          <span>+91-755-2661930</span>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                          <Mail className="h-3 w-3" />
                          <span>info@mppcb.gov.in</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Summary Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-2xl font-bold text-blue-600">16</div>
                <div className="text-sm text-gray-600">Total Offices</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="text-2xl font-bold text-green-600">1</div>
                <div className="text-sm text-gray-600">Head Office</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="text-2xl font-bold text-orange-600">15</div>
                <div className="text-sm text-gray-600">Regional Offices</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="text-2xl font-bold text-purple-600">52</div>
                <div className="text-sm text-gray-600">Districts Covered</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-slate-100 to-blue-50 p-6 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-600 text-sm">
              For detailed information about specific regional offices, please contact our head office.
            </p>
            <Button 
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeadOfficesModal;