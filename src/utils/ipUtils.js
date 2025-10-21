// ipUtils.js - utilidades para cálculo de subneteo y superneteo
// Implementa:
// - parseo de IP y máscara (CIDR o dotted decimal)
// - cálculo de network, broadcast, primera/última IP usable
// - funciones auxiliares: validarIP, convertir a binario, clase, esPrivada
// - consolidarSupernet: tomando una lista de IPs/subredes devuelve la menor superred que las contiene

function pad8(b){ return b.toString(2).padStart(8,'0'); }

export function validarIP(ip){
  const regex = /^(25[0-5]|2[0-4]\d|[0-1]?\d{1,2})(\.(25[0-5]|2[0-4]\d|[0-1]?\d{1,2})){3}$/;
  return regex.test(ip);
}

export function validarMascara(m){
  if(typeof m !== 'string') return false;
  if(m.startsWith('/')) {
    const num = Number(m.slice(1));
    return Number.isInteger(num) && num >=0 && num <=32;
  }
  // dotted decimal mask
  if(!validarIP(m)) return false;
  const parts = m.split('.').map(Number);
  const bin = parts.map(p=>p.toString(2).padStart(8,'0')).join('');
  // mask must be a sequence of 1s followed by 0s
  return /^1+0+$/.test(bin) || /^1+$/.test(bin);
}

export function cidrToMask(cidr){
  const n = Number(cidr);
  let mask = [];
  let bits = '1'.repeat(n).padEnd(32,'0');
  for(let i=0;i<4;i++){
    mask.push(parseInt(bits.slice(i*8,(i+1)*8),2));
  }
  return mask.join('.');
}

export function maskToCidr(mask){
  if(mask.startsWith('/')) return Number(mask.slice(1));
  const parts = mask.split('.').map(Number);
  const bin = parts.map(p=>p.toString(2).padStart(8,'0')).join('');
  return (bin.match(/1/g) || []).length;
}

export function ipToBinaryString(ip){
  return ip.split('.').map(n=>pad8(Number(n))).join('.');
}

export function binaryStringToIp(bin){
  // bin like 32 chars '010101...' or with dots
  const clean = bin.replace(/\./g,'');
  let parts = [];
  for(let i=0;i<4;i++){
    parts.push(String(parseInt(clean.slice(i*8,(i+1)*8),2)));
  }
  return parts.join('.');
}

export function obtenerClase(ip){
  const first = Number(ip.split('.')[0]);
  if(first>=1 && first<=126) return 'A';
  if(first>=128 && first<=191) return 'B';
  if(first>=192 && first<=223) return 'C';
  if(first>=224 && first<=239) return 'D (multicast)';
  return 'E (experimental)';
}

export function esPrivada(ip){
  const [o1,o2] = ip.split('.').map(Number);
  if(o1===10) return true;
  if(o1===172 && o2>=16 && o2<=31) return true;
  if(o1===192 && o2===168) return true;
  return false;
}

function ipToInt(ip){
  return ip.split('.').map(Number).reduce((acc,oct)=> (acc<<8) + oct, 0) >>> 0;
}
function intToIp(int){
  return [(int>>>24)&255, (int>>>16)&255, (int>>>8)&255, int&255].join('.');
}

export function calcularIPCompletamente(ip, maskInput){
  // acepta maskInput como /24 o 255.255.255.0
  if(!validarIP(ip)) throw new Error('IP inválida');
  if(!validarMascara(maskInput)) throw new Error('Máscara inválida');

  const cidr = maskInput.startsWith('/') ? Number(maskInput.slice(1)) : maskToCidr(maskInput);
  const maskInt = cidr===0 ? 0 : (~0 << (32-cidr)) >>> 0;
  const ipInt = ipToInt(ip);
  const networkInt = ipInt & maskInt;
  const broadcastInt = networkInt | (~maskInt >>> 0);
  const totalHosts = Math.pow(2, 32 - cidr);
  const hostsUsables = cidr===31 ? 0 : (cidr===32 ? 0 : totalHosts - 2);

  const primera = cidr >=31 ? null : intToIp(networkInt + 1);
  const ultima = cidr >=31 ? null : intToIp(broadcastInt - 1);

  return {
    ip,
    ipBinaria: ipToBinaryString(ip),
    mascara: cidrToMask(cidr),
    mascaraBinaria: ipToBinaryString(cidrToMask(cidr)),
    cidr,
    clase: obtenerClase(ip),
    tipo: esPrivada(ip) ? 'Privada' : 'Pública',
    red: intToIp(networkInt),
    broadcast: intToIp(broadcastInt),
    primera,
    ultima,
    totalHosts,
    hostsUsables
  };
}

// SUPERNET: dada una lista de IPs/subredes, encontrar la superred mínima que las contenga.
// Input examples: ["192.168.1.0/24","192.168.2.0/24","10.0.0.0/8"]
export function consolidarSupernet(list){
  if(!Array.isArray(list)) throw new Error('Lista inválida');
  // convert each to network int and cidr
  const networks = list.map(item=>{
    const s = item.trim();
    if(s.includes('/')){
      const [addr, cd] = s.split('/');
      if(!validarIP(addr)) throw new Error('IP inválida en lista: '+addr);
      const cidr = Number(cd);
      if(!(cidr>=0 && cidr<=32)) throw new Error('CIDR inválido en: '+s);
      const netInt = ipToInt(addr) & ((cidr===0?0:(~0 << (32-cidr)) >>> 0));
      return {netInt, cidr};
    } else {
      // treat as single ip -> /32
      if(!validarIP(s)) throw new Error('IP inválida en lista: '+s);
      const netInt = ipToInt(s);
      return {netInt, cidr:32};
    }
  });

  // find min and max addresses covered by all networks
  let minAddr = Number.POSITIVE_INFINITY;
  let maxAddr = 0;
  networks.forEach(n=>{
    const mask = n.cidr===0?0:((~0 << (32-n.cidr)) >>> 0);
    const networkStart = n.netInt & mask;
    const networkEnd = networkStart | (~mask >>> 0);
    if(networkStart < minAddr) minAddr = networkStart;
    if(networkEnd > maxAddr) maxAddr = networkEnd;
  });

  // find common prefix length between minAddr and maxAddr
  let diff = minAddr ^ maxAddr;
  let prefix = 32;
  for(let i=31;i>=0;i--){
    if(diff & (1<<i)) { prefix = 31 - i; break; }
    if(i===0) prefix = 32;
  }
  // alternative: compute prefix by counting leading equal bits
  function leadingEqualBits(a,b){
    let x = a ^ b;
    if(x===0) return 32;
    let count = 0;
    for(let i=31;i>=0;i--){
      if(x & (1<<i)) break;
      count++;
    }
    return count;
  }
  prefix = leadingEqualBits(minAddr, maxAddr);
  const superCidr = prefix;
  const superMask = cidrToMask(superCidr);
  const superNetwork = intToIp(minAddr & ((superCidr===0?0:(~0 << (32-superCidr)) >>> 0)));

  return {
    network: superNetwork,
    cidr: superCidr,
    mask: superMask,
    note: 'Superred mínima que contiene todas las subredes dadas'
  };
}
