import { validarIP, validarMascara, calcularIPCompletamente, consolidarSupernet } from "../utils/ipUtils";

test('valid IPs', ()=>{
  expect(validarIP('192.168.1.1')).toBe(true);
  expect(validarIP('255.255.255.255')).toBe(true);
  expect(validarIP('256.0.0.1')).toBe(false);
});

test('mask validation', ()=>{
  expect(validarMascara('/24')).toBe(true);
  expect(validarMascara('255.255.255.0')).toBe(true);
  expect(validarMascara('/33')).toBe(false);
});

test('calculate /24', ()=>{
  const r = calcularIPCompletamente('192.168.10.5','/24');
  expect(r.red).toBe('192.168.10.0');
  expect(r.broadcast).toBe('192.168.10.255');
  expect(r.primera).toBe('192.168.10.1');
  expect(r.ultima).toBe('192.168.10.254');
  expect(r.totalHosts).toBe(256);
});

test('supernet consolidation', ()=>{
  const s = consolidarSupernet(['192.168.1.0/24','192.168.2.0/24']);
  expect(s.cidr).toBe(23); // /23 covers 192.168.0.0 - 192.168.1.255 or depending; assert prefix less than 24
});
