import React from "react";

export default function Resultados({ resultados, supernetResult }) {
  if (!resultados && !supernetResult) return null;

  return (
    <div>
      {resultados && (
        <div className="results-card">
          <h3>Resultados de subneteo</h3>
          <div className="row"><div className="key">Clase</div><div className="value">{resultados.clase}</div></div>
          <div className="row"><div className="key">Tipo</div><div className="value">{resultados.tipo}</div></div>
          <div className="row"><div className="key">IP (bin)</div><div className="value">{resultados.ipBinaria}</div></div>
          <div className="row"><div className="key">Mascara (bin)</div><div className="value">{resultados.mascaraBinaria}</div></div>
          <div className="row"><div className="key">Dirección de red</div><div className="value">{resultados.red}</div></div>
          <div className="row"><div className="key">Broadcast</div><div className="value">{resultados.broadcast}</div></div>
          <div className="row"><div className="key">Primera IP usable</div><div className="value">{resultados.primera}</div></div>
          <div className="row"><div className="key">Última IP usable</div><div className="value">{resultados.ultima}</div></div>
          <div className="row"><div className="key">Total hosts</div><div className="value">{resultados.totalHosts}</div></div>
          <div className="row"><div className="key">Hosts utilizables</div><div className="value">{resultados.hostsUsables}</div></div>
        </div>
      )}
      {supernetResult && (
        <div className="results-card">
          <h3>Resultado de superneteo</h3>
          <div className="row"><div className="key">Supernet</div><div className="value">{supernetResult.network}/{supernetResult.cidr}</div></div>
          <div className="row"><div className="key">Mascara</div><div className="value">{supernetResult.mask}</div></div>
          <div className="row"><div className="key">Notas</div><div className="value">{supernetResult.note}</div></div>
        </div>
      )}
    </div>
  );
}
