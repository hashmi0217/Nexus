import React, { useState } from 'react';
import { DollarSign, Percent, TrendingUp, Briefcase, ShieldCheck, Layers, BarChart3, Activity, CreditCard } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Toast } from '../../components/ui/Toast';

export const InvestorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'pipeline' | 'logs'>('overview');
  const [showToast, setShowToast] = useState<string | null>(null);

  const [escrowPool, setEscrowPool] = useState<number>(45000);
  const [totalDeployed, setTotalDeployed] = useState<number>(280000);
  const [fundingLogs, setFundingLogs] = useState([
    { timestamp: '2026-07-07 08:12', msg: 'NODE_DEPLOYED: $112,000 allocation to Cyber Labs.', type: 'SUCCESS' },
    { timestamp: '2026-07-07 05:44', msg: 'ESCROW_VERIFIED: Secured Pool active.', type: 'SUCCESS' }
  ]);

  const [ongoingDeals, setOngoingDeals] = useState([
    { id: 1, company: 'Alpha Cyber-Sec Tech', sector: 'Cybersecurity', ask: 150000, askStr: '$150,000', equity: '12%', match: '94%', stage: 'Due Diligence', deployed: false },
    { id: 2, company: 'Nexus Logistics AI', sector: 'SaaS / Automation', ask: 80000, askStr: '$80,000', equity: '8%', match: '88%', stage: 'Term Sheet Signed', deployed: false }
  ]);

  const handleDeployCapital = (dealId: number, companyName: string, amount: number) => {
    setOngoingDeals(prev => prev.map(deal => deal.id === dealId ? { ...deal, stage: 'Funded', deployed: true } : deal));
    setTotalDeployed(prev => prev + amount);
    setEscrowPool(prev => (prev >= 20000 ? prev - 20000 : 0));
    
    const timeNow = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setFundingLogs(prev => [
      { timestamp: timeNow, msg: `CAPITAL_TRANSFER: Disbursed seed node to ${companyName} totaling $${amount.toLocaleString()}`, type: 'SUCCESS' },
      ...prev
    ]);

    setShowToast(`Success: $${amount.toLocaleString()} deployed to ${companyName}`);
  };

  const portfolioSummary = [
    { label: 'Total Capital Deployed', value: `$${totalDeployed.toLocaleString()}`, icon: <DollarSign size={20} />, change: '+14%', positive: true },
    { label: 'Active Startups Nodes', value: '6 Companies', icon: <Briefcase size={20} />, change: 'Steady', positive: true },
    { label: 'Avg Equity Yield', value: '8.4%', icon: <Percent size={20} />, change: '+1.2%', positive: true },
    { label: 'Escrow Secured Pool', value: `$${escrowPool.toLocaleString()}`, icon: <ShieldCheck size={20} />, change: 'Protected', positive: true }
  ];

  return (
    <div className="space-y-6 p-2 animate-fade-in">
      {showToast && <Toast message={showToast} onClose={() => setShowToast(null)} />}
      
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Investor Ledger Board</h1>
          <p className="text-gray-600">Track venture metrics, capital distribution parameters, and smart asset pipelines.</p>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-xl self-start md:self-center">
          <button onClick={() => setActiveTab('overview')} className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg ${activeTab === 'overview' ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-600'}`}>
            <Layers size={14} /> Overview
          </button>
          <button onClick={() => setActiveTab('pipeline')} className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg ${activeTab === 'pipeline' ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-600'}`}>
            <BarChart3 size={14} /> Pipeline
          </button>
          <button onClick={() => setActiveTab('logs')} className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg ${activeTab === 'logs' ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-600'}`}>
            <Activity size={14} /> Audit Logs
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolioSummary.map((stat, idx) => (
                <Card key={idx}>
                  <CardBody className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 uppercase">{stat.label}</p>
                      <h3 className="text-xl font-bold">{stat.value}</h3>
                    </div>
                    <div className="p-3 bg-primary-50 rounded-xl text-primary-600">{stat.icon}</div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader><h3 className="text-sm font-bold">Active High-Match Pipeline</h3></CardHeader>
              <CardBody className="space-y-3">
                {ongoingDeals.map((deal) => (
                  <div key={deal.id} className="p-3 border rounded-xl space-y-2 bg-gray-50/50">
                    <div className="flex justify-between items-start">
                      <div><h4 className="text-xs font-bold">{deal.company}</h4><p className="text-[10px] text-gray-500">{deal.sector}</p></div>
                      <Badge variant={deal.deployed ? "success" : "secondary"}>{deal.deployed ? "Funded" : `${deal.match} Match`}</Badge>
                    </div>
                    {!deal.deployed ? (
                      <button onClick={() => handleDeployCapital(deal.id, deal.company, deal.ask)} className="w-full text-[10px] flex items-center justify-center gap-1 font-bold bg-primary-600 text-white px-2 py-1.5 rounded-md">
                        <CreditCard size={10} /> Release Capital
                      </button>
                    ) : <span className="text-[10px] font-semibold text-gray-400">Disbursed</span>}
                  </div>
                ))}
              </CardBody>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <Card>
          <CardHeader><h3 className="text-sm font-bold">System Transaction Logs</h3></CardHeader>
          <CardBody>
            {fundingLogs.map((log, idx) => (
              <div key={idx} className="text-xs font-mono p-3 bg-gray-50 rounded-lg mb-2">
                [{log.timestamp}] {log.msg} - <span className="text-success-600">{log.type}</span>
              </div>
            ))}
          </CardBody>
        </Card>
      )}
    </div>
  );
};