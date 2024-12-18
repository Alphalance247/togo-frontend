import React from "react";
import { Layout, RevenueStreamsCard, RegionalRevenueAnalysisCard } from "./components";
const FinancialAnalytics = () => {
  return (
    <div>
      <Layout
        pageTitle="Financial Analytics"
        pageSubtitle="Gain Insights Into To-Go's Financial Performance"
      >
         <main>
          <div className="grid grid-cols-1 gap-4 mb-4 md:grid-cols-2">
            <RevenueStreamsCard />
            <RegionalRevenueAnalysisCard />
          </div>
        </main>
      </Layout>
    </div>
  );
};

export default FinancialAnalytics;
