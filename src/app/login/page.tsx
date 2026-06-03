"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://church-api.campdevapp.web.id/api/v1";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [showRegPass, setShowRegPass] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"login" | "register">("login");
  const [registerForm, setRegisterForm] = useState({
    fullName: "", email: "", username: "", password: "",
    churchName: "", churchSubdomain: "",
    denominationId: "", districtId: "", churchLocalId: "",
  });
  const [denominations, setDenominations] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  const [locals, setLocals] = useState<any[]>([]);

  useEffect(() => {
    fetch(API_URL + "/denominations").then(r => r.json()).then(d => setDenominations(d.data || []));
  }, []);

  useEffect(() => {
    if (!registerForm.denominationId) { setDistricts([]); setLocals([]); return; }
    fetch(API_URL + "/denominations/" + registerForm.denominationId + "/districts").then(r => r.json()).then(d => setDistricts(d.data || []));
    setRegisterForm(f => ({ ...f, districtId: "", churchLocalId: "" }));
    setLocals([]);
  }, [registerForm.denominationId]);

  useEffect(() => {
    if (!registerForm.districtId) { setLocals([]); return; }
    fetch(API_URL + "/denominations/districts/" + registerForm.districtId + "/locals").then(r => r.json()).then(d => setLocals(d.data || []));
    setRegisterForm(f => ({ ...f, churchLocalId: "" }));
  }, [registerForm.districtId]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    try { await login(form.email, form.password); router.push("/dashboard"); }
    catch (err: any) { setError(err?.response?.data?.message || "Login gagal."); }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); setError("");
    try {
      const { authService } = await import("@/services/api");
      await authService.register(registerForm);
      setTab("login"); alert("Registrasi berhasil! Silakan login.");
    } catch (err: any) { setError(err?.response?.data?.message || "Registrasi gagal."); }
  };

  const inp: any = { width: "100%", padding: "0.625rem 0.875rem", border: "1.5px solid #E2E8F0", borderRadius: "8px", fontSize: "0.875rem", color: "#1E293B", outline: "none", boxSizing: "border-box", background: "#F8FAFC" };
  const lbl: any = { display: "block", fontSize: "0.8125rem", fontWeight: "500", color: "#374151", marginBottom: "0.375rem" };
  const fld: any = { marginBottom: "0.875rem" };
  const eyeBtn: any = { position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1rem", color: "#64748B" };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div style={{ background: "white", borderRadius: "20px", padding: "2rem", width: "100%", maxWidth: "460px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div style={{ width: "60px", height: "60px", background: "linear-gradient(135deg, #667eea, #764ba2)", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 0.75rem", fontSize: "1.75rem" }}>⛪</div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#1E293B" }}>Church Management</h1>
          <p style={{ color: "#64748B", fontSize: "0.875rem", marginTop: "0.25rem" }}>Platform Manajemen Gereja Terpadu</p>
        </div>
        <div style={{ display: "flex", background: "#F1F5F9", borderRadius: "10px", padding: "4px", marginBottom: "1.5rem" }}>
          {(["login", "register"] as const).map(t => (
            <button key={t} onClick={() => { setTab(t); setError(""); }} style={{ flex: 1, padding: "0.5rem", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "500", fontSize: "0.875rem", background: tab === t ? "white" : "transparent", color: tab === t ? "#4F46E5" : "#64748B", boxShadow: tab === t ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
              {t === "login" ? "Login" : "Daftar Gereja"}
            </button>
          ))}
        </div>
        {error && <div style={{ background: "#FEE2E2", color: "#991B1B", padding: "0.75rem", borderRadius: "8px", fontSize: "0.875rem", marginBottom: "1rem" }}>{error}</div>}
        {tab === "login" ? (
          <form onSubmit={handleLogin}>
            <div style={fld}><label style={lbl}>Email</label><input style={inp} type="email" placeholder="admin@gereja.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>
            <div style={fld}><label style={lbl}>Password</label>
              <div style={{ position: "relative" }}>
                <input style={{ ...inp, paddingRight: "2.5rem" }} type={showPass ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                <button type="button" onClick={() => setShowPass(!showPass)} style={eyeBtn}>{showPass ? "🙈" : "👁"}</button>
              </div>
            </div>
            <button type="submit" disabled={isLoading} style={{ width: "100%", padding: "0.75rem", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "10px", fontSize: "0.9375rem", fontWeight: "600", cursor: isLoading ? "not-allowed" : "pointer", opacity: isLoading ? 0.7 : 1 }}>
              {isLoading ? "Masuk..." : "Masuk"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <p style={{ fontSize: "0.8125rem", color: "#64748B", marginBottom: "1rem", background: "#F0F9FF", padding: "0.625rem", borderRadius: "8px", borderLeft: "3px solid #667eea" }}>👤 Data Admin Gereja</p>
            <div style={fld}><label style={lbl}>Nama Lengkap *</label><input style={inp} type="text" placeholder="John Doe" value={registerForm.fullName} onChange={e => setRegisterForm({ ...registerForm, fullName: e.target.value })} required /></div>
            <div style={fld}><label style={lbl}>Email *</label><input style={inp} type="email" placeholder="admin@gereja.com" value={registerForm.email} onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })} required /></div>
            <div style={fld}><label style={lbl}>Username *</label><input style={inp} type="text" placeholder="johndoe" value={registerForm.username} onChange={e => setRegisterForm({ ...registerForm, username: e.target.value })} required /></div>
            <div style={fld}><label style={lbl}>Password *</label>
              <div style={{ position: "relative" }}>
                <input style={{ ...inp, paddingRight: "2.5rem" }} type={showRegPass ? "text" : "password"} placeholder="••••••••" value={registerForm.password} onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })} required />
                <button type="button" onClick={() => setShowRegPass(!showRegPass)} style={eyeBtn}>{showRegPass ? "🙈" : "👁"}</button>
              </div>
            </div>
            <p style={{ fontSize: "0.8125rem", color: "#64748B", margin: "1rem 0 0.75rem", background: "#F0FDF4", padding: "0.625rem", borderRadius: "8px", borderLeft: "3px solid #22C55E" }}>⛪ Data Gereja</p>
            <div style={fld}><label style={lbl}>Denominasi *</label>
              <select style={inp} value={registerForm.denominationId} onChange={e => setRegisterForm({ ...registerForm, denominationId: e.target.value })} required>
                <option value="">-- Pilih Denominasi --</option>
                {denominations.map((d: any) => <option key={d.id} value={d.id}>{d.abbreviation} - {d.name}</option>)}
              </select>
            </div>
            {districts.length > 0 && (
              <div style={fld}><label style={lbl}>Wilayah / Distrik</label>
                <select style={inp} value={registerForm.districtId} onChange={e => setRegisterForm({ ...registerForm, districtId: e.target.value })}>
                  <option value="">-- Pilih Distrik --</option>
                  {districts.map((d: any) => <option key={d.id} value={d.id}>{d.name}{d.region ? " (" + d.region + ")" : ""}</option>)}
                </select>
              </div>
            )}
            {locals.length > 0 && (
              <div style={fld}><label style={lbl}>Sub Gereja / Gereja Lokal</label>
                <select style={inp} value={registerForm.churchLocalId} onChange={e => {
                  const local = locals.find((l: any) => l.id === e.target.value);
                  setRegisterForm({ ...registerForm, churchLocalId: e.target.value, churchName: local ? local.name : registerForm.churchName });
                }}>
                  <option value="">-- Pilih Sub Gereja --</option>
                  {locals.map((l: any) => <option key={l.id} value={l.id}>{l.name}{l.city ? " - " + l.city : ""}</option>)}
                  <option value="other">Lainnya (isi manual)</option>
                </select>
              </div>
            )}
            <div style={fld}><label style={lbl}>Nama Gereja *</label><input style={inp} type="text" placeholder="GMI Betlehem Jakarta" value={registerForm.churchName} onChange={e => setRegisterForm({ ...registerForm, churchName: e.target.value })} required /></div>
            <div style={fld}><label style={lbl}>Subdomain *</label>
              <input style={inp} type="text" placeholder="gmi-betlehem" value={registerForm.churchSubdomain} onChange={e => setRegisterForm({ ...registerForm, churchSubdomain: e.target.value.toLowerCase().replace(/\s+/g, "-") })} required />
              <p style={{ fontSize: "0.75rem", color: "#94A3B8", marginTop: "0.25rem" }}>Huruf kecil, tanpa spasi. Contoh: gmi-betlehem-jkt</p>
            </div>
            <button type="submit" style={{ width: "100%", marginTop: "0.5rem", padding: "0.75rem", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "10px", fontSize: "0.9375rem", fontWeight: "600", cursor: "pointer" }}>
              Daftarkan Gereja
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
