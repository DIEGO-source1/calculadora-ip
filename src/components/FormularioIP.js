import React, { useState } from "react";

export default function FormularioIP({ onSubmit, onSupernet }) {
  const [ip, setIp] = useState("");
  const [mascara, setMascara] = useState("");
  const [supernetInput, setSupernetInput] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onSubmit(ip.trim(), mascara.trim());
  };

  const submitSupernet = (e) => {
    e.preventDefault();
    onSupernet(supernetInput);
  };

  return (
    <div>
      <form className="form-card" onSubmit={submit}>
        <h2>Subneteo</h2>
        <input className="input" value={ip} onChange={e=>setIp(e.target.value)} placeholder="Dirección IP (ej: 192.168.1.10)" />
        <input className="input" value={mascara} onChange={e=>setMascara(e.target.value)} placeholder="Máscara (ej: /24 ó 255.255.255.0)" />
        <div style={{display:'flex',gap:10}}>
          <button className="button" type="submit">Calcular</button>
        </div>
      </form>

      <form className="form-card" style={{marginTop:16}} onSubmit={submitSupernet}>
        <h2>Superneteo</h2>
        <textarea className="input" rows={4} value={supernetInput} onChange={e=>setSupernetInput(e.target.value)} placeholder="Lista de IPs o subredes separadas por coma, punto y coma o nueva línea. Ej: 192.168.1.0/24, 192.168.2.0/24" />
        <div style={{display:'flex',gap:10}}>
          <button className="button" type="submit">Consolidar</button>
        </div>
      </form>
    </div>
  );
}
