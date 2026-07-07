import React, { useState, useRef, useEffect } from 'react';
import { FileText, Upload, Download, Trash2, Share2, Eye, PenTool, CheckCircle2, X } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

interface DocumentItem {
  id: number;
  name: string;
  type: string;
  size: string;
  lastModified: string;
  shared: boolean;
  status: 'Draft' | 'In Review' | 'Signed';
}

export const DocumentsPage: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>([
    { id: 1, name: 'Pitch Deck 2024.pdf', type: 'PDF', size: '2.4 MB', lastModified: '2024-02-15', shared: true, status: 'In Review' },
    { id: 2, name: 'Financial Projections.xlsx', type: 'Spreadsheet', size: '1.8 MB', lastModified: '2024-02-10', shared: false, status: 'Draft' },
    { id: 3, name: 'Business Plan.docx', type: 'Document', size: '3.2 MB', lastModified: '2024-02-05', shared: true, status: 'Signed' },
    { id: 4, name: 'Market Research.pdf', type: 'PDF', size: '5.1 MB', lastModified: '2024-01-28', shared: false, status: 'Draft' }
  ]);

  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [isSigning, setIsSigning] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawing = useRef(false);

  const getStatusBadge = (status: DocumentItem['status']) => {
    switch (status) {
      case 'Signed': return <Badge variant="success" size="sm"><CheckCircle2 size={12} className="mr-1" /> Signed</Badge>;
      case 'In Review': return <Badge variant="warning" size="sm">In Review</Badge>;
      default: return <Badge variant="secondary" size="sm">Draft</Badge>;
    }
  };

  // --- Mobile Touch Mechanics Handling Trigger ---
  useEffect(() => {
    if (isSigning && canvasRef.current) {
      const canvas = canvasRef.current;
      
      const preventDefault = (e: TouchEvent) => {
        if (e.target === canvas) e.preventDefault();
      };
      
      // Mobile screen scroll blocks coordinate mapping lines
      document.body.addEventListener('touchstart', preventDefault, { passive: false });
      document.body.addEventListener('touchmove', preventDefault, { passive: false });
      document.body.addEventListener('touchend', preventDefault, { passive: false });

      return () => {
        document.body.removeEventListener('touchstart', preventDefault);
        document.body.removeEventListener('touchmove', preventDefault);
        document.body.removeEventListener('touchend', preventDefault);
      };
    }
  }, [isSigning]);

  // --- Interactive E-Signature Pad Functionality (Mouse + Touch Screen Support) ---
  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();

    if ('touches' in e) {
      if (e.touches.length === 0) return { x: 0, y: 0 };
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    isDrawing.current = true;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#2563eb';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSignature(true);
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const saveSignature = () => {
    if (!selectedDoc) return;
    setDocuments(documents.map(doc => 
      doc.id === selectedDoc.id ? { ...doc, status: 'Signed' as const } : doc
    ));
    setIsSigning(false);
    setSelectedDoc(null);
    alert(`Document "${selectedDoc.name}" has been successfully signed digitally!`);
  };

  return (
    <div className="space-y-6 animate-fade-in relative w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Chamber</h1>
          <p className="text-gray-600 text-sm">Review deals, track contracts, and countersign pitch decks</p>
        </div>
        <Button leftIcon={<Upload size={18} />} className="w-full sm:w-auto">
          Upload Document
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Storage Info Pane */}
        <Card className="lg:col-span-1 h-fit w-full">
          <CardHeader>
            <h2 className="text-lg font-medium text-gray-900">Storage</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Used</span>
                <span className="font-medium text-gray-900">12.5 GB</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full w-full">
                <div className="h-2 bg-primary-600 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Available</span>
                <span className="font-medium text-gray-900">7.5 GB</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Quick Access</h3>
              <div className="space-y-1">
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex justify-between">
                  <span>Recent Files</span>
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
                  Shared with Me
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
                  Starred
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
                  Trash
                </button>
              </div>
            </div>
          </CardBody>
        </Card>
        
        {/* Document List Pane */}
        <div className="lg:col-span-3 w-full overflow-hidden">
          <Card className="w-full">
            <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-lg font-medium text-gray-900">All Collaboration Vault Files</h2>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button variant="outline" size="sm" className="flex-1 sm:flex-initial">Sort by</Button>
                <Button variant="outline" size="sm" className="flex-1 sm:flex-initial">Filter</Button>
              </div>
            </CardHeader>
            <CardBody className="p-0 sm:p-6">
              <div className="divide-y divide-gray-100 sm:space-y-2 sm:divide-y-0">
                {documents.map(doc => (
                  <div
                    key={doc.id}
                    className="flex flex-col sm:flex-row sm:items-center p-4 hover:bg-gray-50 border border-transparent hover:border-gray-100 rounded-lg transition-all duration-200 gap-4"
                  >
                    <div className="flex items-center flex-1 min-w-0">
                      <div className="p-2 bg-primary-50 rounded-lg mr-4 shrink-0">
                        <FileText size={24} className="text-primary-600" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-medium text-gray-900 truncate max-w-[180px] sm:max-w-xs">{doc.name}</h3>
                          {doc.shared && <Badge variant="secondary" size="sm">Shared</Badge>}
                          {getStatusBadge(doc.status)}
                        </div>
                        
                        <div className="flex items-center gap-2 sm:gap-4 mt-1 text-xs sm:text-sm text-gray-500 flex-wrap">
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>{doc.size}</span>
                          <span>•</span>
                          <span className="truncate">Mod: {doc.lastModified}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Action Panel Group */}
                    <div className="flex items-center justify-between sm:justify-end gap-2 pt-2 sm:pt-0 border-t sm:border-0 border-gray-100">
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<Eye size={14} />}
                        onClick={() => { setSelectedDoc(doc); setIsSigning(false); }}
                        className="flex-1 sm:flex-initial"
                      >
                        Preview
                      </Button>

                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" className="p-2" aria-label="Download">
                          <Download size={18} />
                        </Button>
                        <Button variant="ghost" size="sm" className="p-2" aria-label="Share">
                          <Share2 size={18} />
                        </Button>
                        <Button variant="ghost" size="sm" className="p-2 text-error-600 hover:text-error-700" aria-label="Delete">
                          <Trash2 size={18} />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* MILESTONE 4 MODAL CHAMBER: PREVIEW & E-SIGNATURE WORKFLOW */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-scale-in">
            {/* Modal Header */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-2 min-w-0">
                <FileText size={20} className="text-primary-600 shrink-0" />
                <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate">{selectedDoc.name}</h3>
              </div>
              <button onClick={() => setSelectedDoc(null)} className="p-1 hover:bg-gray-200 rounded-full text-gray-500 shrink-0"><X size={18} /></button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <div className="bg-gray-100/70 border border-dashed border-gray-300 rounded-xl p-4 sm:p-8 text-center space-y-2">
                <FileText size={40} className="mx-auto text-gray-400" />
                <h4 className="font-medium text-gray-800 text-sm sm:text-base">Secure Document View Frame</h4>
                <p className="text-[11px] sm:text-xs text-gray-500 max-w-md mx-auto">
                  This file ({selectedDoc.size}) is loaded under complete end-to-end encryption. You can review and verify compliance layout nodes before applying your digital ledger authentication signature.
                </p>
              </div>

              {!isSigning ? (
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-primary-50 rounded-lg border border-primary-100 gap-3">
                  <div className="text-xs text-primary-900">
                    <p className="font-semibold">Document Status: {selectedDoc.status}</p>
                    <p className="text-primary-700">Requires signature verification for deal closing.</p>
                  </div>
                  {selectedDoc.status !== 'Signed' ? (
                    <Button leftIcon={<PenTool size={14} />} size="sm" className="w-full sm:w-auto" onClick={() => setIsSigning(true)}>Sign Document</Button>
                  ) : (
                    <span className="text-xs text-success-700 font-medium flex items-center gap-1"><CheckCircle2 size={14} /> Document Signed</span>
                  )}
                </div>
              ) : (
                /* DIGITAL SIGNATURE PAD INTERACTIVE BOX */
                <div className="space-y-3 pt-2 border-t border-gray-100">
                  <div className="flex justify-between items-baseline">
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">Draw Digital Signature</label>
                    <button onClick={clearSignature} className="text-xs text-error-600 hover:underline">Clear Canvas</button>
                  </div>
                  
                  <div className="border border-gray-300 rounded-lg bg-gray-50 overflow-hidden cursor-crosshair">
                    <canvas 
                      ref={canvasRef}
                      width={600}
                      height={180}
                      className="w-full bg-white touch-none"
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                    />
                  </div>
                  <p className="text-[11px] text-gray-400">Hold left click or use touch gestures to draw your signature trace inside the boundaries.</p>

                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" size="sm" onClick={() => setIsSigning(false)}>Cancel</Button>
                    <Button size="sm" disabled={!hasSignature} onClick={saveSignature}>Apply Signature</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};