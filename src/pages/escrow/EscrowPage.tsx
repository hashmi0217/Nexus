import React, { useState } from 'react';
import { ShieldCheck, ArrowUpRight, DollarSign, Clock, CheckCircle2, AlertCircle, RefreshCw, Key } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

interface MilestonePayment {
  id: number;
  title: string;
  amount: string;
  status: 'Released' | 'Locked in Escrow' | 'Pending Approval';
  dueDate: string;
}

export const EscrowPage: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [milestones, setMilestones] = useState<MilestonePayment[]>([
    { id: 1, title: 'Milestone 1: MVP Core Architecture Deployment', amount: '$15,000', status: 'Released', dueDate: '2026-05-10' },
    { id: 2, title: 'Milestone 2: Security Audit & Penetration Testing Layout', amount: '$20,000', status: 'Pending Approval', dueDate: '2026-07-20' },
    { id: 3, title: 'Milestone 3: Global Beta Launch & User Acquisition Node', amount: '$25,000', status: 'Locked in Escrow', dueDate: '2026-09-15' },
  ]);

  const handleReleaseFunds = (id: number) => {
    setIsProcessing(true);
    
    setTimeout(() => {
      setMilestones(prev => prev.map(m => m.id === id ? { ...m, status: 'Released' as const } : m));
      setIsProcessing(false);
      alert("Escrow Protocol Executed: Funds securely routed to the startup core account!");
    }, 2000);
  };

  return (
    <div className="space-y-6 p-2 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="text-primary-600" size={28} /> Secure Escrow Vault
          </h1>
          <p className="text-gray-600">Multi-signature tokenized contract protection for safe capital distribution</p>
        </div>
        <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-lg border border-gray-200">
          <Key size={16} className="text-gray-500" />
          <span className="text-xs font-mono text-gray-700">Vault ID: #ESC-9920-X</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-primary-600 shadow-sm">
          <CardBody className="flex items-center p-6">
            <div className="p-3 bg-primary-50 rounded-xl mr-4 text-primary-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">Total Locked Capital</p>
              <h3 className="text-2xl font-bold text-gray-900">$45,000</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-success-600 shadow-sm">
          <CardBody className="flex items-center p-6">
            <div className="p-3 bg-success-50 rounded-xl mr-4 text-success-600"><CheckCircle2 size={24} /></div>
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">Total Released Funds</p>
              <h3 className="text-2xl font-bold text-gray-900">$15,000</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-warning-600 shadow-sm">
          <CardBody className="flex items-center p-6">
            <div className="p-3 bg-warning-50 rounded-xl mr-4 text-warning-600"><Clock size={24} /></div>
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">Pending Audits</p>
              <h3 className="text-2xl font-bold text-gray-900">1 Smart Contract</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Milestone-Based Smart Capital Distribution</h2>
          <p className="text-xs text-gray-500">Funds are dynamically released only when compliance parameters are fulfilled by the developer team.</p>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            {milestones.map((m) => (
              <div 
                key={m.id} 
                className={`p-4 border rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all ${
                  m.status === 'Released' ? 'bg-gray-50/50 border-gray-200' : 'bg-white border-gray-300 shadow-sm'
                }`}
              >
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-bold text-gray-900 text-sm">{m.title}</h4>
                    {m.status === 'Released' && <Badge variant="success" size="sm">Released to Account</Badge>}
                    {m.status === 'Pending Approval' && <Badge variant="warning" size="sm">Awaiting Release Sign</Badge>}
                    {m.status === 'Locked in Escrow' && <Badge variant="secondary" size="sm">Locked Pool</Badge>}
                  </div>
                  <div className="flex gap-4 text-xs text-gray-500 font-mono">
                    <span>Target Date: {m.dueDate}</span>
                    <span className="font-semibold text-gray-700">Allocation: {m.amount}</span>
                  </div>
                </div>

                <div>
                  {m.status === 'Pending Approval' && (
                    <Button 
                      size="sm" 
                      leftIcon={isProcessing ? <RefreshCw size={14} className="animate-spin" /> : <ArrowUpRight size={14} />}
                      disabled={isProcessing}
                      onClick={() => handleReleaseFunds(m.id)}
                    >
                      {isProcessing ? 'Verifying Ledger...' : 'Approve & Release'}
                    </Button>
                  )}
                  {m.status === 'Released' && (
                    <span className="text-xs text-success-600 font-semibold flex items-center gap-1">
                      <CheckCircle2 size={14} /> Settlement Complete
                    </span>
                  )}
                  {m.status === 'Locked in Escrow' && (
                    <span className="text-xs text-gray-400 flex items-center gap-1 font-mono">
                      <AlertCircle size={14} /> Locked Asset Structure
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};