import React, { createContext, useContext, useState } from 'react';

const CampaignContext = createContext();

export const CampaignProvider = ({ children }) => {
  const [campaigns, setCampaigns] = useState([]);

  const addCampaign = (campaign) => {
    const newCampaign = {
      ...campaign,
      id: campaigns.length + 1,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    };
    setCampaigns([newCampaign, ...campaigns]);
    return newCampaign;
  };

  const updateCampaign = (id, updatedData) => {
    setCampaigns(campaigns.map(c => c.id === id ? { ...c, ...updatedData } : c));
  };

  const deleteCampaign = (id) => {
    setCampaigns(campaigns.filter(c => c.id !== id));
  };

  return (
    <CampaignContext.Provider value={{ campaigns, addCampaign, updateCampaign, deleteCampaign }}>
      {children}
    </CampaignContext.Provider>
  );
};

export const useCampaign = () => useContext(CampaignContext);
