
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ServiceForm from './components/ServiceForm';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import RegistrationForm from './components/RegistrationForm';
import ForgetPassword from './components/ForgetPassword';
import ChatAssistant from './components/ChatAssistant';
import Receipt from './components/Receipt';
import { ViewState, Service, Application, FormData, User } from './types';
import { SERVICES as INITIAL_SERVICES } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState<Application | null>(null);
  const [searchError, setSearchError] = useState(false);
  
  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('dos_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('dos_applications');
    return saved ? JSON.parse(saved) : [];
  });

  const [retailers, setRetailers] = useState<User[]>(() => {
    const saved = localStorage.getItem('dos_retailers');
    return saved ? JSON.parse(saved) : [
      { 
        id: '1', 
        username: 'admin', 
        role: 'admin', 
        fullName: 'Amit Kumar',
        email: 'kamit961586@gmail.com',
        mobileNumber: '9064752831',
        status: 'Active'
      }
    ];
  });

  const [lastSubmittedApp, setLastSubmittedApp] = useState<Application | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    localStorage.setItem('dos_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('dos_retailers', JSON.stringify(retailers));
  }, [retailers]);

  useEffect(() => {
    localStorage.setItem('dos_services', JSON.stringify(services));
  }, [services]);

  const handleAddService = (newService: Service) => {
    setServices(prev => [...prev, newService]);
  };

  const handleUpdateService = (updatedService: Service) => {
    setServices(prev => prev.map(s => s.id === updatedService.id ? updatedService : s));
  };

  const handleDeleteService = (id: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      setServices(prev => prev.filter(s => s.id !== id));
    }
  };

  const calculateFinalPrice = (originalPrice: number) => {
    if (!currentUser) return originalPrice;
    if (currentUser.role === 'admin') return 0;
    if (currentUser.role === 'retailer') return Math.round(originalPrice * 0.9);
    return originalPrice;
  };

  const handleApply = (service: Service) => {
    setSelectedService(service);
    setView('form');
  };

  const handleLogin = (user: User) => {
    const foundUser = retailers.find(r => r.username === user.username) || user;
    setCurrentUser(foundUser);
    setView(foundUser.role === 'admin' ? 'admin' : 'home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedService(null);
    setView('home');
  };

  const handleResetPassword = (mobile: string, newPass: string) => {
    setRetailers(prev => prev.map(r => 
      r.mobileNumber === mobile ? { ...r, customPassword: newPass } : r
    ));
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handleUpdateApplicationStatus = async (id: string, status: 'Processed' | 'Approved' | 'Rejected', processedFile?: File, remark?: string) => {
    let processedDocumentUrl = '';
    let processedDocumentName = '';

    if (processedFile) {
      try {
        processedDocumentUrl = await fileToBase64(processedFile);
        processedDocumentName = processedFile.name;
      } catch (e) {
        console.error("Processed file conversion failed", e);
      }
    }

    setApplications(prev => {
      const updated = prev.map(app => 
        app.id === id 
          ? { 
              ...app, 
              status, 
              processedDocumentUrl: processedDocumentUrl || app.processedDocumentUrl,
              processedDocumentName: processedDocumentName || app.processedDocumentName,
              remark: remark || app.remark
            } 
          : app
      );
      
      // Sync tracking search result if active
      if (searchResult && searchResult.id === id) {
        const syncedApp = updated.find(a => a.id === id);
        if (syncedApp) setSearchResult(syncedApp);
      }
      
      return updated;
    });
  };

  const handleAssignApplication = (appId: string, retailerId: string) => {
    const retailer = retailers.find(r => r.id === retailerId);
    if (!retailer) return;

    setApplications(prev => prev.map(app => 
      app.id === appId 
        ? { ...app, assignedToId: retailer.id, assignedToName: retailer.fullName } 
        : app
    ));
    alert(`Application ${appId} assigned to ${retailer.fullName}`);
  };

  const handleUpdateRetailerStatus = (id: string, status: 'Active' | 'Rejected') => {
    setRetailers(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const handleAddRetailer = (retailer: User) => {
    setRetailers(prev => [...prev, retailer]);
    alert(retailer.status === 'Pending' ? 'Registration submitted for review.' : 'Registration successful.');
    setView('login');
  };

  const handleFormSubmit = async (data: FormData) => {
    const finalPrice = calculateFinalPrice(selectedService?.price || 0);
    
    let documentUrl = '';
    let photoUrl = '';
    let signatureUrl = '';

    try {
      if (data.document) documentUrl = await fileToBase64(data.document);
      if (data.photo) photoUrl = await fileToBase64(data.photo);
      if (data.signature) signatureUrl = await fileToBase64(data.signature);
    } catch (e) { console.error(e); }

    const newApp: Application = {
      id: 'DOS-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      serviceId: selectedService?.id || 'unknown',
      serviceName: selectedService?.title || 'Service',
      fullName: data.fullName,
      dob: data.dob,
      fatherName: data.fatherName,
      mobileNumber: data.mobileNumber,
      status: 'Pending',
      amountPaid: finalPrice,
      userId: currentUser?.id,
      roleAtSubmission: currentUser?.role || 'citizen',
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      }),
      documentName: data.document?.name || 'document.pdf',
      documentUrl,
      photoName: data.photo?.name,
      photoUrl,
      signatureName: data.signature?.name,
      signatureUrl,
      rationType: data.rationType,
      additionalNames: data.additionalNames.filter(n => n.trim() !== ''),
      addressInfo: {
        state: data.state, block: data.block, anumandal: data.anumandal,
        panchayat: data.panchayat, postOffice: data.postOffice, pinCode: data.pinCode
      },
      landInfo: {
        district: data.district, anchal: data.anchal, halka: data.halka, mauja: data.mauja
      }
    };

    setApplications(prev => [newApp, ...prev]);
    setLastSubmittedApp(newApp);
    setShowSuccess(true);
    setView('receipt');
    setSelectedService(null);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const handleSearch = () => {
    const result = applications.find(a => a.id.toUpperCase() === searchId.toUpperCase().trim());
    if (result) {
      setSearchResult(result);
      setSearchError(false);
    } else {
      setSearchResult(null);
      setSearchError(true);
    }
  };

  const handleDownloadDoc = (url?: string, name?: string) => {
    if (!url) return alert("Document not available.");
    const link = document.createElement('a');
    link.href = url;
    link.download = name || 'Seva_Document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const assignedTasks = applications.filter(app => 
    currentUser?.role === 'retailer' && app.assignedToId === currentUser.id && app.status === 'Pending'
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navigation currentView={view} setView={setView} currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {showSuccess && view !== 'receipt' && (
          <div className="mb-8 bg-green-50 border border-green-200 p-4 rounded-xl flex items-center space-x-3 text-green-800 animate-in fade-in slide-in-from-top-4">
            <i className="fa-solid fa-circle-check text-xl"></i>
            <div><p className="font-bold">Application Submitted!</p></div>
            <button onClick={() => setShowSuccess(false)} className="ml-auto p-1"><i className="fa-solid fa-xmark"></i></button>
          </div>
        )}

        {view === 'home' && (
          <div className="space-y-12">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-bold mb-4">
                <i className={`fa-solid ${currentUser ? 'fa-circle-user' : 'fa-earth-asia'}`}></i>
                {currentUser ? `Officer ${currentUser.fullName}` : 'Official Citizen Portal Access'}
              </div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">Digital Online Seva <span className="text-blue-600">Simplified</span></h1>
              <p className="text-lg text-slate-600">Official gateway for Aadhar, PAN, Land Records, and specialized Revenue documents.</p>
            </div>

            {assignedTasks.length > 0 && (
              <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl">
                 <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><i className="fa-solid fa-briefcase"></i> Assigned Tasks ({assignedTasks.length})</h2>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   {assignedTasks.map(app => (
                     <div key={app.id} className="bg-white/10 p-4 rounded-2xl border border-white/20">
                        <div className="flex justify-between text-[10px] font-black opacity-80 mb-2"><span>#{app.id}</span><span>{app.serviceName}</span></div>
                        <h4 className="font-bold truncate">{app.fullName}</h4>
                        <button onClick={() => setView('admin')} className="mt-4 w-full bg-white text-indigo-600 py-2 rounded-xl text-xs font-bold">Process Now</button>
                     </div>
                   ))}
                 </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div key={service.id} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col">
                  <div className="flex justify-between mb-6">
                    <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg`}><i className={service.icon}></i></div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Processing Fee</p>
                      <p className="text-lg font-black text-slate-800">{calculateFinalPrice(service.price) === 0 ? 'FREE' : `₹${calculateFinalPrice(service.price)}`}</p>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-slate-500 text-sm mb-8 flex-grow">{service.description}</p>
                  <button onClick={() => handleApply(service)} className="w-full py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors">Apply Now</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'status' && (
          <div className="max-w-2xl mx-auto py-12">
            {!searchResult ? (
              <div className="text-center space-y-8">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl mx-auto"><i className="fa-solid fa-magnifying-glass"></i></div>
                <h2 className="text-3xl font-extrabold text-slate-900">Track My Application</h2>
                <div className="flex gap-2">
                  <input type="text" placeholder="Enter Reference ID (DOS-XXXXXX)" className={`flex-1 px-5 py-4 rounded-xl border-2 font-mono font-bold uppercase ${searchError ? 'border-red-300 bg-red-50' : 'border-slate-200'}`} value={searchId} onChange={(e) => setSearchId(e.target.value)} />
                  <button onClick={handleSearch} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold">Check</button>
                </div>
                {searchError && <p className="text-red-500 text-sm font-bold">No application found with this ID.</p>}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden animate-in zoom-in-95">
                 <div className={`${searchResult.status === 'Approved' ? 'bg-green-600' : searchResult.status === 'Rejected' ? 'bg-red-600' : 'bg-blue-600'} p-8 text-white text-center`}>
                    <h3 className="text-2xl font-black uppercase tracking-tight">{searchResult.status === 'Processed' ? 'FINAL REVIEW' : searchResult.status}</h3>
                    <p className="text-xs font-mono opacity-80">Reference: {searchResult.id}</p>
                 </div>
                 <div className="p-8 space-y-8">
                    <div className="grid grid-cols-2 gap-y-6 pb-6 border-b border-slate-100">
                       <DetailItem label="Applicant" value={searchResult.fullName} />
                       <DetailItem label="Service" value={searchResult.serviceName} align="right" />
                       <DetailItem label="Submission" value={searchResult.submittedAt} />
                       <DetailItem label="Status Detail" value={searchResult.status} align="right" />
                    </div>
                    
                    {searchResult.remark && (
                      <div className={`p-4 rounded-2xl border ${searchResult.status === 'Rejected' ? 'bg-red-50 border-red-100 text-red-800' : 'bg-slate-50 border-slate-100'}`}>
                         <p className="text-[10px] font-black uppercase mb-1">Official Remarks</p>
                         <p className="text-sm font-medium">{searchResult.remark}</p>
                      </div>
                    )}

                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital Documents</h4>
                       <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="flex items-center gap-3"><i className="fa-solid fa-file-pdf text-blue-500"></i><p className="text-sm font-bold truncate max-w-[150px]">{searchResult.documentName}</p></div>
                          <button onClick={() => handleDownloadDoc(searchResult.documentUrl, searchResult.documentName)} className="text-blue-600 text-sm font-bold"><i className="fa-solid fa-download"></i></button>
                       </div>
                       
                       {searchResult.processedDocumentUrl && (
                         <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-3 text-emerald-700"><i className="fa-solid fa-certificate text-xl"></i><div><p className="text-sm font-bold">Official Certificate</p><p className="text-[10px] opacity-70">Processed & Signed</p></div></div>
                            <button onClick={() => handleDownloadDoc(searchResult.processedDocumentUrl, searchResult.processedDocumentName)} className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">Download Result</button>
                         </div>
                       )}
                    </div>
                    
                    <button onClick={() => { setSearchResult(null); setSearchId(''); }} className="w-full bg-slate-100 py-4 rounded-2xl font-bold text-slate-600">Check Another</button>
                 </div>
              </div>
            )}
          </div>
        )}

        {view === 'login' && <Login onLogin={handleLogin} onCancel={() => setView('home')} registeredRetailers={retailers} setView={setView} />}
        {view === 'register' && <RegistrationForm onRegister={handleAddRetailer} onCancel={() => setView('login')} />}
        {view === 'forget-password' && <ForgetPassword registeredRetailers={retailers} onResetSuccess={handleResetPassword} onCancel={() => setView('login')} />}
        {view === 'form' && selectedService && <ServiceForm service={selectedService} onSubmit={handleFormSubmit} onCancel={() => setView('home')} currentUser={currentUser} />}
        {view === 'receipt' && lastSubmittedApp && <Receipt application={lastSubmittedApp} onClose={() => setView('home')} />}
        {view === 'admin' && currentUser && (
          <AdminPanel 
            applications={currentUser.role === 'admin' ? applications : applications.filter(a => a.assignedToId === currentUser.id)} 
            registeredRetailers={retailers} services={services} onAddService={handleAddService} onUpdateService={handleUpdateService} onDeleteService={handleDeleteService} onUpdateStatus={handleUpdateApplicationStatus} onUpdateRetailerStatus={handleUpdateRetailerStatus} onAssignTask={handleAssignApplication} onAddRetailer={handleAddRetailer} currentUser={currentUser} onLogout={handleLogout} 
          />
        )}
      </main>

      <Footer />
      <ChatAssistant />
    </div>
  );
};

const DetailItem: React.FC<{label: string, value: string, align?: 'left' | 'right'}> = ({label, value, align = 'left'}) => (
  <div className={align === 'right' ? 'text-right' : ''}>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</p>
    <p className="text-sm font-bold text-slate-800">{value}</p>
  </div>
);

export default App;
