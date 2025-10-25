import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import './ListOfServices.css';

const ListOfServices = () => {
  const [expandedRows, setExpandedRows] = useState({});

  const toggleRow = (slNo) => {
    setExpandedRows(prev => ({
      ...prev,
      [slNo]: !prev[slNo]
    }));
  };

  return (
    <div className="list-of-services-container">
      <div className="services-header">
        <h1 className="services-title">List of Services</h1>
        <p className="services-subtitle">
          Comprehensive list of environmental services and their validity periods
        </p>
      </div>

      <div className="services-table-wrapper">
        <table className="services-table">
          <thead>
            <tr>
              <th className="sl-no-header">Sl.No.</th>
              <th className="act-rule-header">Act / Rule</th>
              <th className="services-header-col">List of Services</th>
              <th className="sub-services-header">List of Sub- Services</th>
              <th className="validity-header">License / Certificate Validity</th>
              <th className="remarks-header">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {servicesData.map((service) => (
              <React.Fragment key={service.slNo}>
                <tr 
                  className={`service-row ${expandedRows[service.slNo] ? 'expanded' : ''}`}
                  onClick={() => toggleRow(service.slNo)}
                >
                  <td className="sl-no-cell">{service.slNo}</td>
                  <td className="act-rule-cell">{service.actRule}</td>
                  <td className="services-cell">{service.listOfServices}</td>
                  <td className="sub-services-cell">
                    <div className="sub-services-preview">
                      {service.listOfSubServices.slice(0, 2).map((subService, index) => (
                        <div key={index} className="sub-service-item">
                          <span className="sub-service-name">{subService.name}</span>
                          <span className="sub-service-validity">{subService.validity}</span>
                        </div>
                      ))}
                      {service.listOfSubServices.length > 2 && (
                        <div className="more-services">
                          +{service.listOfSubServices.length - 2} more
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="validity-cell">
                    <div className="validity-summary">
                      {service.listOfSubServices.slice(0, 2).map((subService, index) => (
                        <div key={index} className="validity-item">
                          {subService.validity}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="remarks-cell">{service.remarks}</td>
                </tr>
                
                {expandedRows[service.slNo] && (
                  <tr className="expanded-row">
                    <td colSpan="6">
                      <div className="expanded-content">
                        <h4>Complete List of Sub-Services</h4>
                        <div className="expanded-sub-services">
                          {service.listOfSubServices.map((subService, index) => (
                            <div key={index} className="expanded-sub-service-item">
                              <span className="expanded-service-name">{subService.name}</span>
                              <span className="expanded-service-validity">{subService.validity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="services-footer">
        <div className="legend">
          <h3>Legend:</h3>
          <div className="legend-items">
            <div className="legend-item">
              <span className="legend-color red"></span>
              <span>Red Category: 5 Years</span>
            </div>
            <div className="legend-item">
              <span className="legend-color orange"></span>
              <span>Orange Category: 10 Years</span>
            </div>
            <div className="legend-item">
              <span className="legend-color green"></span>
              <span>Green Category: 15 Years</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListOfServices;