import { createSlice } from '@reduxjs/toolkit';
import { fetchExpertises } from './expertiseThunks';
const initialState = {
  expertises: [
    {
      title: "NetSuite Profitability and Cost Management (NSPCM)",
      slug: "nspcm",
      iconName: "TrendingUp",
      description: "Gain visibility into true profitability and cost drivers.",
      features: [
        "Profitability analysis across customers, products, regions, and channels",
        "Driver-based cost allocation for better transparency",
        "Optimization of shared expertises and overhead",
        "Pricing and product mix decision support",
        "What-if scenario modeling",
        "Blended financial and operational data analysis",
        "Transparent and explainable allocation results"
      ]
    },
    {
      title: "NetSuite Planning and Budgeting (NSPB)",
      slug: "nspb",
      iconName: "BarChart3",
      description: "Automate planning, budgeting and forecasting processes.",
      features: [
        "Departmental and global financial planning",
        "Driver-based forecasting and modeling",
        "Variance reporting and analysis",
        "Automated consolidation and rolling forecasts",
        "Pre-built best practice templates",
        "Seamless integration with NetSuite ERP"
      ]
    },
    {
      title: "Account Reconciliation (NSAR)",
      slug: "nsar",
      iconName: "PieChart",
      description: "Automate and standardize the reconciliation process.",
      features: [
        "Automated transaction matching",
        "Pre-configured reconciliation formats",
        "Variance analysis and justification",
        "Exception management workflows",
        "Real-time reconciliation status tracking",
        "Seamless integration with NetSuite General Ledger"
      ]
    },
    {
      title: 'Financial Consolidation',
      slug: 'nsfc',
      iconName: 'Database',
      description: 'Automate intercompany eliminations and close cycles with enterprise-grade consolidation workflows.',
      features: [
        'Multi-entity & multi-currency consolidation',
        'Automated intercompany eliminations',
        'Minority interest & equity adjustments',
        'IFRS / GAAP compliance reporting',
        'Audit-ready close packages',
      ]
    },
    {
      title: 'Workforce Planning',
      slug: 'nswf',
      iconName: 'Users',
      description: 'Align headcount strategy with financial plans through driver-based workforce models.',
      features: [
        'Headcount & compensation modelling',
        'Department-level hiring plans',
        'Benefits & burden rate automation',
        'Attrition scenario analysis',
        'Integration with HRIS data',
      ]
    },
    {
      title: 'NetSuite Integrations',
      slug: 'nsi',
      iconName: 'Cloud',
      description: 'Connect NetSuite seamlessly with your ERP, CRM, and BI ecosystem through certified integrations.',
      features: [
        'NetSuite ERP bi-directional sync',
        'Salesforce CRM revenue integration',
        'Power BI / Tableau data pipelines',
        'REST & SOAP API orchestration',
        'Data validation & reconciliation',
      ]
    },
    {
      title: 'Managed Expertises',
      slug: 'nsms',
      iconName: 'Settings',
      description: 'Ongoing administration, optimisation, and user support so your NSPB investment keeps delivering value.',
      features: [
        'Dedicated NSPB administrator',
        'Monthly model enhancements',
        'User training & change management',
        'Performance tuning & upgrades',
        'SLA-backed helpdesk support',
      ]
    },
    {
      title: 'Compliance & Governance',
      slug: 'nsdc',
      iconName: 'Shield',
      description: 'Embed controls, access policies, and audit trails that satisfy CFO and auditor requirements.',
      features: [
        'Role-based access control design',
        'SOX & internal audit readiness',
        'Automated approval workflows',
        'Version-controlled budget cycles',
        'Full audit trail & change logging',
      ]
    }
  ],
  activeExpertiseIndex: 0,
};

// Add detailed mock fields for dynamic slug pages
initialState.expertises[0].acronym = "NSPCM";
initialState.expertises[0].details = {
  main_heading: "Why Profitability Management Matters",
  description_one: "Most organizations know their total revenue and cost — but few truly understand where profit is made or lost. NSPCM cuts through that ambiguity with driver-based allocation models that trace every dollar of shared cost back to the customers, products, and channels that drive it.\n\nBy integrating directly with NetSuite ERP, NSPCM eliminates manual reconciliation and provides a single, audit-ready source of profitability truth. Finance teams can answer questions in minutes that previously took days of spreadsheet work.",
  description_two: "Organizations that implement NSPCM consistently report a deeper understanding of their true cost-to-serve, enabling smarter pricing decisions, more focused sales strategies, and better resource allocation. The result is not just cleaner numbers — it's a fundamental shift in how leadership makes decisions.",
};

initialState.expertises[1].acronym = "NSPB";
initialState.expertises[1].details = {
  main_heading: "Modernise Your Planning Process",
  description_one: "Traditional budgeting is slow, fragmented, and backward-looking. NSPB replaces spreadsheet chaos with a structured, workflow-driven planning environment that keeps every department aligned to the same strategic targets.\n\nDriver-based models let planners simulate the financial impact of business decisions in real time — whether it's a headcount change, a new product launch, or a shift in channel mix. Approvals, version control, and audit trails are all built in.",
  description_two: "With NSPB, rolling forecasts replace static annual budgets, giving leadership a constantly updated view of where the business is heading. The tight integration with NetSuite ERP means actuals flow in automatically — no re-keying, no reconciliation lag.",
};

initialState.expertises[2].acronym = "NSAR";
initialState.expertises[2].details = {
  main_heading: "Close Faster. Close Confidently.",
  description_one: "Month-end reconciliation is one of the most time-consuming and error-prone processes in finance. NSAR automates the heavy lifting — matching transactions with intelligent rule-based logic, flagging exceptions, and routing them through structured review workflows.\n\nFinance teams gain complete visibility into reconciliation status across all accounts, entities, and periods. No more chasing down colleagues over email or hunting through shared drives for the latest version of a reconciliation file.",
  description_two: "NSAR integrates natively with NetSuite's General Ledger, pulling balances and transactions in real time. The result is a fully documented, audit-ready reconciliation package delivered on time, every period — with a fraction of the manual effort.",
};

// Removed expertiseMocks as data now flows from Home API

export const expertisesData = initialState.expertises;

initialState.status = 'idle';
initialState.error = null;

export const expertisesSlice = createSlice({
  name: 'expertises',
  initialState,
  reducers: {
    setActiveExpertiseIndex: (state, action) => {
      state.activeExpertiseIndex = action.payload;
    },
    setExpertises: (state, action) => {
      state.expertises = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExpertises.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchExpertises.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.expertises = action.payload;
      })
      .addCase(fetchExpertises.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  }
});

export const { setActiveExpertiseIndex, setExpertises } = expertisesSlice.actions;


export default expertisesSlice.reducer;
