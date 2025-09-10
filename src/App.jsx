import React, { useState } from 'react'

export default function App() {
  const [principal, setPrincipal] = useState(100000);
  const [months, setMonths] = useState(12);
  const [rate, setRate] = useState(0.05);
  const [mode, setMode] = useState('annuity');
  const [rows, setRows] = useState([]);

  function formatMoney(n) {
    return Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function calcMonthlyPayment(P, r, n) {
    if (n <= 0) return 0;
    if (r === 0) return P / n;
    return (r * P) / (1 - Math.pow(1 + r, -n));
  }

  function generateSchedule() {
    const P = Number(principal) || 0;
    const n = Number(months) || 0;
    const r = Number(rate) || 0;
    let schedule = [];

    if (n <= 0) {
      setRows([]);
      return;
    }

    if (mode === 'annuity') {
      const mPayment = calcMonthlyPayment(P, r, n);
      let balance = P;
      for (let i = 1; i <= n; i++) {
        const interest = balance * r;
        const payment = i === n ? Math.min(mPayment, balance + interest) : mPayment;
        const principalPortion = payment - interest;
        const closing = balance - principalPortion;
        schedule.push({ month: i, opening: balance, interest, payment, principalPortion, closing });
        balance = closing;
      }
    } else {
      const principalPortion = P / n;
      let balance = P;
      for (let i = 1; i <= n; i++) {
        const interest = balance * r;
        let payment = principalPortion + interest;
        if (i === n) payment = Math.min(payment, balance + interest);
        const closing = balance - principalPortion;
        schedule.push({ month: i, opening: balance, interest, payment, principalPortion, closing });
        balance = closing;
      }
    }

    setRows(schedule);
  }

  const totals = rows.reduce((acc, row) => {
    acc.interest += row.interest;
    acc.repayment += row.payment;
    return acc;
  }, { interest: 0, repayment: 0 });

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="bg-[#002060] text-white">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#007A33] flex items-center justify-center text-white font-bold">KU</div>
            <div>
              <div className="text-lg font-bold">Kenyatta University</div>
              <div className="text-sm">Non-Teaching Staff Welfare</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#about" className="hover:underline">About</a>
            <a href="#loan" className="hover:underline">Loan Calculator</a>
            <a href="#join" className="hover:underline">Join</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#002060]">Kenyatta University Non-Teaching Staff Welfare</h1>
            <p className="mt-4 text-gray-700">Building Staff Welfare with Excellence</p>

            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <div className="p-4 border rounded"> 
                <h4 className="font-semibold">Mission</h4>
                <p className="text-sm">To foster unity and provide reliable welfare solutions that empower non-teaching staff to thrive within and beyond Kenyatta University.</p>
              </div>
              <div className="p-4 border rounded">
                <h4 className="font-semibold">Motto</h4>
                <p className="text-sm">Strength in Unity, Growth in Welfare</p>
              </div>
            </div>

          </div>

          <div className="p-6 bg-[#f7fafc] rounded shadow">
            <h3 className="font-bold text-[#002060]">Quick Actions</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li>• Review loans, join welfare, support staff</li>
              <li>• Membership registration and records</li>
              <li>• Access to financial education and support</li>
            </ul>
            <div className="mt-6">
              <a href="#join" className="inline-block bg-[#007A33] text-white px-4 py-2 rounded">Join Now</a>
            </div>
          </div>
        </section>

        <section id="about" className="mt-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border rounded">
              <h4 className="font-bold">Vision</h4>
              <p className="text-sm">To be a model of staff welfare excellence, fostering unity, dignity, and sustainable growth within Kenyatta University and beyond.</p>
            </div>
            <div className="p-6 border rounded">
              <h4 className="font-bold">Core Values</h4>
              <ul className="text-sm mt-2 space-y-1">
                <li>• Unity</li>
                <li>• Integrity</li>
                <li>• Service</li>
                <li>• Growth</li>
                <li>• Excellence</li>
              </ul>
            </div>
            <div className="p-6 border rounded">
              <h4 className="font-bold">Tagline</h4>
              <p className="text-sm">Building Staff Welfare with Excellence</p>
            </div>
          </div>
        </section>

        <section id="loan" className="mt-12">
          <h2 className="text-2xl font-bold text-[#002060]">Loan Repayment Calculator</h2>
          <p className="text-sm text-gray-700 mt-2">Choose calculation mode: Annuity (equal monthly payment) or Equal Principal (principal portion constant).</p>

          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <div className="p-6 border rounded">
              <label className="block text-sm font-medium">Principal</label>
              <input type="number" value={principal} onChange={(e)=>setPrincipal(e.target.value)} className="mt-1 w-full p-2 border rounded" />

              <label className="block text-sm font-medium mt-3">Months</label>
              <input type="number" value={months} onChange={(e)=>setMonths(e.target.value)} className="mt-1 w-full p-2 border rounded" />

              <label className="block text-sm font-medium mt-3">Monthly Rate (decimal)</label>
              <input type="number" step="0.0001" value={rate} onChange={(e)=>setRate(e.target.value)} className="mt-1 w-full p-2 border rounded" />

              <label className="block text-sm font-medium mt-3">Mode</label>
              <select value={mode} onChange={(e)=>setMode(e.target.value)} className="mt-1 w-full p-2 border rounded">
                <option value="annuity">Annuity (equal payment)</option>
                <option value="equal-principal">Equal Principal</option>
              </select>

              <button onClick={generateSchedule} className="mt-4 bg-[#002060] text-white px-4 py-2 rounded">Calculate</button>

              <div className="mt-4 text-sm">
                <div>Totals (active rows):</div>
                <div className="mt-2">Total Interest: <strong>{formatMoney(totals.interest)}</strong></div>
                <div>Total Repayment: <strong>{formatMoney(totals.repayment)}</strong></div>
              </div>
            </div>

            <div className="p-6 border rounded overflow-auto max-h-96">
              <h4 className="font-semibold">Amortization Schedule</h4>
              {rows.length===0? (
                <p className="text-sm text-gray-500 mt-3">No schedule yet — enter inputs and click Calculate.</p>
              ) : (
                <table className="w-full text-sm mt-3 border-collapse">
                  <thead>
                    <tr className="text-left">
                      <th className="pb-2">Month</th>
                      <th className="pb-2">Opening</th>
                      <th className="pb-2">Interest</th>
                      <th className="pb-2">Payment</th>
                      <th className="pb-2">Principal</th>
                      <th className="pb-2">Closing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(r=> (
                      <tr key={r.month} className="border-t">
                        <td className="py-1">{r.month}</td>
                        <td className="py-1">{formatMoney(r.opening)}</td>
                        <td className="py-1">{formatMoney(r.interest)}</td>
                        <td className="py-1">{formatMoney(r.payment)}</td>
                        <td className="py-1">{formatMoney(r.principalPortion)}</td>
                        <td className="py-1">{formatMoney(r.closing)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </section>

        <section id="join" className="mt-12">
          <h2 className="text-2xl font-bold text-[#002060]">Membership Registration</h2>
          <p className="text-sm text-gray-700 mt-2">Register to become a member and access welfare services.</p>

          <form className="mt-4 grid md:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); alert('Thank you — form submitted (demo).')}}>
            <input className="p-2 border rounded" placeholder="Full name" />
            <input className="p-2 border rounded" placeholder="Employee ID" />
            <input className="p-2 border rounded" placeholder="Department" />
            <input className="p-2 border rounded" placeholder="Phone or Email" />
            <textarea className="p-2 border rounded md:col-span-2" placeholder="Additional notes (optional)" />
            <button className="bg-[#007A33] text-white px-4 py-2 rounded md:col-span-2">Submit Registration</button>
          </form>
        </section>

        <section id="contact" className="mt-12 mb-20">
          <h3 className="text-xl font-bold">Contact & Support</h3>
          <p className="text-sm text-gray-700 mt-2">For enquiries, reach out to the welfare committee or email <a href="mailto:welfare@ku.ac.ke" className="text-[#002060] underline">welfare@ku.ac.ke</a>.</p>

          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="p-4 border rounded">Committee Office<br/>Kenyatta University</div>
            <div className="p-4 border rounded">Phone: +254 700 000000</div>
            <div className="p-4 border rounded">Email: welfare@ku.ac.ke</div>
          </div>
        </section>

      </main>

      <footer className="bg-gray-100 py-6">
        <div className="container mx-auto px-6 text-sm text-gray-700">© {new Date().getFullYear()} Kenyatta University Non-Teaching Staff Welfare — {"Building Staff Welfare with Excellence"}</div>
      </footer>
    </div>
  )
}
