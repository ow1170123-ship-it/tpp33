import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  ChevronDown, 
  ChevronRight, 
  FileEdit, 
  Users, 
  Search, 
  Wrench, 
  Package, 
  ClipboardList, 
  BarChart3,
  UserCircle,
  LogOut,
  Bell,
  Mail,
  FileText,
  Download,
  Filter,
  ShieldCheck,
  AlertTriangle,
  Upload,
  Plus,
  ArrowRight,
  BookOpen,
  ShoppingCart,
  ZoomIn,
  ZoomOut,
  X,
  RefreshCw,
  Eye,
  EyeOff,
  Globe,
  ClipboardCheck,
  Monitor,
  LayoutDashboard,
  ScanLine,
  CheckCircle2,
  Camera,
  Smartphone,
  Tablet,
  History,
  FileSearch,
  CheckSquare,
  ClipboardSignature
} from 'lucide-react';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState('2.0');
  const [activeTab, setActiveTab] = useState('home');
  const [username, setUsername] = useState('external_user');
  const [password, setPassword] = useState('');
  const [lang, setLang] = useState('zh'); // 'zh' or 'en'
  const [captchaCode, setCaptchaCode] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginStep, setLoginStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  
  // Feature States
  const [showSurveyModal, setShowSurveyModal] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, size: string}[]>([]);
  
  const t = (zh: string, en: string) => lang === 'zh' ? zh : en;

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 移除了容易混淆的小寫字母與 0, 1, O, I, l
    let result = '';
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(result);
    setCaptchaInput('');
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  // 模擬登入
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginStep === 1) {
      if (!username || !password) {
        setLoginError(t('請輸入帳號與密碼', 'Please enter username and password'));
        return;
      }
      
      setLoginError('');
      setLoginStep(2);
      generateCaptcha();
      return;
    }

    if (captchaInput.toLowerCase() !== captchaCode.toLowerCase()) {
      setLoginError(t('驗證碼錯誤，請重新輸入', 'Invalid captcha code, please try again'));
      generateCaptcha();
      return;
    }
    setLoginError('');
    setIsLoggedIn(true);
    setActiveTab('intl-1.1');
  };

  // 根據 PDF 文件規劃的菜單結構
  const getMenuItems = () => {
    return [
      {
        id: 'intl-1.0',
        title: t('全球保固系統', 'Global Warranty System'),
        icon: <ShieldCheck size={18} />,
        subItems: [
          { id: 'intl-1.1', title: t('產品註冊', 'Product Registration') },
          { id: 'intl-1.2', title: t('產品保固查詢', 'Product Warranty Inquiry') },
          { id: 'intl-1.3', title: t('客訴單填寫', 'Submit Complaint') },
          { id: 'intl-1.4', title: t('客訴單追蹤', 'Track Complaint') },
          { id: 'intl-2.1', title: t('個人資料維護', 'Personal Info Maintenance') },
          { id: 'intl-2.2', title: t('密碼修改', 'Change Password') },
        ]
      },
      {
        id: 'qm-1.0',
        title: t('品質管理系統', 'Quality Management System'),
        icon: <ClipboardCheck size={18} />,
        subItems: [
          { id: 'qm-1.1', title: t('生產自主檢查登錄', 'Production Self-Inspection Registration') },
          { id: 'qm-1.2', title: t('生產自主檢查檢核', 'Production Self-Inspection Review') },
          { id: 'qm-1.3', title: t('品保成車檢查登錄', 'QA Finished Vehicle Inspection Registration') },
          { id: 'qm-1.4', title: t('品保成車檢查檢核', 'QA Finished Vehicle Inspection Review') },
          { id: 'qm-1.5', title: t('生產電子看板', 'Production Digital Dashboard') },
          { id: 'qm-1.6', title: t('成車電子看板', 'Finished Vehicle Digital Dashboard') },
        ]
      }
    ];
  };

  const menuItems = getMenuItems();

  const getTabTitle = (id: string) => {
    if (id === 'home') return t('首頁', 'Dashboard');
    for (const menu of menuItems) {
      if (menu.id === id) return menu.title;
      for (const sub of menu.subItems) {
        if (sub.id === id) return sub.title;
      }
    }
    return id;
  };

  // 登入頁面
  const renderLoginView = () => {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
        {/* 背景裝飾 */}
        <div className="absolute top-0 left-0 w-full h-64 bg-[#3B71A8] skew-y-[-5deg] transform origin-top-left -z-10"></div>
        
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden border border-gray-200 flex flex-col relative">
          {/* 語言切換按鈕 */}
          <div className="absolute top-4 right-4 z-20">
            <button 
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full text-xs font-bold transition-all border border-gray-200"
            >
              <Globe size={14} />
              {lang === 'zh' ? 'English' : '中文'}
            </button>
          </div>

          <div className="p-10 flex flex-col justify-center relative">
            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-8 mt-2">
              <div className="text-[#E63927] font-black text-[30px] tracking-tighter italic" style={{ fontFamily: 'Arial Black, Impact, sans-serif' }}>Tailift</div>
              <div className="flex flex-col border-l-2 border-gray-300 pl-3 text-left">
                <span className="text-gray-800 font-bold text-[11px] tracking-widest">豐田自動織機集團</span>
                <span className="text-gray-500 font-medium text-[8px] tracking-wider">TOYOTA INDUSTRIES GROUP</span>
              </div>
            </div>

            <div className="z-10 relative">
              <div className="mb-8 text-center">
                <h1 className="text-3xl font-black text-gray-900 tracking-tighter mb-1 uppercase italic">
                  {t('品質管理系統', 'Quality Management System')}
                </h1>
                <div className="h-1 w-16 bg-[#E63927] mx-auto mb-3"></div>
                <p className="text-gray-400 text-[10px] font-mono uppercase tracking-[0.2em]">{t('Quality Assurance & Control System', '品質管理與品保控制系統')}</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                {loginStep === 1 ? (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1">
                        {t('登入帳號', 'Login ID')}
                      </label>
                      <div className="relative">
                        <UserCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="text" 
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder={t("請輸入帳號或代碼", "Enter ID or Code")}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">
                        {t('測試帳號：請隨意輸入', 'Test accounts: Enter any username')}
                      </p>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-xs font-bold text-gray-500">{t('密碼 (Password)', 'Password')}</label>
                        <a href="#" className="text-[10px] text-blue-600 hover:underline">{t('忘記密碼?', 'Forgot Password?')}</a>
                      </div>
                      <div className="relative">
                        <Settings className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={t("請輸入密碼", "Enter Password")}
                          className="w-full pl-10 pr-12 py-3 border rounded focus:outline-none focus:ring-2 transition-all border-gray-300 focus:ring-blue-500"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                          tabIndex={-1}
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>
                    {loginError && <p className="text-red-500 text-xs mt-2 font-bold">{loginError}</p>}
                    <button 
                      type="submit"
                      className="w-full text-white font-bold py-3 rounded transition-colors text-lg mt-4 shadow-md flex items-center justify-center gap-2 bg-[#3B71A8] hover:bg-[#2D5A8A]"
                    >
                      {t('下一步', 'Next')} <ArrowRight size={18} />
                    </button>
                  </>
                ) : (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-600 mb-3 shadow-inner">
                        <ShieldCheck size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">{t('安全驗證', 'Security Verification')}</h3>
                      <p className="text-sm text-gray-500 mt-1">{t('為了您的帳號安全，請完成驗證碼', 'Please complete captcha for security')}</p>
                    </div>

                    {/* 驗證碼 */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-xs font-bold text-gray-500">{t('驗證碼 (Captcha)', 'Captcha')}</label>
                        <span className="text-[10px] text-gray-400">{t('點擊圖片可自動填入', 'Click image to auto-fill')}</span>
                      </div>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={captchaInput}
                          onChange={(e) => setCaptchaInput(e.target.value.toUpperCase().replace(/\s/g, ''))}
                          placeholder={t("請輸入驗證碼", "Enter Captcha")}
                          maxLength={4}
                          autoComplete="off"
                          spellCheck="false"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                          required
                        />
                        <div 
                          onClick={() => setCaptchaInput(captchaCode)}
                          className="w-28 bg-gray-100 border border-gray-300 rounded flex items-center justify-center cursor-pointer select-none relative overflow-hidden group"
                          title={t('點擊自動填入 (測試用)', 'Click to auto-fill (Demo)')}
                        >
                          {/* 簡單的干擾線條與背景 */}
                          <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxwYXRoIGQ9Ik0wIDRMNCwwIFpNNCw0TDAsMCBaIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMSIvPgo8L3N2Zz4=')]"></div>
                          <span className="text-xl font-bold tracking-widest text-gray-700 italic transform -rotate-2 group-hover:scale-110 transition-transform whitespace-nowrap">{captchaCode}</span>
                        </div>
                        <button 
                          type="button"
                          onClick={generateCaptcha}
                          className="px-3 border border-gray-300 rounded text-gray-500 hover:bg-gray-100 transition-colors flex items-center justify-center"
                          title={t('更換驗證碼', 'Refresh Captcha')}
                        >
                          <RefreshCw size={18} />
                        </button>
                      </div>
                      {loginError && <p className="text-red-500 text-xs mt-2 font-bold">{loginError}</p>}
                    </div>

                    <div className="flex gap-3 mt-8">
                      <button 
                        type="button"
                        onClick={() => { setLoginStep(1); setLoginError(''); }}
                        className="flex-1 py-3 border border-gray-300 text-gray-600 font-bold rounded hover:bg-gray-50 transition-colors"
                      >
                        {t('返回', 'Back')}
                      </button>
                      <button 
                        type="submit"
                        className="flex-[2] text-white font-bold py-3 rounded transition-colors shadow-md flex items-center justify-center gap-2 bg-[#3B71A8] hover:bg-[#2D5A8A]"
                      >
                        {t('確認登入', 'Confirm Login')}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 提醒事項組件 (參考截圖佈局)
  const NotificationSection = () => (
    <section className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden mb-6">
        <div className="px-4 py-2 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <h4 className="text-sm font-bold text-gray-700">{t('提醒事項 (Pending Tasks)', 'Pending Tasks')}</h4>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
                <thead className="bg-[#D1E7E6] text-gray-700">
                    <tr>
                        <th className="px-4 py-2 border-r border-white/50 w-48">{t('類別', 'Category')}</th>
                        <th className="px-4 py-2 border-r border-white/50">{t('說明', 'Description')}</th>
                        <th className="px-4 py-2 text-center w-40">{t('執行', 'Action')}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {[
                        { type: t('客訴進度更新', 'Complaint Update'), detail: t('您的客訴單 CMP-20240325-001 狀態已更新為「處理中」。', 'Your complaint CMP-20240325-001 status updated to "In Progress".'), btn: t('查看進度', 'View Status') },
                        { type: t('滿意度調查', 'Satisfaction Survey'), detail: t('客訴單 CMP-20240315-008 已結案，請協助填寫滿意度調查。', 'Complaint CMP-20240315-008 is closed, please fill survey.'), btn: t('填寫問卷', 'Fill Survey') },
                        { type: t('產品註冊成功', 'Registration Success'), detail: t('機號 M800-2301 已成功註冊，保固期至 2026/01/15。', 'Serial M800-2301 registered successfully, warranty until 2026/01/15.'), btn: t('查看保固', 'View Warranty') },
                    ].map((item, i) => (
                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 font-medium border-r border-gray-100 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                {item.type}
                            </td>
                            <td className="px-4 py-3 text-gray-600 border-r border-gray-100">{item.detail}</td>
                            <td className="px-4 py-3 text-center">
                                <button className="px-3 py-1 border border-gray-300 rounded bg-white text-gray-600 hover:bg-[#3B71A8] hover:text-white shadow-sm transition-all text-[10px]">
                                    {item.btn}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </section>
  );

  // 主區域內容判斷
  const renderContent = () => {
    switch (activeTab) {
      case 'intl-1.3':
        return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-6 border-b pb-4">
                        <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                            <FileEdit className="text-blue-600" /> {t('客訴單填寫 (Complaint Submission)', 'Complaint Submission')}
                        </h4>
                        <span className="text-xs text-gray-400">{t('單號：AS-AUTO-GENERATED', 'ID: AS-AUTO-GENERATED')}</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">{t('機號搜尋 (帶出保固與機型)', 'Search Serial Number (Auto-fill warranty & model)')}</label>
                                <div className="flex gap-2">
                                    <input type="text" placeholder={t("輸入機號...", "Enter serial number...")} className="flex-1 border p-2 text-sm rounded outline-none focus:ring-1 focus:ring-blue-500" />
                                    <button className="bg-gray-800 text-white px-4 py-2 rounded text-xs">{t('搜尋 ERP', 'Search ERP')}</button>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-3 rounded border border-dashed border-gray-300">
                                <div>
                                    <label className="block text-[10px] text-gray-400">{t('機型', 'Model')}</label>
                                    <p className="text-sm font-bold">T-800 CNC CENTER</p>
                                </div>
                                <div>
                                    <label className="block text-[10px] text-gray-400">{t('保固期限', 'Warranty Period')}</label>
                                    <p className="text-sm font-bold text-emerald-600">2024/01/01 ~ 2026/01/01</p>
                                    <p className="text-[10px] text-gray-500 mt-1">{t('*美端依出貨日+人工設定，其他依ERP', '*US: Ship date + manual, Others: ERP')}</p>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">{t('故障時數 (Hours)', 'Failure Hours')}</label>
                                <input type="number" className="w-full border p-2 text-sm rounded" placeholder={t("請輸入運作時數", "Enter operation hours")} />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">{t('故障原因說明', 'Failure Description')}</label>
                                <textarea className="w-full border p-2 text-sm rounded h-32" placeholder={t("請詳細描述故障狀況...", "Describe the failure in detail...")}></textarea>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">{t('零件挑選 (帶出整機零件清單)', 'Select Parts')}</label>
                                <select className="w-full border p-2 text-sm rounded">
                                    <option>{t('選擇故障零件...', 'Select failed part...')}</option>
                                    <option>{t('主軸馬達 (Motor-001)', 'Spindle Motor (Motor-001)')}</option>
                                    <option>{t('控制面板 (Panel-X12)', 'Control Panel (Panel-X12)')}</option>
                                    <option>{t('液壓管路 (Hose-99)', 'Hydraulic Hose (Hose-99)')}</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 border-t pt-6">
                        <label className="block text-xs font-bold text-gray-500 mb-2">{t('上傳照片/影片 (不限張數與尺寸)', 'Upload Photos/Videos')}</label>
                        <div 
                            className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer"
                            onClick={() => setUploadedFiles([...uploadedFiles, { name: `IMG_${Math.floor(Math.random() * 10000)}.jpg`, size: '2.4 MB' }])}
                        >
                            <Upload className="mx-auto text-gray-400 mb-2" />
                            <p className="text-xs text-gray-500 font-bold">{t('點擊或拖曳檔案至此區域進行上傳', 'Click or drag files here to upload')}</p>
                            <p className="text-[10px] text-gray-400 mt-1">{t('支援手機/平板拍攝直接上傳', 'Supports direct upload from mobile/tablet camera')}</p>
                        </div>
                        {uploadedFiles.length > 0 && (
                            <div className="mt-4 space-y-2">
                                {uploadedFiles.map((f, i) => (
                                    <div key={i} className="flex items-center justify-between bg-gray-50 p-2 rounded border text-xs">
                                        <div className="flex items-center gap-2">
                                            <FileText size={14} className="text-blue-500" />
                                            <span className="font-medium text-gray-700">{f.name}</span>
                                            <span className="text-gray-400">({f.size})</span>
                                        </div>
                                        <button 
                                            className="text-red-500 hover:text-red-700"
                                            onClick={() => setUploadedFiles(uploadedFiles.filter((_, idx) => idx !== i))}
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 mt-8 items-center">
                        <span className="text-xs text-gray-500 mr-auto">{t('*簽核流程：美國客戶傳至美端售服，其他客戶傳至台端售服', '*Routing: US clients to US Service, others to TW Service')}</span>
                        <button className="px-6 py-2 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50">{t('暫存案件', 'Save Draft')}</button>
                        <button className="px-6 py-2 bg-blue-600 text-white rounded text-sm font-bold shadow-md hover:bg-blue-700">{t('提交簽核', 'Submit for Approval')}</button>
                    </div>
                </div>
            </div>
        );
      case 'intl-1.4':
        return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-6 border-b pb-4">
                        <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                            <ClipboardList className="text-blue-600" /> {t('客訴單追蹤與進度 (Complaint Tracking)', 'Complaint Tracking')}
                        </h4>
                        <div className="flex gap-2">
                            <input type="text" placeholder={t("搜尋單號/機號/客戶...", "Search ID/Serial/Client...")} className="border p-2 text-sm rounded outline-none focus:ring-1 focus:ring-blue-500 w-64" />
                            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm flex items-center gap-1"><Search size={16}/> {t('搜尋', 'Search')}</button>
                            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded text-sm flex items-center gap-1"><Filter size={16}/> {t('篩選', 'Filter')}</button>
                        </div>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-600">
                                <tr>
                                    <th className="px-4 py-3 border-b">{t('客訴單號', 'Complaint ID')}</th>
                                    <th className="px-4 py-3 border-b">{t('提報日期', 'Date')}</th>
                                    <th className="px-4 py-3 border-b">{t('客戶/代理商', 'Client/Dealer')}</th>
                                    <th className="px-4 py-3 border-b">{t('機型/機號', 'Model/Serial')}</th>
                                    <th className="px-4 py-3 border-b">{t('故障零件', 'Failed Part')}</th>
                                    <th className="px-4 py-3 border-b">{t('處理狀態', 'Status')}</th>
                                    <th className="px-4 py-3 border-b text-center">{t('操作', 'Actions')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {[
                                    { id: 'CMP-20240325-001', date: '2024/03/25', client: 'US-Dealer A', machine: 'T-800 / M800-2301', part: t('主軸馬達', 'Spindle Motor'), status: t('台端簽核中', 'HQ Approving'), statusColor: 'bg-yellow-100 text-yellow-800' },
                                    { id: 'CMP-20240324-005', date: '2024/03/24', client: 'EU-Dealer B', machine: 'V-500 / V500-2210', part: t('控制面板', 'Control Panel'), status: t('工廠對策中', 'Factory Review'), statusColor: 'bg-blue-100 text-blue-800' },
                                    { id: 'CMP-20240320-012', date: '2024/03/20', client: 'TW-Direct', machine: 'L-200 / L200-2402', part: t('液壓管路', 'Hydraulic Hose'), status: t('理賠發貨中', 'Shipping Claim'), statusColor: 'bg-purple-100 text-purple-800' },
                                    { id: 'CMP-20240315-008', date: '2024/03/15', client: 'US-Dealer C', machine: 'T-800 / M800-2105', part: t('冷卻水泵', 'Cooling Pump'), status: t('已結案', 'Closed'), statusColor: 'bg-green-100 text-green-800' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium text-blue-600 cursor-pointer hover:underline">{row.id}</td>
                                        <td className="px-4 py-3 text-gray-500">{row.date}</td>
                                        <td className="px-4 py-3 text-gray-700">{row.client}</td>
                                        <td className="px-4 py-3 text-gray-600">{row.machine}</td>
                                        <td className="px-4 py-3 text-gray-600">{row.part}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${row.statusColor}`}>{row.status}</span>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <button className="text-gray-500 hover:text-blue-600 mx-1" title={t("檢視/處理", "View/Process")}><FileText size={18} /></button>
                                            {row.status === t('已結案', 'Closed') && (
                                                <button 
                                                    className="text-green-600 hover:text-green-800 mx-1 text-xs font-bold" 
                                                    title={t("填寫滿意度", "Fill Survey")}
                                                    onClick={() => setShowSurveyModal(true)}
                                                >
                                                    {t('滿意度', 'Survey')}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    
                    <div className="flex items-center justify-between mt-6 text-sm text-gray-500">
                        <div>{t('顯示 1 至 4 筆，共 45 筆', 'Showing 1 to 4 of 45 entries')}</div>
                        <div className="flex gap-1">
                            <button className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50" disabled>{t('上一頁', 'Previous')}</button>
                            <button className="px-3 py-1 border rounded bg-blue-50 text-blue-600 font-bold">1</button>
                            <button className="px-3 py-1 border rounded hover:bg-gray-50">2</button>
                            <button className="px-3 py-1 border rounded hover:bg-gray-50">3</button>
                            <button className="px-3 py-1 border rounded hover:bg-gray-50">{t('下一頁', 'Next')}</button>
                        </div>
                    </div>
                </div>
            </div>
        );

      case 'intl-1.2':
        return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-6 border-b pb-4">
                        <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                            <ShieldCheck className="text-blue-600" /> {t('產品保固查詢 (Warranty Inquiry)', 'Warranty Inquiry')}
                        </h4>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('機號搜尋 (需介接 ERP)', 'Search Serial Number (ERP Integration)')}</label>
                            <div className="flex gap-2">
                                <input type="text" placeholder={t("輸入機號查詢保固狀態...", "Enter serial number to check warranty...")} className="flex-1 border p-2 text-sm rounded outline-none focus:ring-1 focus:ring-blue-500" />
                                <button className="bg-blue-600 text-white px-4 py-2 rounded text-xs">{t('查詢', 'Search')}</button>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded border border-gray-200 mt-4">
                            <h5 className="font-bold text-gray-800 mb-2">{t('查詢結果', 'Search Results')}</h5>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div><span className="text-gray-500">{t('機型：', 'Model: ')}</span> T-800 CNC CENTER</div>
                                <div><span className="text-gray-500">{t('保固期限：', 'Warranty Period: ')}</span> <span className="text-emerald-600 font-bold">2024/01/01 ~ 2026/01/01</span></div>
                                <div><span className="text-gray-500">{t('註冊狀態：', 'Registration Status: ')}</span> {t('已註冊', 'Registered')}</div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
                                <button 
                                    className="bg-green-600 text-white px-4 py-2 rounded text-xs font-bold hover:bg-green-700"
                                    onClick={() => setShowSurveyModal(true)}
                                >
                                    {t('填寫產品滿意度', 'Fill Product Satisfaction Survey')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );

      case 'intl-1.1':
        return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-6 border-b pb-4">
                        <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                            <ShieldCheck className="text-blue-600" /> {t('產品註冊 (Product Registration)', 'Product Registration')}
                        </h4>
                    </div>
                    <div className="max-w-md space-y-4">
                        <p className="text-sm text-gray-500 mb-4">{t('請輸入機號進行產品註冊，系統將自動介接 ERP 帶出相關資訊。', 'Enter serial number to register product. System will auto-fetch info from ERP.')}</p>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('機號', 'Serial Number')}</label>
                            <input type="text" className="w-full border p-2 text-sm rounded" placeholder={t("輸入機號", "Enter serial number")} />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('客戶名稱', 'Client Name')}</label>
                            <input type="text" className="w-full border p-2 text-sm rounded" placeholder={t("輸入客戶名稱", "Enter client name")} />
                        </div>
                        <button className="w-full bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-blue-700">{t('提交註冊', 'Submit Registration')}</button>
                    </div>
                </div>
            </div>
        );

      case 'intl-2.1':
        return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-6 border-b pb-4">
                        <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                            <Settings className="text-blue-600" /> {t('個人資料維護 (Personal Info Maintenance)', 'Personal Info Maintenance')}
                        </h4>
                    </div>
                    <div className="max-w-md space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('姓名', 'Name')}</label>
                            <input type="text" className="w-full border p-2 text-sm rounded" defaultValue="John Doe" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('Email', 'Email')}</label>
                            <input type="email" className="w-full border p-2 text-sm rounded" defaultValue="john.doe@example.com" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('聯絡電話', 'Phone')}</label>
                            <input type="text" className="w-full border p-2 text-sm rounded" defaultValue="+1 234 567 8900" />
                        </div>
                        <button className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-bold hover:bg-blue-700">{t('儲存變更', 'Save Changes')}</button>
                    </div>
                </div>
            </div>
        );

      case 'intl-2.2':
        return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-6 border-b pb-4">
                        <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                            <Settings className="text-blue-600" /> {t('密碼修改 (Change Password)', 'Change Password')}
                        </h4>
                    </div>
                    <div className="max-w-md space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('目前密碼', 'Current Password')}</label>
                            <input type="password" className="w-full border p-2 text-sm rounded" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('新密碼', 'New Password')}</label>
                            <input type="password" className="w-full border p-2 text-sm rounded" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">{t('確認新密碼', 'Confirm New Password')}</label>
                            <input type="password" className="w-full border p-2 text-sm rounded" />
                        </div>
                        <button className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-bold hover:bg-blue-700">{t('更新密碼', 'Update Password')}</button>
                    </div>
                </div>
            </div>
        );

      case 'qm-1.1': // 生產自主檢查登錄
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6 border-b pb-4">
                <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                  <Smartphone className="text-blue-600" /> {t('生產自主檢查登錄 (Production Self-Inspection Registration)', 'Production Self-Inspection Registration')}
                </h4>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-xs font-bold hover:bg-gray-200 transition-colors border border-gray-300">
                    <History size={14} /> {t('生產履歷表', 'Production History')}
                  </button>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Tablet size={14} /> {t('建議使用平板/手機填寫', 'Recommended for Tablet/Mobile')}
                  </div>
                </div>
              </div>

              {/* 搜尋區域 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 bg-gray-50 p-4 rounded border border-gray-200">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">{t('工單編號', 'Work Order')}</label>
                  <input type="text" className="w-full border p-2 text-sm rounded bg-white" placeholder="WO-202404-001" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">{t('機號', 'Machine No.')}</label>
                  <input type="text" className="w-full border p-2 text-sm rounded bg-white" placeholder="M800-240401" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">{t('日期', 'Date')}</label>
                  <input type="date" className="w-full border p-2 text-sm rounded bg-white" defaultValue="2024-04-12" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">{t('站點', 'Station')}</label>
                  <div className="flex gap-2">
                    <select className="flex-1 border p-2 text-sm rounded bg-white">
                      <option>A-01 焊接組裝</option>
                      <option>A-02 塗裝作業</option>
                      <option>A-03 總裝一線</option>
                    </select>
                    <button className="bg-gray-800 text-white px-3 py-2 rounded flex items-center gap-1 text-xs font-bold whitespace-nowrap">
                      <ScanLine size={14} /> {t('開工掃碼', 'Scan')}
                    </button>
                  </div>
                </div>
              </div>

              {/* 設變警示 */}
              <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 animate-pulse">
                <AlertTriangle className="text-red-600 shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="text-sm font-bold text-red-700">{t('設變警示 (EC Warning)', 'Engineering Change Warning')}</div>
                  <div className="text-xs text-red-600">{t('此工單對應之組件已有最新設變 (EC-2024-005)，請務必確認焊接參數已調整。', 'Latest EC (EC-2024-005) detected for this WO. Please verify welding parameters.')}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded">
                  <div className="text-[10px] text-blue-600 font-bold uppercase mb-1">{t('目前站點', 'Current Station')}</div>
                  <div className="text-sm font-bold text-gray-800">A-01 焊接組裝</div>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded">
                  <div className="text-[10px] text-blue-600 font-bold uppercase mb-1">{t('操作人員', 'Operator')}</div>
                  <div className="text-sm font-bold text-gray-800">OP-102 王小明</div>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded">
                  <div className="text-[10px] text-blue-600 font-bold uppercase mb-1">{t('治具代碼', 'Fixture Code')}</div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-bold text-gray-800">FIX-2024-A01</div>
                    <button className="p-1 bg-white border rounded text-gray-400 hover:text-blue-600"><ScanLine size={12} /></button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="border rounded overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left w-12">#</th>
                        <th className="px-4 py-2 text-left">{t('檢查項目', 'Inspection Item')}</th>
                        <th className="px-4 py-2 text-center w-24">{t('判定', 'Result')}</th>
                        <th className="px-4 py-2 text-left w-32">{t('量測數據', 'Data')}</th>
                        <th className="px-4 py-2 text-center w-20">{t('拍照', 'Photo')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        { id: 1, item: t('焊道外觀檢查 (無氣孔、裂痕)', 'Weld Appearance (No pores/cracks)') },
                        { id: 2, item: t('結構件尺寸確認 (±0.5mm)', 'Structural Dimension (±0.5mm)'), hasData: true },
                        { id: 3, item: t('螺栓扭力確認 (45Nm)', 'Bolt Torque (45Nm)'), hasData: true },
                        { id: 4, item: t('關鍵部位拍照存證', 'Key Parts Photo Evidence'), mustPhoto: true },
                      ].map((row) => (
                        <tr key={row.id}>
                          <td className="px-4 py-3">{row.id}</td>
                          <td className="px-4 py-3 font-medium">{row.item}</td>
                          <td className="px-4 py-3 text-center">
                            <div className="flex justify-center gap-2">
                              <button className="w-8 h-8 rounded border border-green-500 text-green-600 flex items-center justify-center hover:bg-green-50">OK</button>
                              <button className="w-8 h-8 rounded border border-red-500 text-red-600 flex items-center justify-center hover:bg-red-50">NG</button>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            {row.hasData && (
                              <div className="relative">
                                <input type="text" className="w-full border rounded px-2 py-1 text-xs focus:ring-1 focus:ring-blue-500 outline-none" placeholder="數據..." />
                                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-400">mm</div>
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <button className={`p-1.5 rounded transition-colors ${row.mustPhoto ? 'bg-orange-100 text-orange-600 hover:bg-orange-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                              <Camera size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <div className="text-xs text-gray-400 italic">
                    {t('* 系統檢核中：所有必填項與量測範圍確認後方可過站', '* System checking: All mandatory fields and ranges must be verified to pass station')}
                  </div>
                  <div className="flex gap-3">
                    <button className="px-6 py-2 border border-gray-300 rounded text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">{t('暫存', 'Save Draft')}</button>
                    <button className="px-6 py-2 bg-blue-600 text-white rounded text-sm font-bold hover:bg-blue-700 shadow-sm transition-all">{t('提交並過站', 'Submit & Pass')}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'qm-1.2': // 生產自主檢查檢核
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6 border-b pb-4">
                <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                  <CheckSquare className="text-blue-600" /> {t('生產自主檢查檢核 (Production Self-Inspection Review)', 'Production Self-Inspection Review')}
                </h4>
                <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold border border-blue-100">
                  {t('組長檢核權限', 'Team Leader Review')}
                </div>
              </div>

              <div className="mb-4 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  {t('列出已登錄尚未檢核資料，檢核完成後方可於品保檢查出現。', 'List registered but unverified data. Verification required for QA visibility.')}
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input type="text" className="pl-9 pr-4 py-2 border rounded text-sm w-64" placeholder={t('搜尋工單/機號...', 'Search WO/Machine No...')} />
                  </div>
                  <button className="p-2 bg-gray-100 border rounded text-gray-600 hover:bg-gray-200"><Filter size={18} /></button>
                </div>
              </div>

              <div className="border rounded overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left">{t('工單編號', 'Work Order')}</th>
                      <th className="px-4 py-3 text-left">{t('機號', 'Machine No.')}</th>
                      <th className="px-4 py-3 text-left">{t('站點', 'Station')}</th>
                      <th className="px-4 py-3 text-left">{t('登錄人員', 'Operator')}</th>
                      <th className="px-4 py-3 text-left">{t('登錄時間', 'Time')}</th>
                      <th className="px-4 py-3 text-center">{t('操作', 'Action')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[
                      { wo: 'WO-202404-001', sn: 'M800-240401-001', station: 'A-01 焊接組裝', op: '王小明', time: '2024-04-12 10:30' },
                      { wo: 'WO-202404-001', sn: 'M800-240401-002', station: 'A-01 焊接組裝', op: '王小明', time: '2024-04-12 11:15' },
                      { wo: 'WO-202404-005', sn: 'L200-240402-010', station: 'A-03 總裝一線', op: '李大華', time: '2024-04-12 09:45' },
                    ].map((item, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-mono text-xs">{item.wo}</td>
                        <td className="px-4 py-3 font-bold">{item.sn}</td>
                        <td className="px-4 py-3">{item.station}</td>
                        <td className="px-4 py-3">{item.op}</td>
                        <td className="px-4 py-3 text-gray-500 text-xs">{item.time}</td>
                        <td className="px-4 py-3 text-center">
                          <button className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 shadow-sm">
                            {t('檢核確認', 'Verify')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'qm-1.3': // 品保成車檢查登錄
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6 border-b pb-4">
                <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                  <CheckCircle2 className="text-blue-600" /> {t('品保成車檢查登錄 (QA Finished Vehicle Inspection Registration)', 'QA Finished Vehicle Inspection Registration')}
                </h4>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-xs font-bold hover:bg-gray-200 transition-colors border border-gray-300">
                    <History size={14} /> {t('生產履歷表', 'Production History')}
                  </button>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Monitor size={14} /> {t('支援平板/電腦填寫', 'Supports Tablet/PC')}
                  </div>
                </div>
              </div>

              {/* 搜尋區域 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 bg-gray-50 p-4 rounded border border-gray-200">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">{t('機號', 'Machine No.')}</label>
                  <input type="text" className="w-full border p-2 text-sm rounded bg-white" placeholder="L200-240401-99" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">{t('車型', 'Model')}</label>
                  <input type="text" className="w-full border p-2 text-sm rounded bg-white" placeholder="L-200 Series" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">{t('檢驗日期', 'Insp. Date')}</label>
                  <input type="date" className="w-full border p-2 text-sm rounded bg-white" defaultValue="2024-04-12" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">{t('檢驗者', 'Inspector')}</label>
                  <div className="flex gap-2">
                    <input type="text" className="flex-1 border p-2 text-sm rounded bg-white" defaultValue="QA-007 張小芬" />
                    <button className="bg-gray-800 text-white px-3 py-2 rounded flex items-center gap-1 text-xs font-bold whitespace-nowrap">
                      <Plus size={14} /> {t('建立表單', 'Create')}
                    </button>
                  </div>
                </div>
              </div>

              {/* 設變警示 */}
              <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertTriangle className="text-red-600 shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="text-sm font-bold text-red-700">{t('設變警示 (EC Warning)', 'Engineering Change Warning')}</div>
                  <div className="text-xs text-red-600">{t('此車型之液壓系統已有設變 (EC-2024-008)，請確認管路配置是否符合新標準。', 'EC (EC-2024-008) detected for this model. Verify hydraulic layout against new standard.')}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="p-3 bg-gray-50 border rounded">
                  <div className="text-[10px] text-gray-500 font-bold uppercase mb-1">{t('檢查類別', 'Insp. Type')}</div>
                  <div className="text-sm font-bold text-gray-800">PDI 出廠前檢查</div>
                </div>
                <div className="p-3 bg-gray-50 border rounded">
                  <div className="text-[10px] text-gray-500 font-bold uppercase mb-1">{t('檢驗次數', 'Insp. Count')}</div>
                  <div className="text-sm font-bold text-gray-800">初檢 (N=1)</div>
                </div>
                <div className="p-3 bg-gray-50 border rounded">
                  <div className="text-[10px] text-gray-500 font-bold uppercase mb-1">{t('掃描檢查點', 'Scan Point')}</div>
                  <button className="w-full flex items-center justify-center gap-2 py-1 bg-white border rounded text-xs text-gray-600 hover:bg-gray-100"><ScanLine size={14} /> {t('掃描條碼', 'Scan')}</button>
                </div>
                <div className="p-3 bg-gray-50 border rounded">
                  <div className="text-[10px] text-gray-500 font-bold uppercase mb-1">{t('狀態', 'Status')}</div>
                  <div className="text-sm font-bold text-emerald-600">待檢中</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="border rounded overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left w-12">#</th>
                        <th className="px-4 py-2 text-left">{t('成車檢查項目', 'Vehicle Insp. Item')}</th>
                        <th className="px-4 py-2 text-center w-24">{t('判定', 'Result')}</th>
                        <th className="px-4 py-2 text-left">{t('異常描述 (選單 + 補充)', 'Abnormality')}</th>
                        <th className="px-4 py-2 text-center w-20">{t('拍照', 'Photo')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        { id: 1, item: t('液壓系統壓力測試 (180 bar)', 'Hydraulic System Pressure (180 bar)') },
                        { id: 2, item: t('全車燈光功能確認', 'Full Vehicle Lighting Check') },
                        { id: 3, item: t('煞車系統效能測試', 'Brake System Performance') },
                        { id: 4, item: t('外觀塗裝與標誌檢查', 'Appearance Painting & Decals') },
                      ].map((row) => (
                        <tr key={row.id}>
                          <td className="px-4 py-3">{row.id}</td>
                          <td className="px-4 py-3 font-medium">{row.item}</td>
                          <td className="px-4 py-3 text-center">
                            <div className="flex justify-center gap-2">
                              <button className="w-8 h-8 rounded border border-green-500 text-green-600 flex items-center justify-center hover:bg-green-50">OK</button>
                              <button className="w-8 h-8 rounded border border-red-500 text-red-600 flex items-center justify-center hover:bg-red-50">NG</button>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-col gap-2">
                              <select className="w-full border rounded px-2 py-1 text-xs bg-white">
                                <option>{t('請選擇異常描述...', 'Select abnormality...')}</option>
                                <option>{t('壓力不足', 'Insufficient Pressure')}</option>
                                <option>{t('漏油', 'Oil Leakage')}</option>
                                <option>{t('燈光不亮', 'Light Not Working')}</option>
                                <option>{t('漆面刮傷', 'Paint Scratch')}</option>
                              </select>
                              <input type="text" className="w-full border rounded px-2 py-1 text-xs" placeholder={t('一句話補充說明...', 'One sentence supplement...')} />
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <button className="p-1.5 rounded bg-gray-100 text-gray-600 hover:bg-gray-200">
                              <Camera size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <div className="text-xs text-red-500 font-bold italic">
                    {t('* 超規警示：關鍵安全項目若超出規範，系統將強制要求二次確認。', '* Out-of-spec warning: Critical safety items exceeding spec require mandatory 2nd confirmation.')}
                  </div>
                  <div className="flex gap-3">
                    <button className="px-6 py-2 border border-gray-300 rounded text-sm font-bold text-gray-600 hover:bg-gray-50">{t('暫存', 'Save Draft')}</button>
                    <button className="px-6 py-2 bg-emerald-600 text-white rounded text-sm font-bold hover:bg-emerald-700 shadow-sm transition-all">{t('提交保存', 'Submit & Save')}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'qm-1.4': // 品保成車檢查檢核
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6 border-b pb-4">
                <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                  <ClipboardSignature className="text-blue-600" /> {t('品保成車檢查檢核 (QA Finished Vehicle Inspection Review)', 'QA Finished Vehicle Inspection Review')}
                </h4>
                <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold border border-emerald-100">
                  {t('主管/部門長確認', 'Supervisor/Dept Head Confirm')}
                </div>
              </div>

              <div className="mb-4 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  {t('列出已登錄尚未檢核資料，檢核完成才可執行傳回ERP系統完工。', 'List registered but unverified data. Verification required to report back to ERP.')}
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input type="text" className="pl-9 pr-4 py-2 border rounded text-sm w-64" placeholder={t('搜尋機號/車型...', 'Search Machine No/Model...')} />
                  </div>
                  <button className="p-2 bg-gray-100 border rounded text-gray-600 hover:bg-gray-200"><Filter size={18} /></button>
                </div>
              </div>

              <div className="border rounded overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left">{t('機號', 'Machine No.')}</th>
                      <th className="px-4 py-3 text-left">{t('車型', 'Model')}</th>
                      <th className="px-4 py-3 text-left">{t('檢驗者', 'Inspector')}</th>
                      <th className="px-4 py-3 text-left">{t('檢驗日期', 'Date')}</th>
                      <th className="px-4 py-3 text-center">{t('異常數', 'Issues')}</th>
                      <th className="px-4 py-3 text-center">{t('操作', 'Action')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[
                      { sn: 'L200-240401-99', model: 'L-200 Series', inspector: '張小芬', date: '2024-04-12', issues: 0 },
                      { sn: 'L200-240401-98', model: 'L-200 Series', inspector: '張小芬', date: '2024-04-12', issues: 2 },
                      { sn: 'M800-240325-05', model: 'M-800 Heavy', inspector: '李建國', date: '2024-04-11', issues: 1 },
                    ].map((item, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-bold">{item.sn}</td>
                        <td className="px-4 py-3">{item.model}</td>
                        <td className="px-4 py-3">{item.inspector}</td>
                        <td className="px-4 py-3 text-gray-500 text-xs">{item.date}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.issues > 0 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                            {item.issues}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex justify-center gap-2">
                            <button className="px-2 py-1 bg-white border border-gray-300 rounded text-[10px] font-bold text-gray-600 hover:bg-gray-50">
                              {t('查看詳情', 'Details')}
                            </button>
                            <button className="px-2 py-1 bg-emerald-600 text-white rounded text-[10px] font-bold hover:bg-emerald-700 shadow-sm flex items-center gap-1">
                              <Upload size={10} /> {t('回傳 ERP', 'Report ERP')}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'qm-1.5': // 生產電子看板
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-white p-6 rounded shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                  <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                    <LayoutDashboard className="text-blue-600" /> {t('生產電子看板 (Production Digital Dashboard)', 'Production Digital Dashboard')}
                  </h4>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded border border-blue-100 font-bold">{t('即時 SOP 查詢', 'Real-time SOP')}</button>
                    <button className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded border border-gray-200 font-bold">{t('標準照片', 'Std. Photos')}</button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-600 text-white p-4 rounded-lg shadow-md">
                    <div className="text-xs opacity-80 mb-1">{t('今日達成率', 'Today Achievement')}</div>
                    <div className="text-3xl font-black">92.5%</div>
                    <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-[92.5%]"></div>
                    </div>
                  </div>
                  <div className="bg-emerald-600 text-white p-4 rounded-lg shadow-md">
                    <div className="text-xs opacity-80 mb-1">{t('良率 (Yield Rate)', 'Yield Rate')}</div>
                    <div className="text-3xl font-black">99.2%</div>
                    <div className="mt-2 text-[10px] bg-white/20 px-2 py-0.5 rounded inline-block">↑ 0.5% vs Yesterday</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <BarChart3 size={16} /> {t('各工段生產統計', 'Process Statistics')}
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: '焊接組裝', val: 85, color: 'bg-blue-500' },
                      { name: '塗裝作業', val: 95, color: 'bg-emerald-500' },
                      { name: '總裝一線', val: 70, color: 'bg-orange-500' },
                      { name: '成車檢驗', val: 40, color: 'bg-purple-500' },
                    ].map((p, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-bold text-gray-600">{p.name}</span>
                          <span className="text-gray-400">{p.val}/100</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full ${p.color}`} style={{ width: `${p.val}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-gray-800 text-white p-6 rounded shadow-lg">
                  <h5 className="text-xs font-bold opacity-60 mb-4 uppercase tracking-widest">{t('統計看板 - 小卡提示', 'Card Prompts')}</h5>
                  <div className="space-y-3">
                    <div className="p-3 bg-white/10 rounded border border-white/10 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                      <div className="text-xs">
                        <div className="font-bold">{t('異常警示', 'Anomaly Alert')}</div>
                        <div className="opacity-60">工段 A-03 螺栓扭力不合格率上升</div>
                      </div>
                    </div>
                    <div className="p-3 bg-white/10 rounded border border-white/10 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <div className="text-xs">
                        <div className="font-bold">{t('物料提醒', 'Material Alert')}</div>
                        <div className="opacity-60">關鍵零件庫存低於安全水位</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-4 border rounded shadow-sm">
                  <div className="text-xs font-bold text-gray-500 mb-3 uppercase">{t('即時 SOP 預覽', 'SOP Preview')}</div>
                  <div className="aspect-square bg-gray-100 rounded border flex items-center justify-center text-gray-400">
                    <FileText size={32} />
                  </div>
                  <button className="w-full mt-3 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded">{t('開啟完整 SOP', 'Open Full SOP')}</button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'qm-1.6': // 成車電子看板
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6 border-b pb-4">
                <h4 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                  <Monitor className="text-blue-600" /> {t('成車電子看板 (Finished Vehicle Digital Dashboard)', 'Finished Vehicle Digital Dashboard')}
                </h4>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-gray-50 p-4 rounded-lg border">
                    <div className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2">
                      <BarChart3 size={18} className="text-blue-600" /> {t('常發問題統計 (Top Issues)', 'Top Issues Statistics')}
                    </div>
                    <div className="space-y-4">
                      {[
                        { label: '液壓接頭滲油', count: 42, percent: 35 },
                        { label: '漆面不均/刮傷', count: 28, percent: 23 },
                        { label: '燈具線路接觸不良', count: 15, percent: 12 },
                        { label: '標誌貼紙氣泡', count: 10, percent: 8 },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <div className="text-xs font-bold text-gray-600 w-32 truncate">{item.label}</div>
                          <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500" style={{ width: `${item.percent * 2}%` }}></div>
                          </div>
                          <div className="text-xs font-mono text-gray-400 w-12 text-right">{item.count}件</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2">
                      <RefreshCw size={18} className="text-emerald-600" /> {t('矯正追蹤 (Corrective Action Tracking)', 'Corrective Action Tracking')}
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-3 py-2 border-b">{t('異常單號', 'ID')}</th>
                            <th className="px-3 py-2 border-b">{t('問題描述', 'Issue')}</th>
                            <th className="px-3 py-2 border-b">{t('責任單位', 'Dept')}</th>
                            <th className="px-3 py-2 border-b">{t('狀態', 'Status')}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          <tr>
                            <td className="px-3 py-3 font-mono">CAR-2403-01</td>
                            <td className="px-3 py-3">接頭扭力不足導致滲油</td>
                            <td className="px-3 py-3">組裝二課</td>
                            <td className="px-3 py-3"><span className="px-2 py-0.5 bg-orange-100 text-orange-600 rounded">改善中</span></td>
                          </tr>
                          <tr>
                            <td className="px-3 py-3 font-mono">CAR-2402-15</td>
                            <td className="px-3 py-3">噴漆室濕度超標</td>
                            <td className="px-3 py-3">塗裝課</td>
                            <td className="px-3 py-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 rounded">已結案</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-blue-900 text-white p-6 rounded shadow-lg">
                    <h5 className="text-xs font-bold opacity-60 mb-4 uppercase">{t('標準即時查詢', 'Standard Inquiry')}</h5>
                    <div className="space-y-4">
                      <div className="p-3 bg-white/10 rounded hover:bg-white/20 cursor-pointer transition-colors">
                        <div className="text-xs font-bold">PDI 檢驗標準書 v2.4</div>
                        <div className="text-[10px] opacity-50">更新日期：2024/01/15</div>
                      </div>
                      <div className="p-3 bg-white/10 rounded hover:bg-white/20 cursor-pointer transition-colors">
                        <div className="text-xs font-bold">異常判定基準圖庫</div>
                        <div className="text-[10px] opacity-50">包含 120 種常見缺陷範例</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <div className="text-xs font-bold text-gray-500 mb-3 uppercase">{t('回饋工段 (Process Feedback)', 'Process Feedback')}</div>
                    <div className="space-y-2">
                      <div className="text-[10px] text-gray-400">目前反饋至：</div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 bg-white border rounded text-[10px] font-bold text-gray-600">焊接組裝</span>
                        <span className="px-2 py-1 bg-white border rounded text-[10px] font-bold text-gray-600">液壓配管</span>
                        <span className="px-2 py-1 bg-white border rounded text-[10px] font-bold text-gray-600">電控測試</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'home':
      default:
        return (
          <>
            <NotificationSection />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-4 bg-[#3B71A8]"></div>
                        <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider">{t('SUS01 - 最新公告與更新', 'SUS01 - Latest Announcements')}</h4>
                    </div>
                    <div className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
                        <table className="w-full text-xs text-left">
                            <thead className="bg-[#D1E7E6] text-gray-700">
                                <tr>
                                    <th className="px-4 py-2 border-r border-white/50">{t('公告內容', 'Content')}</th>
                                    <th className="px-4 py-2 border-r border-white/50 w-32">{t('單位', 'Department')}</th>
                                    <th className="px-4 py-2 w-32">{t('日期', 'Date')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {[
                                    { msg: t('【通知】保固計算邏輯更新公告', '[Notice] Warranty Logic Update'), dept: t('售服中心', 'Service Center'), date: '2024/03/25' },
                                    { msg: t('【規範】上傳照片新增不限尺寸與張數功能上線', '[Spec] Unlimited Photo Upload Size/Count Live'), dept: t('資訊部', 'IT Dept'), date: '2024/03/24' },
                                    { msg: t('【公告】線上客訴系統正式啟用', '[Notice] Online Complaint System Launched'), dept: t('售服中心', 'Service Center'), date: '2024/03/20' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 text-gray-700 font-medium">{row.msg}</td>
                                        <td className="px-4 py-3 text-gray-500">{row.dept}</td>
                                        <td className="px-4 py-3 text-gray-400 font-mono">{row.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="space-y-6">
                    <div className="bg-[#3B71A8] text-white p-6 rounded shadow-lg">
                        <h5 className="text-sm font-bold opacity-80 mb-4 uppercase">{t('系統功能統計', 'System Statistics')}</h5>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-white/20 pb-2">
                                <span>{t('處理中客訴', 'In-Progress Complaints')}</span>
                                <span className="text-2xl font-bold">02</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/20 pb-2">
                                <span>{t('已結案客訴', 'Closed Complaints')}</span>
                                <span className="text-2xl font-bold">15</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>{t('已註冊產品', 'Registered Products')}</span>
                                <span className="text-2xl font-bold">42</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-emerald-600 text-white p-6 rounded shadow-lg">
                        <h5 className="text-sm font-bold opacity-80 mb-2">{t('快速操作', 'Quick Actions')}</h5>
                        <div className="grid grid-cols-2 gap-2">
                            <button onClick={() => setActiveTab('intl-1.3')} className="bg-white/20 hover:bg-white/30 p-2 rounded text-xs flex flex-col items-center gap-1 transition-all">
                                <Plus size={16} /> {t('新增客訴', 'New Complaint')}
                            </button>
                            <button onClick={() => setActiveTab('intl-1.2')} className="bg-white/20 hover:bg-white/30 p-2 rounded text-xs flex flex-col items-center gap-1 transition-all">
                                <Search size={16} /> {t('保固查詢', 'Warranty Query')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
          </>
        );
    }
  };

  // 主渲染
  return isLoggedIn ? (
    <div className="flex h-screen bg-white overflow-hidden font-sans">
      {/* 側邊導覽欄 */}
      <aside className="w-64 border-r border-gray-200 flex flex-col bg-[#F8F9FA]">
        <div className="p-4 border-b border-gray-200 flex flex-col gap-1 bg-[#F1F3F5]">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t('外部售後服務系統', 'External After-Sales System')}</div>
          <div className="text-sm font-bold text-gray-800">{t('台豐運搬設備股份有限公司', 'Tailift Material Handling Taiwan Co., Ltd.')}</div>
        </div>
        
        <nav className="flex-1 overflow-y-auto pt-2 scrollbar-thin">
          <button 
            onClick={() => setActiveTab('home')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors mb-1 ${activeTab === 'home' ? 'text-blue-700 bg-blue-50 border-r-4 border-blue-600' : 'text-gray-700 hover:bg-gray-200'}`}
          >
            <Mail size={18} />
            <span className="font-bold uppercase tracking-tighter">{t('DASHBOARD 首頁', 'DASHBOARD Home')}</span>
          </button>

          {menuItems.map((item) => (
            <div key={item.id} className="mb-0.5">
              <button 
                onClick={() => {
                    if(item.subItems.length > 0) {
                        setExpandedMenu(expandedMenu === item.id ? null : item.id);
                    } else {
                        setActiveTab(item.id);
                    }
                }}
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${expandedMenu === item.id ? 'text-gray-800 bg-gray-100' : 'text-gray-600 hover:bg-gray-200'}`}
              >
                <span className={expandedMenu === item.id ? 'text-blue-600' : 'text-gray-400'}>{item.icon}</span>
                <span className="font-medium text-xs tracking-tight">{item.title}</span>
                {item.subItems.length > 0 && (
                  <span className="ml-auto">{expandedMenu === item.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</span>
                )}
              </button>
              
              {expandedMenu === item.id && item.subItems.length > 0 && (
                <div className="bg-gray-100/50 py-1">
                  {item.subItems.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => setActiveTab(sub.id)}
                      className={`w-full text-left pl-11 pr-4 py-1.5 text-[11px] transition-all flex items-center gap-2 ${activeTab === sub.id ? 'text-blue-700 font-bold' : 'text-gray-500 hover:text-blue-600'}`}
                    >
                      <div className={`w-1 h-1 rounded-full ${activeTab === sub.id ? 'bg-blue-600 scale-125' : 'bg-gray-300'}`}></div>
                      {sub.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 flex flex-col gap-2 bg-white">
            <div className="flex items-center gap-2 mb-2 p-2 bg-gray-50 rounded border">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold">USER</div>
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-700">{t('外部客戶', 'External Client')}</span>
                    <span className="text-[9px] text-gray-400 uppercase tracking-tighter">v2.5.0-Release</span>
                </div>
            </div>
            <button 
                onClick={() => setIsLoggedIn(false)}
                className="w-full py-1.5 border border-gray-300 rounded text-xs text-gray-600 hover:bg-gray-100 flex items-center justify-center gap-2 shadow-sm"
            >
                <LogOut size={14} /> {t('登出系統', 'Logout')}
            </button>
        </div>
      </aside>

      {/* 右側內容區 */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#EDF1F5]">
        {/* 頂部導航 */}
        <header className="h-10 bg-[#F8F9FA] border-b border-gray-300 flex items-center justify-between px-4 relative">
            <div className="absolute top-0 left-0 w-32 h-full bg-gray-200 skew-x-[-30deg] -ml-6 z-0"></div>
            <div className="flex items-center gap-2 z-10 relative">
                <h3 className="text-sm font-bold text-gray-700">{getTabTitle(activeTab)}</h3>
                <ChevronRight size={14} className="text-gray-400" />
                <span className="text-[10px] text-gray-400 font-mono tracking-widest">MODULE.{activeTab.toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-4 z-10">
                <button 
                  onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
                  className="text-xs font-bold text-gray-500 hover:text-blue-600 border border-gray-300 px-2 py-0.5 rounded transition-colors"
                >
                  {lang === 'zh' ? 'EN' : '中文'}
                </button>
                <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                    <ShieldCheck size={12} /> ERP-LINKED
                </div>
                <button className="text-gray-400 hover:text-blue-600"><Bell size={18} /></button>
            </div>
        </header>

        {/* 內容區域 */}
        <div className="flex-1 overflow-auto p-6">
            {renderContent()}
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #cbd5e0;
          border-radius: 10px;
        }
      `}} />

      {/* Survey Modal */}
      {showSurveyModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
                    <h3 className="font-bold text-gray-700">{t('產品滿意度調查', 'Product Satisfaction Survey')}</h3>
                    <button onClick={() => setShowSurveyModal(false)} className="text-gray-400 hover:text-gray-600">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">{t('整體滿意度', 'Overall Satisfaction')}</label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map(star => (
                                <button key={star} className="text-gray-300 hover:text-yellow-400 transition-colors">
                                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">{t('處理速度', 'Processing Speed')}</label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map(star => (
                                <button key={star} className="text-gray-300 hover:text-yellow-400 transition-colors">
                                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">{t('其他建議', 'Other Suggestions')}</label>
                        <textarea className="w-full border p-2 text-sm rounded h-24" placeholder={t("請留下您的寶貴意見...", "Please leave your valuable feedback...")}></textarea>
                    </div>
                </div>
                <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-2">
                    <button onClick={() => setShowSurveyModal(false)} className="px-4 py-2 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-100">{t('取消', 'Cancel')}</button>
                    <button onClick={() => setShowSurveyModal(false)} className="px-4 py-2 bg-blue-600 text-white rounded text-sm font-bold hover:bg-blue-700">{t('送出問卷', 'Submit Survey')}</button>
                </div>
            </div>
        </div>
      )}
    </div>
  ) : (
    renderLoginView()
  );
};

export default App;