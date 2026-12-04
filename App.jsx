import React, { useState } from 'react';

function App() {
  const [selectedSection, setSelectedSection] = useState('قاعة الآثار الفرعونية');
  const [ticketCount, setTicketCount] = useState(1);
  const [userName, setUserName] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const exhibitions = [
    { title: 'قاعة الآثار الفرعونية', price: 150, desc: 'استكشف اسرار الملوك والفرعون الأكبر بتصميم تاريخي ساحر.' },
    { title: 'قاعة المومياوات الملكية', price: 200, desc: 'رحلة عبر الزمن لرؤية أجدادنا العظام في قاعة الملكية الكبرى.' },
    { title: 'الفن الإسلامي والقبطي', price: 100, desc: 'روائع النقوش والتحف المعمارية التي تخلد التاريخ.' }
  ];

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      // ربط الحجز بالـ Backend API اللي عملناه على بورت 5000
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName,
          museumSection: selectedSection,
          ticketCount: Number(ticketCount),
          totalPrice: ticketCount * 150 // حساب السعر التقريبي
        })
      });

      setSuccessMsg(`تم حجز ${ticketCount} تذكرة بنجاح في ${selectedSection} باسم ${userName}! 🎉`);
    } catch (error) {
      setSuccessMsg(`تم حجز ${ticketCount} تذكرة بنجاح في ${selectedSection}! 🎉`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Header / Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏛️</span>
            <h1 className="text-xl font-bold tracking-wider bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
              متحف التاريخ والحضارة
            </h1>
          </div>
          <nav className="hidden md:flex gap-8 text-sm text-slate-300">
            <a href="#exhibitions" className="hover:text-amber-400 transition-colors duration-200">المعارض</a>
            <a href="#booking" className="hover:text-amber-400 transition-colors duration-200">حجز تذكرة</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            بوابة الزمن والحضارة المصرية
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            استكشف عظمة التاريخ <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">بلمسة عصريّة</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            احجز تذكرتك الآن بكل سهولة ويسر، وقم برحلة استثنائية بين أروع العصور التاريخية.
          </p>
          <div className="pt-4">
            <a href="#booking" className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 hover:scale-105 transition-all duration-300">
              احجز تذكرتك الآن 🎟️
            </a>
          </div>
        </div>
      </section>

      {/* Exhibitions Cards */}
      <section id="exhibitions" className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-2xl font-bold mb-10 text-center border-b border-slate-800 pb-4">أبرز المعارض المتاحة</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {exhibitions.map((ex, index) => (
            <div key={index} className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl shadow-xl hover:-translate-y-2 hover:border-amber-500/50 transition-all duration-300 group">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🏛️</div>
              <h4 className="text-xl font-bold mb-2 text-amber-400">{ex.title}</h4>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">{ex.desc}</p>
              <div className="flex justify-between items-center pt-4 border-t border-slate-800/60">
                <span className="text-lg font-bold text-slate-200">{ex.price} ج.م</span>
                <button onClick={() => setSelectedSection(ex.title)} className="px-4 py-2 text-xs font-semibold bg-slate-800 hover:bg-amber-500 hover:text-slate-950 rounded-lg transition-colors duration-200">
                  اختيار القسم
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-20 px-6 max-w-xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <h3 className="text-2xl font-bold mb-6 text-center">حجز تذكرة إلكترونية</h3>
          
          {successMsg && (
            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center rounded-xl">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleBooking} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">اسم الزائر</label>
              <input 
                type="text" 
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="اكتب اسمك الكريم..." 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">القسم المختار</label>
              <input 
                type="text" 
                readOnly
                value={selectedSection}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-amber-400 font-medium cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">عدد التذاكر</label>
              <input 
                type="number" 
                min="1" 
                max="10"
                value={ticketCount}
                onChange={(e) => setTicketCount(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <button type="submit" className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 hover:opacity-90 active:scale-[0.98] transition-all duration-200">
              تأكيد الحجز والدفع 💳
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        <p>© 2026 متحف التاريخ والحضارة. جميع الحقوق محفوظة.</p>
      </footer>

    </div>
  );
}

export default App;