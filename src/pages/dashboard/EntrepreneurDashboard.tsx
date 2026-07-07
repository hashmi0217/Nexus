import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Bell, Calendar, TrendingUp, AlertCircle, PlusCircle, Wallet, ArrowUpRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { CollaborationRequestCard } from '../../components/collaboration/CollaborationRequestCard';
import { InvestorCard } from '../../components/investor/InvestorCard';
import { useAuth } from '../../context/AuthContext';
import { CollaborationRequest } from '../../types';
import { getRequestsForEntrepreneur } from '../../data/collaborationRequests';
import { investors } from '../../data/users';

export const EntrepreneurDashboard: React.FC = () => {
  const { user } = useAuth();
  const [collaborationRequests, setCollaborationRequests] = useState<CollaborationRequest[]>([]);
  const [recommendedInvestors, setRecommendedInvestors] = useState(investors.slice(0, 3));
  
  // Week 3 - Milestone 5: Wallet and Fund Transfer State
  const [walletBalance, setWalletBalance] = useState<number>(45000);
  const [transactions, setTransactions] = useState([
    { id: 'TXN-9081', investor: 'Alpha Cyber-Sec Tech', amount: 25000, date: '2026-07-05', status: 'Completed' },
    { id: 'TXN-8842', investor: 'Delta Ventures', amount: 20000, date: '2026-07-02', status: 'Completed' }
  ]);

  useEffect(() => {
    if (user) {
      const requests = getRequestsForEntrepreneur(user.id);
      setCollaborationRequests(requests);
    }
  }, [user]);
  
  const handleRequestStatusUpdate = (requestId: string, status: 'accepted' | 'rejected') => {
    setCollaborationRequests(prevRequests => 
      prevRequests.map(req => 
        req.id === requestId ? { ...req, status } : req
      )
    );
  };
  
  if (!user) return null;
  
  const pendingRequests = collaborationRequests.filter(req => req.status === 'pending');
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome, {user.name}</h1>
          <p className="text-gray-600">Here's what's happening with your startup today</p>
        </div>
        
        <Link to="/investors">
          <Button leftIcon={<PlusCircle size={18} />}>
            Find Investors
          </Button>
        </Link>
      </div>
      
      {/* Week 3 - Milestone 5: Dynamic Funding Overview Wallet Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1 bg-gradient-to-br from-primary-700 to-primary-900 text-white shadow-lg border-none">
          <CardBody className="p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-primary-100 uppercase tracking-wider">Escrow Funding Wallet</span>
              <Wallet className="text-primary-200" size={24} />
            </div>
            <h2 className="text-3xl font-bold font-mono">${walletBalance.toLocaleString()}</h2>
            <p className="text-xs text-primary-200 mt-2">Active deployment pool verified & secured</p>
          </CardBody>
        </Card>

        {/* Existing Summary Cards Shifted/Adapted */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-primary-50 border border-primary-100">
            <CardBody className="p-4 flex items-center">
              <div className="p-3 bg-primary-100 rounded-full mr-4 text-primary-700"><Bell size={20} /></div>
              <div>
                <p className="text-xs font-semibold text-primary-700 uppercase">Pending Requests</p>
                <h3 className="text-xl font-bold text-primary-900">{pendingRequests.length}</h3>
              </div>
            </CardBody>
          </Card>
          
          <Card className="bg-secondary-50 border border-secondary-100">
            <CardBody className="p-4 flex items-center">
              <div className="p-3 bg-secondary-100 rounded-full mr-4 text-secondary-700"><Users size={20} /></div>
              <div>
                <p className="text-xs font-semibold text-secondary-700 uppercase">Connections</p>
                <h3 className="text-xl font-bold text-secondary-900">
                  {collaborationRequests.filter(req => req.status === 'accepted').length}
                </h3>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-success-50 border border-success-100">
            <CardBody className="p-4 flex items-center">
              <div className="p-3 bg-green-100 rounded-full mr-4 text-success-700"><TrendingUp size={20} /></div>
              <div>
                <p className="text-xs font-semibold text-success-700 uppercase">Profile Views</p>
                <h3 className="text-xl font-bold text-success-900">24</h3>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Collaboration requests */}
          <Card>
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">Collaboration Requests</h2>
              <Badge variant="primary">{pendingRequests.length} pending</Badge>
            </CardHeader>
            <CardBody>
              {collaborationRequests.length > 0 ? (
                <div className="space-y-4">
                  {collaborationRequests.map(request => (
                    <CollaborationRequestCard
                      key={request.id}
                      request={request}
                      onStatusUpdate={handleRequestStatusUpdate}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                    <AlertCircle size={24} className="text-gray-500" />
                  </div>
                  <p className="text-gray-600">No collaboration requests yet</p>
                </div>
              )}
            </CardBody>
          </Card>

          {/* Week 3 - Milestone 5: Simulated Funding Ledger Table */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-medium text-gray-900">Funding & Distribution Ledger</h2>
              <p className="text-xs text-gray-500">Real-time status of equity-capital assets transferred via escrow nodes.</p>
            </CardHeader>
            <CardBody className="p-0 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-xs font-semibold text-gray-500 border-b border-gray-100">
                    <th className="p-4">Transaction ID</th>
                    <th className="p-4">Investor Source</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Date stamp</th>
                    <th className="p-4 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-gray-100 font-mono">
                  {transactions.map((txn) => (
                    <tr key={txn.id} className="hover:bg-gray-50/50">
                      <td className="p-4 font-bold text-gray-700">{txn.id}</td>
                      <td className="p-4 font-sans text-gray-900 font-medium">{txn.investor}</td>
                      <td className="p-4 text-success-600 font-bold">+${txn.amount.toLocaleString()}</td>
                      <td className="p-4 text-gray-500">{txn.date}</td>
                      <td className="p-4 text-right">
                        <span className="bg-success-50 text-success-700 px-2 py-0.5 rounded-md font-semibold font-sans">{txn.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardBody>
          </Card>
        </div>
        
        {/* Recommended investors */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">Recommended Investors</h2>
              <Link to="/investors" className="text-sm font-medium text-primary-600 hover:text-primary-500">
                View all
              </Link>
            </CardHeader>
            <CardBody className="space-y-4">
              {recommendedInvestors.map(investor => (
                <InvestorCard
                  key={investor.id}
                  investor={investor}
                  showActions={false}
                />
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};