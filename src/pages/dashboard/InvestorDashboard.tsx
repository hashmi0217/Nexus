import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, DollarSign, Percent, TrendingUp, Briefcase, Calendar, ShieldCheck, Layers, BarChart3, Activity } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export const InvestorDashboard: React.FC = () => {
  // Tabs Configuration State
  const [activeTab, setActiveTab] = useState<'overview' | 'pipeline' | 'logs'>('overview');

  // Mock Data for Investment Portfolio Analytics
  const portfolioSummary = [
    { label: 'Total Capital Deployed', value: '$280,000', icon: <DollarSign size={20} />, change: '+14%', positive: true },
    { label: 'Active Startups Nodes', value: '6 Companies', icon: <Briefcase size={20} />, change: 'Steady', positive: true },
    { label: 'Avg Equity Yield', value: '8.4%', icon: <Percent size={20} />, change: '+1.2%', positive: true },
    { label: 'Escrow Secured Pool', value: '$45,000', icon: <ShieldCheck size={20} />, change: 'Protected', positive: true }
  ];

  const ongoingDeals = [
    { id: 1, company: 'Alpha Cyber-Sec Tech', sector: 'Cybersecurity', ask: '$150,000', equity: '12%', match: '94%', stage: 'Due Diligence' },
    { id: 2, company: 'Nexus Logistics AI', sector: 'SaaS / Automation', ask: '$80,000', equity: '8%', match: '88%', stage: 'Term Sheet Signed' }
  ];

  return (
    <div className="space-y-6 p-2 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Investor Ledger Board</h1>
          <p className="text-gray-600">Track venture metrics, capital distribution parameters, and smart asset pipelines.</p>
        </div>

        {/* --- Dynamic Segment Tabs --- */}
        <div className="flex bg-gray-100 p-1 rounded-xl self-start md:self-center">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
              activeTab === 'overview'
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Layers size={14} />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
              activeTab === 'pipeline'
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <BarChart3 size={14} />
            Pipeline Analytics
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
              activeTab === 'logs'
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Activity size={14} />
            Audit Logs
          </button>
        </div>
      </div>

      {/* Conditional Content Loading Based on Selected Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Analytics Matrix Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolioSummary.map((stat, idx) => (
              <Card key={idx} className="shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <CardBody className="p-4 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</p>
                    <h3 className="text-xl font-bold text-gray-900">{stat.value}</h3>
                    <span className={`text-[11px] font-medium inline-flex items-center gap-0.5 ${stat.positive ? 'text-success-600' : 'text-error-600'}`}>
                      {stat.positive ? <TrendingUp size={12} /> : null} {stat.change}
                    </span>
                  </div>
                  <div className="p-3 bg-primary-50 rounded-xl text-primary-600">
                    {stat.icon}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Visual Capital Analytics Container */}
            <div className="lg:col-span-2">
              <Card className="h-full">
                <CardHeader className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Portfolio Asset Allocation Breakdown</h3>
                    <p className="text-xs text-gray-500">Live deployment performance across sector segments</p>
                  </div>
                  <Badge variant="primary" size="sm">2026 Live Matrix</Badge>
                </CardHeader>
                <CardBody className="flex flex-col justify-between h-[260px] pt-4">
                  <div className="space-y-4 flex-1 justify-center flex flex-col">
                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-gray-700">Cybersecurity & DevOps Labs</span>
                        <span className="text-gray-900 font-bold">40% ($112,000)</span>
                      </div>
                      <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-primary-600 rounded-full" style={{ width: '40%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-gray-700">AI Automation & Data Intelligence</span>
                        <span className="text-gray-900 font-bold font-mono">35% ($98,000)</span>
                      </div>
                      <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-success-600 rounded-full" style={{ width: '35%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-gray-700">Fintech Node Systems</span>
                        <span className="text-gray-900 font-bold">25% ($70,000)</span>
                      </div>
                      <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-warning-500 rounded-full" style={{ width: '25%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-xs text-gray-500">
                    <span>Last transaction processed: 2 hours ago</span>
                    <span onClick={() => setActiveTab('logs')} className="text-primary-600 hover:underline cursor-pointer font-medium">Detailed Audit Logs &rarr;</span>
                  </div>
                </CardBody>
              </Card>
            </div>

            {/* Live Deal Pipelines Panel */}
            <div className="lg:col-span-1">
              <Card className="h-full">
                <CardHeader>
                  <h3 className="text-sm font-bold text-gray-900">Active High-Match Pipeline</h3>
                </CardHeader>
                <CardBody className="space-y-3">
                  {ongoingDeals.map((deal) => (
                    <div key={deal.id} className="p-3 border border-gray-200 hover:border-primary-200 rounded-xl space-y-2 bg-gray-50/50 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-xs font-bold text-gray-900">{deal.company}</h4>
                          <p className="text-[10px] text-gray-500">{deal.sector}</p>
                        </div>
                        <Badge variant="secondary" size="sm">{deal.match} Match</Badge>
                      </div>
                      
                      <div className="flex justify-between items-center text-[11px] pt-1 border-t border-dashed border-gray-200 text-gray-600 font-mono">
                        <span>Ask: <strong className="text-gray-900">{deal.ask}</strong></span>
                        <span>Equity: <strong className="text-gray-900">{deal.equity}</strong></span>
                      </div>

                      <div className="pt-1 flex justify-between items-center">
                        <span className="text-[10px] bg-warning-50 text-warning-700 px-1.5 py-0.5 rounded-md font-medium">{deal.stage}</span>
                        <button className="text-[10px] font-bold text-primary-600 hover:underline">Review Node</button>
                      </div>
                    </div>
                  ))}
                </CardBody>
              </Card>
            </div>
          </div>
        </>
      )}

      {activeTab === 'pipeline' && (
        <Card>
          <CardHeader>
            <h3 className="text-sm font-bold text-gray-900">Extended Deal Pipelines</h3>
            <p className="text-xs text-gray-500">Full visualization parameters for strategic matches.</p>
          </CardHeader>
          <CardBody>
            <div className="p-8 text-center text-sm text-gray-500 border border-dashed rounded-xl">
              Pipeline visualization engine loading... Complete data sets can be customized here.
            </div>
          </CardBody>
        </Card>
      )}

      {activeTab === 'logs' && (
        <Card>
          <CardHeader>
            <h3 className="text-sm font-bold text-gray-900">System Transaction Logs</h3>
            <p className="text-xs text-gray-500">Immutable distribution node logs.</p>
          </CardHeader>
          <CardBody className="space-y-2">
            <div className="text-xs font-mono p-3 bg-gray-50 rounded-lg flex justify-between text-gray-600">
              <span>[2026-07-07 08:12] NODE_DEPLOYED: $112,000 allocation to Cyber Labs.</span>
              <span className="text-success-600 font-bold">SUCCESS</span>
            </div>
            <div className="text-xs font-mono p-3 bg-gray-50 rounded-lg flex justify-between text-gray-600">
              <span>[2026-07-07 05:44] ESCROW_VERIFIED: Secured Pool active.</span>
              <span className="text-success-600 font-bold">SUCCESS</span>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
};