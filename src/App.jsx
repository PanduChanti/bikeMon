import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Bluetooth,
  BluetoothConnected,
  BluetoothOff,
  BluetoothSearching,
  Activity,
  Cpu,
  Database,
  FileCode,
  Gauge,
  History,
  Settings,
  Layers,
  Radio,
  RefreshCw,
  Play,
  Pause,
  Trash2,
  Download,
  Copy,
  Check,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Search,
  Send,
  Plus,
  X,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  Menu,
  Terminal,
  ShieldAlert,
  ShieldCheck,
  Zap,
  Thermometer,
  Battery,
  Fuel,
  Clock,
  Wrench,
  Sliders,
  HelpCircle,
  Bug,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

/* ============================================================================
 * 1. COMPLETE 50+ BLUETOOTH SIG & VENDOR SERVICE REGISTRY
 * ============================================================================ */

const DEFAULT_OPTIONAL_SERVICES = [
  // Standard Bluetooth SIG 16-bit Services
  0x1800, // Generic Access
  0x1801, // Generic Attribute
  0x1802, // Immediate Alert
  0x1803, // Link Loss
  0x1804, // Tx Power
  0x1805, // Current Time Service
  0x1806, // Reference Time Update Service
  0x1807, // Next DST Change Service
  0x1808, // Glucose
  0x1809, // Health Thermometer
  0x180a, // Device Information
  0x180d, // Heart Rate
  0x180e, // Phone Alert Status Service
  0x180f, // Battery Service
  0x1810, // Blood Pressure
  0x1811, // Alert Notification Service
  0x1812, // Human Interface Device (HID)
  0x1813, // Scan Parameters
  0x1814, // Running Speed and Cadence (RSC)
  0x1815, // Automation IO
  0x1816, // Cycling Speed and Cadence (CSC)
  0x1818, // Cycling Power
  0x1819, // Location and Navigation
  0x181a, // Environmental Sensing
  0x181b, // Body Composition
  0x181c, // User Data
  0x181d, // Weight Scale
  0x181e, // Bond Management
  0x181f, // Continuous Glucose Monitoring
  0x1820, // Internet Protocol Support
  0x1821, // Indoor Positioning
  0x1822, // Pulse Oximeter
  0x1823, // HTTP Proxy
  0x1824, // Transport Discovery
  0x1825, // Object Transfer
  0x1826, // Fitness Machine (FTMS)
  0x1827, // Mesh Provisioning
  0x1828, // Mesh Proxy
  0x183a, // Insulin Delivery
  0x183b, // Binary Sensor
  0x183c, // Emergency Configuration
  0x183e, // Physical Activity Monitor
  0x1843, // Audio Input Control
  0x1844, // Volume Control
  0x1848, // Media Control
  0x184d, // Microphone Control
  // Common Vendor / Wearable / Serial / OBD-II BLE Services
  0x18f0, // Serial BLE
  0xfee0, // Xiaomi / Amazfit / Huami Wearable
  0xfee1, // Huami / Mi Band Auth & Data
  0xfee7, // WeChat / Wearable BLE
  0xffe0, // HM-10 / CC2541 / OBD-II Serial BLE
  0xfff0, // OBD-II / ELM327 BLE
  '6e400001-b5a3-f393-e0a9-e50e24dcca9e', // Nordic UART Service (NUS)
  'e7810a71-73ae-499d-8c15-faa9aef0c3f2', // Vgate iCar / ELM327 OBD-II BLE
  '49535343-fe7d-4ae5-8fa9-9fafd205e455', // Microchip / ISSC Transparent UART
];

const KNOWN_SERVICES = {
  '00001800-0000-1000-8000-00805f9b34fb': 'Generic Access',
  '00001801-0000-1000-8000-00805f9b34fb': 'Generic Attribute',
  '00001802-0000-1000-8000-00805f9b34fb': 'Immediate Alert',
  '00001803-0000-1000-8000-00805f9b34fb': 'Link Loss',
  '00001804-0000-1000-8000-00805f9b34fb': 'Tx Power',
  '00001805-0000-1000-8000-00805f9b34fb': 'Current Time Service',
  '00001806-0000-1000-8000-00805f9b34fb': 'Reference Time Update',
  '00001807-0000-1000-8000-00805f9b34fb': 'Next DST Change',
  '00001808-0000-1000-8000-00805f9b34fb': 'Glucose',
  '00001809-0000-1000-8000-00805f9b34fb': 'Health Thermometer',
  '0000180a-0000-1000-8000-00805f9b34fb': 'Device Information',
  '0000180d-0000-1000-8000-00805f9b34fb': 'Heart Rate',
  '0000180e-0000-1000-8000-00805f9b34fb': 'Phone Alert Status',
  '0000180f-0000-1000-8000-00805f9b34fb': 'Battery Service',
  '00001810-0000-1000-8000-00805f9b34fb': 'Blood Pressure',
  '00001811-0000-1000-8000-00805f9b34fb': 'Alert Notification',
  '00001812-0000-1000-8000-00805f9b34fb': 'Human Interface Device',
  '00001813-0000-1000-8000-00805f9b34fb': 'Scan Parameters',
  '00001814-0000-1000-8000-00805f9b34fb': 'Running Speed & Cadence',
  '00001815-0000-1000-8000-00805f9b34fb': 'Automation IO',
  '00001816-0000-1000-8000-00805f9b34fb': 'Cycling Speed & Cadence',
  '00001818-0000-1000-8000-00805f9b34fb': 'Cycling Power',
  '00001819-0000-1000-8000-00805f9b34fb': 'Location and Navigation',
  '0000181a-0000-1000-8000-00805f9b34fb': 'Environmental Sensing',
  '0000181b-0000-1000-8000-00805f9b34fb': 'Body Composition',
  '0000181c-0000-1000-8000-00805f9b34fb': 'User Data',
  '0000181d-0000-1000-8000-00805f9b34fb': 'Weight Scale',
  '00001820-0000-1000-8000-00805f9b34fb': 'Internet Protocol Support',
  '00001821-0000-1000-8000-00805f9b34fb': 'Indoor Positioning',
  '00001822-0000-1000-8000-00805f9b34fb': 'Pulse Oximeter',
  '00001826-0000-1000-8000-00805f9b34fb': 'Fitness Machine',
  '0000183a-0000-1000-8000-00805f9b34fb': 'Insulin Delivery',
  '0000183e-0000-1000-8000-00805f9b34fb': 'Physical Activity Monitor',
  '00001843-0000-1000-8000-00805f9b34fb': 'Audio Input Control',
  '00001844-0000-1000-8000-00805f9b34fb': 'Volume Control',
  '00001848-0000-1000-8000-00805f9b34fb': 'Media Control',
  '0000184d-0000-1000-8000-00805f9b34fb': 'Microphone Control',
  '000018f0-0000-1000-8000-00805f9b34fb': 'Serial BLE Service (18F0)',
  '0000fee0-0000-1000-8000-00805f9b34fb': 'Wearable Telemetry (FEE0)',
  '0000fee1-0000-1000-8000-00805f9b34fb': 'Wearable Auth / Data (FEE1)',
  '0000fee7-0000-1000-8000-00805f9b34fb': 'Wearable / IoT Service (FEE7)',
  '0000ffe0-0000-1000-8000-00805f9b34fb': 'HM-10 / Serial BLE Bridge',
  '0000fff0-0000-1000-8000-00805f9b34fb': 'OBD-II / ELM327 BLE Service',
  '6e400001-b5a3-f393-e0a9-e50e24dcca9e': 'Nordic UART Service (NUS)',
  'e7810a71-73ae-499d-8c15-faa9aef0c3f2': 'Vgate / ELM327 OBD-II BLE',
  '49535343-fe7d-4ae5-8fa9-9fafd205e455': 'Microchip Transparent UART',
};

const KNOWN_CHARACTERISTICS = {
  '00002a00-0000-1000-8000-00805f9b34fb': 'Device Name',
  '00002a01-0000-1000-8000-00805f9b34fb': 'Appearance',
  '00002a04-0000-1000-8000-00805f9b34fb': 'Peripheral Preferred Connection Params',
  '00002a05-0000-1000-8000-00805f9b34fb': 'Service Changed',
  '00002a06-0000-1000-8000-00805f9b34fb': 'Alert Level',
  '00002a07-0000-1000-8000-00805f9b34fb': 'Tx Power Level',
  '00002a0f-0000-1000-8000-00805f9b34fb': 'Local Time Information',
  '00002a14-0000-1000-8000-00805f9b34fb': 'Reference Time Information',
  '00002a19-0000-1000-8000-00805f9b34fb': 'Battery Level',
  '00002a1c-0000-1000-8000-00805f9b34fb': 'Temperature Measurement',
  '00002a23-0000-1000-8000-00805f9b34fb': 'System ID',
  '00002a24-0000-1000-8000-00805f9b34fb': 'Model Number String',
  '00002a25-0000-1000-8000-00805f9b34fb': 'Serial Number String',
  '00002a26-0000-1000-8000-00805f9b34fb': 'Firmware Revision String',
  '00002a27-0000-1000-8000-00805f9b34fb': 'Hardware Revision String',
  '00002a28-0000-1000-8000-00805f9b34fb': 'Software Revision String',
  '00002a29-0000-1000-8000-00805f9b34fb': 'Manufacturer Name String',
  '00002a2a-0000-1000-8000-00805f9b34fb': 'IEEE 11073-20601 Regulatory Cert',
  '00002a2b-0000-1000-8000-00805f9b34fb': 'Current Time',
  '00002a37-0000-1000-8000-00805f9b34fb': 'Heart Rate Measurement',
  '00002a38-0000-1000-8000-00805f9b34fb': 'Body Sensor Location',
  '00002a39-0000-1000-8000-00805f9b34fb': 'Heart Rate Control Point',
  '00002a50-0000-1000-8000-00805f9b34fb': 'PnP ID',
  '00002a53-0000-1000-8000-00805f9b34fb': 'RSC Measurement',
  '00002a5b-0000-1000-8000-00805f9b34fb': 'CSC Measurement',
  '00002a63-0000-1000-8000-00805f9b34fb': 'Cycling Power Measurement',
  '00002a6d-0000-1000-8000-00805f9b34fb': 'Pressure',
  '00002a6e-0000-1000-8000-00805f9b34fb': 'Temperature',
  '00002a6f-0000-1000-8000-00805f9b34fb': 'Humidity',
  '6e400002-b5a3-f393-e0a9-e50e24dcca9e': 'Nordic UART TX (Write)',
  '6e400003-b5a3-f393-e0a9-e50e24dcca9e': 'Nordic UART RX (Notify)',
  '0000ffe1-0000-1000-8000-00805f9b34fb': 'HM-10 Serial Read/Write/Notify',
  '0000fff1-0000-1000-8000-00805f9b34fb': 'OBD-II Notify (RX)',
  '0000fff2-0000-1000-8000-00805f9b34fb': 'OBD-II Write (TX)',
  'bef8d6c9-9c21-4c9e-b632-bd58c1009f9f': 'Vgate OBD-II Read/Write/Notify',
};

const SERVICE_CHANGED_UUID = '00002a05-0000-1000-8000-00805f9b34fb';

const DEVICE_INFO_FIELDS = [
  { uuid: '00002a29-0000-1000-8000-00805f9b34fb', label: 'Manufacturer Name', type: 'utf8' },
  { uuid: '00002a24-0000-1000-8000-00805f9b34fb', label: 'Model Number', type: 'utf8' },
  { uuid: '00002a25-0000-1000-8000-00805f9b34fb', label: 'Serial Number', type: 'utf8' },
  { uuid: '00002a27-0000-1000-8000-00805f9b34fb', label: 'Hardware Revision', type: 'utf8' },
  { uuid: '00002a26-0000-1000-8000-00805f9b34fb', label: 'Firmware Revision', type: 'utf8' },
  { uuid: '00002a28-0000-1000-8000-00805f9b34fb', label: 'Software Revision', type: 'utf8' },
  { uuid: '00002a23-0000-1000-8000-00805f9b34fb', label: 'System ID', type: 'hex' },
  { uuid: '00002a50-0000-1000-8000-00805f9b34fb', label: 'PnP ID', type: 'hex' },
];

const OBD_BRIDGE_SERVICES = new Set([
  '0000fff0-0000-1000-8000-00805f9b34fb',
  '0000ffe0-0000-1000-8000-00805f9b34fb',
  'e7810a71-73ae-499d-8c15-faa9aef0c3f2',
  '6e400001-b5a3-f393-e0a9-e50e24dcca9e',
  '49535343-fe7d-4ae5-8fa9-9fafd205e455',
]);

const getServiceName = (uuid) => KNOWN_SERVICES[uuid?.toLowerCase()] || 'Custom / Unknown Service';
const getCharacteristicName = (uuid) =>
  KNOWN_CHARACTERISTICS[uuid?.toLowerCase()] || 'Custom / Unknown Characteristic';

const normalizeUuidInput = (raw) => {
  const cleaned = (raw || '').trim().toLowerCase();
  if (/^0x[0-9a-f]{4}$/.test(cleaned)) return parseInt(cleaned, 16);
  if (/^[0-9a-f]{4}$/.test(cleaned)) return parseInt(cleaned, 16);
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
};

/* ============================================================================
 * 2. UNIVERSAL RAW DECODER + VERIFIED BLUETOOTH SIG PARSER + OBD-II PARSER
 * ============================================================================ */

const decodeBytes = (bytes) => {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  const length = arr.length;
  const view = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);

  const hex = Array.from(arr)
    .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
    .join(' ');
  const hexArray = `[${Array.from(arr)
    .map((b) => '0x' + b.toString(16).padStart(2, '0').toUpperCase())
    .join(', ')}]`;
  const decArray = `[${Array.from(arr).join(', ')}]`;
  const binary = Array.from(arr)
    .map((b) => b.toString(2).padStart(8, '0'))
    .join(' ');
  const ascii = Array.from(arr)
    .map((b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : '.'))
    .join('');

  let utf8 = '';
  let utf8Valid = false;
  if (length > 0) {
    try {
      utf8 = new TextDecoder('utf-8', { fatal: true }).decode(arr);
      const printable = Array.from(utf8).filter((ch) => {
        const c = ch.charCodeAt(0);
        return c >= 32 || c === 9 || c === 10 || c === 13;
      }).length;
      utf8Valid = printable / utf8.length >= 0.7;
    } catch {
      utf8Valid = false;
      utf8 = new TextDecoder('utf-8', { fatal: false }).decode(arr);
    }
  }

  const numbers = {
    uint8: length >= 1 ? view.getUint8(0) : null,
    int8: length >= 1 ? view.getInt8(0) : null,
    uint16LE: length >= 2 ? view.getUint16(0, true) : null,
    uint16BE: length >= 2 ? view.getUint16(0, false) : null,
    int16LE: length >= 2 ? view.getInt16(0, true) : null,
    int16BE: length >= 2 ? view.getInt16(0, false) : null,
    uint32LE: length >= 4 ? view.getUint32(0, true) : null,
    uint32BE: length >= 4 ? view.getUint32(0, false) : null,
    int32LE: length >= 4 ? view.getInt32(0, true) : null,
    int32BE: length >= 4 ? view.getInt32(0, false) : null,
    float32LE: length >= 4 ? Number(view.getFloat32(0, true).toFixed(4)) : null,
    float32BE: length >= 4 ? Number(view.getFloat32(0, false).toFixed(4)) : null,
    float64LE: length >= 8 ? Number(view.getFloat64(0, true).toFixed(6)) : null,
    float64BE: length >= 8 ? Number(view.getFloat64(0, false).toFixed(6)) : null,
  };

  return {
    bytes: Array.from(arr),
    length,
    hex,
    hexArray,
    decArray,
    binary,
    ascii,
    utf8,
    utf8Valid,
    numbers,
  };
};

// Verified Bluetooth SIG Standard Decoder (strictly for recognized SIG UUIDs)
const decodeStandardSIG = (charUuid, bytes) => {
  const uuid = (charUuid || '').toLowerCase();
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  if (arr.length === 0) return null;
  const view = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);

  if (uuid === '00002a19-0000-1000-8000-00805f9b34fb' && arr.length >= 1) {
    const pct = view.getUint8(0);
    return { title: 'Battery Level', summary: `${pct}%`, fields: [{ k: 'Charge', v: `${pct}%` }] };
  }

  if (uuid === '00002a37-0000-1000-8000-00805f9b34fb' && arr.length >= 2) {
    const flags = view.getUint8(0);
    const is16Bit = (flags & 0x01) !== 0;
    const contactSupported = (flags & 0x04) !== 0;
    const contactDetected = (flags & 0x02) !== 0;
    const hasEE = (flags & 0x08) !== 0;
    const hasRR = (flags & 0x10) !== 0;
    let offset = 1;
    const bpm = is16Bit && arr.length >= 3 ? view.getUint16(offset, true) : view.getUint8(offset);
    offset += is16Bit ? 2 : 1;
    const fields = [{ k: 'Heart Rate', v: `${bpm} BPM` }];
    if (contactSupported) {
      fields.push({ k: 'Sensor Contact', v: contactDetected ? 'Detected' : 'Not Detected' });
    }
    if (hasEE && arr.length >= offset + 2) {
      fields.push({ k: 'Energy Expended', v: `${view.getUint16(offset, true)} kJ` });
      offset += 2;
    }
    if (hasRR && arr.length >= offset + 2) {
      const rrs = [];
      while (offset + 1 < arr.length) {
        rrs.push(`${Math.round((view.getUint16(offset, true) / 1024) * 1000)} ms`);
        offset += 2;
      }
      fields.push({ k: 'RR Intervals', v: rrs.join(', ') });
    }
    return { title: 'Heart Rate Measurement', summary: `${bpm} BPM`, fields };
  }

  if (uuid === '00002a2b-0000-1000-8000-00805f9b34fb' && arr.length >= 7) {
    const year = view.getUint16(0, true);
    const month = view.getUint8(2);
    const day = view.getUint8(3);
    const hour = view.getUint8(4);
    const min = view.getUint8(5);
    const sec = view.getUint8(6);
    const iso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} ${String(
      hour
    ).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    return { title: 'Current Time (SIG)', summary: iso, fields: [{ k: 'Date & Time', v: iso }] };
  }

  if (uuid === '00002a0f-0000-1000-8000-00805f9b34fb' && arr.length >= 2) {
    const tzQuarter = view.getInt8(0);
    const dstQuarter = view.getUint8(1);
    const tzStr = tzQuarter === -128 ? 'Unknown' : `UTC${tzQuarter >= 0 ? '+' : ''}${(tzQuarter * 0.25).toFixed(2)}h`;
    const dstStr = dstQuarter === 255 ? 'Unknown' : `+${(dstQuarter * 0.25).toFixed(2)}h`;
    return {
      title: 'Local Time Information',
      summary: `${tzStr} (DST ${dstStr})`,
      fields: [
        { k: 'Time Zone Offset', v: tzStr },
        { k: 'DST Offset', v: dstStr },
      ],
    };
  }

  if (uuid === '00002a6e-0000-1000-8000-00805f9b34fb' && arr.length >= 2) {
    const c = (view.getInt16(0, true) * 0.01).toFixed(2);
    return { title: 'Temperature', summary: `${c} °C`, fields: [{ k: 'Temperature', v: `${c} °C` }] };
  }

  if (uuid === '00002a1c-0000-1000-8000-00805f9b34fb' && arr.length >= 5) {
    const flags = view.getUint8(0);
    const isF = (flags & 0x01) !== 0;
    const mantissaRaw = arr[1] | (arr[2] << 8) | (arr[3] << 16);
    const mantissa = mantissaRaw >= 0x800000 ? mantissaRaw - 0x1000000 : mantissaRaw;
    const exp = view.getInt8(4);
    const temp = (mantissa * Math.pow(10, exp)).toFixed(2);
    return {
      title: 'Health Thermometer',
      summary: `${temp} ${isF ? '°F' : '°C'}`,
      fields: [{ k: 'Temperature', v: `${temp} ${isF ? '°F' : '°C'}` }],
    };
  }

  if (uuid === '00002a6f-0000-1000-8000-00805f9b34fb' && arr.length >= 2) {
    const h = (view.getUint16(0, true) * 0.01).toFixed(2);
    return { title: 'Humidity', summary: `${h}%`, fields: [{ k: 'Relative Humidity', v: `${h}%` }] };
  }

  if (uuid === '00002a6d-0000-1000-8000-00805f9b34fb' && arr.length >= 4) {
    const pa = (view.getUint32(0, true) * 0.1).toFixed(1);
    const hpa = (Number(pa) / 100).toFixed(2);
    return {
      title: 'Pressure',
      summary: `${hpa} hPa`,
      fields: [
        { k: 'Pressure (Pa)', v: `${pa} Pa` },
        { k: 'Pressure (hPa)', v: `${hpa} hPa` },
      ],
    };
  }

  if (uuid === '00002a07-0000-1000-8000-00805f9b34fb' && arr.length >= 1) {
    const dbm = view.getInt8(0);
    return { title: 'Tx Power Level', summary: `${dbm} dBm`, fields: [{ k: 'Tx Power', v: `${dbm} dBm` }] };
  }

  if (uuid === '00002a01-0000-1000-8000-00805f9b34fb' && arr.length >= 2) {
    const code = view.getUint16(0, true);
    const hexCode = `0x${code.toString(16).padStart(4, '0').toUpperCase()}`;
    return { title: 'Appearance', summary: hexCode, fields: [{ k: 'Appearance Code', v: `${hexCode} (${code})` }] };
  }

  if (uuid === '00002a23-0000-1000-8000-00805f9b34fb' && arr.length >= 1) {
    const dec = decodeBytes(arr);
    return { title: 'System ID', summary: dec.hex, fields: [{ k: 'System ID (Hex)', v: dec.hex }] };
  }

  if (uuid === '00002a50-0000-1000-8000-00805f9b34fb' && arr.length >= 7) {
    const src = view.getUint8(0);
    const vid = view.getUint16(1, true).toString(16).padStart(4, '0').toUpperCase();
    const pid = view.getUint16(3, true).toString(16).padStart(4, '0').toUpperCase();
    const ver = view.getUint16(5, true).toString(16).padStart(4, '0').toUpperCase();
    return {
      title: 'PnP ID',
      summary: `VID 0x${vid} / PID 0x${pid}`,
      fields: [
        { k: 'Vendor ID Source', v: src === 1 ? 'Bluetooth SIG (1)' : src === 2 ? 'USB IF (2)' : String(src) },
        { k: 'Vendor ID', v: `0x${vid}` },
        { k: 'Product ID', v: `0x${pid}` },
        { k: 'Product Version', v: `0x${ver}` },
      ],
    };
  }

  const utf8Uuids = new Set([
    '00002a00-0000-1000-8000-00805f9b34fb',
    '00002a29-0000-1000-8000-00805f9b34fb',
    '00002a24-0000-1000-8000-00805f9b34fb',
    '00002a25-0000-1000-8000-00805f9b34fb',
    '00002a26-0000-1000-8000-00805f9b34fb',
    '00002a27-0000-1000-8000-00805f9b34fb',
    '00002a28-0000-1000-8000-00805f9b34fb',
  ]);
  if (utf8Uuids.has(uuid)) {
    const dec = decodeBytes(arr);
    return { title: getCharacteristicName(uuid), summary: dec.utf8, fields: [{ k: 'UTF-8 String', v: dec.utf8 }] };
  }

  return null;
};

// Parse authentic ELM327 / OBD-II ASCII responses (only when actual response arrives)
const parseObdAsciiResponse = (text) => {
  const clean = (text || '').replace(/[\r\n>]/g, ' ').trim().toUpperCase();
  const updates = {};
  if (!clean) return updates;

  // ATRV Voltage (e.g. "12.6V")
  const voltMatch = clean.match(/(\d{1,2}\.\d{1,2})\s*V/);
  if (voltMatch) updates.batteryVoltage = Number(voltMatch[1]);

  // Mode 01 PIDs: "41 0C XX YY" (RPM), "41 0D XX" (Speed), "41 05 XX" (Coolant Temp), "41 11 XX" (Throttle), "41 2F XX" (Fuel)
  const tokens = clean.split(/\s+/);
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] === '41' && i + 2 < tokens.length) {
      const pid = tokens[i + 1];
      const A = parseInt(tokens[i + 2], 16);
      const B = i + 3 < tokens.length ? parseInt(tokens[i + 3], 16) : NaN;
      if (pid === '0C' && !Number.isNaN(A) && !Number.isNaN(B)) updates.rpm = Math.round((A * 256 + B) / 4);
      if (pid === '0D' && !Number.isNaN(A)) updates.speed = A;
      if (pid === '05' && !Number.isNaN(A)) updates.engineTemp = A - 40;
      if (pid === '11' && !Number.isNaN(A)) updates.throttle = Number(((A * 100) / 255).toFixed(1));
      if (pid === '2F' && !Number.isNaN(A)) updates.fuelLevel = Number(((A * 100) / 255).toFixed(1));
    }
  }
  return updates;
};

const extractNumericValue = (bytes, format, charUuid = '') => {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  if (arr.length === 0) return null;
  const view = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);

  if (format === 'standard') {
    const uuid = charUuid.toLowerCase();
    if (uuid === '00002a19-0000-1000-8000-00805f9b34fb' && arr.length >= 1) return view.getUint8(0);
    if (uuid === '00002a37-0000-1000-8000-00805f9b34fb' && arr.length >= 2) {
      const is16 = (view.getUint8(0) & 0x01) !== 0;
      return is16 && arr.length >= 3 ? view.getUint16(1, true) : view.getUint8(1);
    }
    if (uuid === '00002a6e-0000-1000-8000-00805f9b34fb' && arr.length >= 2) {
      return Number((view.getInt16(0, true) * 0.01).toFixed(2));
    }
    if (uuid === '00002a6f-0000-1000-8000-00805f9b34fb' && arr.length >= 2) {
      return Number((view.getUint16(0, true) * 0.01).toFixed(2));
    }
    return view.getUint8(0);
  }

  const decoded = decodeBytes(arr);
  const val = decoded.numbers[format];
  return typeof val === 'number' && Number.isFinite(val) ? val : null;
};

const extractCustomMappedValue = (bytes, mapping) => {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  const offset = Number(mapping.byteOffset) || 0;
  const view = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
  const le = mapping.endianness === 'LE';
  let raw = null;
  try {
    if (mapping.dataType === 'uint8' && arr.length >= offset + 1) raw = view.getUint8(offset);
    if (mapping.dataType === 'int8' && arr.length >= offset + 1) raw = view.getInt8(offset);
    if (mapping.dataType === 'uint16' && arr.length >= offset + 2) raw = view.getUint16(offset, le);
    if (mapping.dataType === 'int16' && arr.length >= offset + 2) raw = view.getInt16(offset, le);
    if (mapping.dataType === 'float32' && arr.length >= offset + 4) raw = view.getFloat32(offset, le);
  } catch {
    return null;
  }
  if (raw === null || !Number.isFinite(raw)) return null;
  const scale = Number(mapping.scale);
  const addOffset = Number(mapping.valueOffset);
  return Number((raw * (Number.isFinite(scale) ? scale : 1) + (Number.isFinite(addOffset) ? addOffset : 0)).toFixed(2));
};

const parseWriteInput = (input, mode) => {
  const trimmed = input.trim();
  if (!trimmed) throw new Error('Input payload cannot be empty.');
  if (mode === 'utf8') return new TextEncoder().encode(input);
  if (mode === 'hex') {
    const tokens = trimmed.replace(/0x/gi, '').split(/[\s,]+/).filter(Boolean);
    const bytes = [];
    for (const token of tokens) {
      if (token.length > 2 && tokens.length === 1 && token.length % 2 === 0) {
        for (let i = 0; i < token.length; i += 2) {
          const val = parseInt(token.slice(i, i + 2), 16);
          if (Number.isNaN(val)) throw new Error(`Invalid hex byte: ${token.slice(i, i + 2)}`);
          bytes.push(val);
        }
      } else {
        const val = parseInt(token, 16);
        if (Number.isNaN(val) || val < 0 || val > 255) throw new Error(`Invalid hex byte: ${token}`);
        bytes.push(val);
      }
    }
    return new Uint8Array(bytes);
  }
  throw new Error('Unsupported write format.');
};

/* ============================================================================
 * 3. INDEXEDDB STORAGE MANAGER
 * ============================================================================ */

const IDB_NAME = 'UniversalBLEMonitorDB_v3';
const STORE_PACKETS = 'packets';

const openBLEDatabase = () =>
  new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB unavailable'));
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PACKETS)) {
        const store = db.createObjectStore(STORE_PACKETS, { keyPath: 'id' });
        store.createIndex('timestamp', 'timestamp', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

const idbSavePacket = async (packet) => {
  try {
    const db = await openBLEDatabase();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_PACKETS, 'readwrite');
      tx.objectStore(STORE_PACKETS).put(packet);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
};

const idbGetAllPackets = async (limit = 1000) => {
  try {
    const db = await openBLEDatabase();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_PACKETS, 'readonly');
      const req = tx.objectStore(STORE_PACKETS).getAll();
      req.onsuccess = () => {
        const rows = (req.result || []).sort((a, b) => b.timestamp - a.timestamp);
        resolve(rows.slice(0, limit));
      };
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
};

const idbClearPackets = async () => {
  try {
    const db = await openBLEDatabase();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_PACKETS, 'readwrite');
      tx.objectStore(STORE_PACKETS).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
};

/* ============================================================================
 * 4. HELPERS & CONSTANTS
 * ============================================================================ */

const formatTimeMs = (ts) => {
  const d = new Date(ts);
  return `${d.toLocaleTimeString([], { hour12: false })}.${String(d.getMilliseconds()).padStart(3, '0')}`;
};

const formatDuration = (sec) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const DEFAULT_SETTINGS = {
  theme: 'dark',
  connectionMode: 'safe_read', // 'safe_discovery' | 'safe_read' | 'full_auto'
  gattPacingMs: 100, // 50 - 300ms
  autoReconnect: false, // default OFF, max 2 retries with 2s backoff
  maxLiveBuffer: 250,
};

const CONNECTION_MODES = [
  {
    id: 'safe_discovery',
    label: 'Safe Discovery Only',
    desc: 'Connects & lists services/characteristics only. No auto-read, no auto-notify, no auto descriptors. Maximum stability.',
  },
  {
    id: 'safe_read',
    label: 'Safe Read (Default)',
    desc: 'Discovers services, waits 150ms, then gently reads readable characteristics one-by-one (skips 0x2A05). No auto-notify.',
  },
  {
    id: 'full_auto',
    label: 'Full Auto (Read + Notify)',
    desc: 'Reads readable characteristics and attempts auto-subscribing to notify/indicate characteristics (skips 0x2A05).',
  },
];

const MOTORCYCLE_METRICS = [
  { key: 'speed', label: 'Vehicle Speed', unit: 'km/h', icon: Gauge },
  { key: 'rpm', label: 'Engine RPM', unit: 'RPM', icon: Activity },
  { key: 'engineTemp', label: 'Engine Temp', unit: '°C', icon: Thermometer },
  { key: 'batteryVoltage', label: 'Battery Voltage', unit: 'V', icon: Battery },
  { key: 'fuelLevel', label: 'Fuel Level', unit: '%', icon: Fuel },
  { key: 'odometer', label: 'Odometer', unit: 'km', icon: Gauge },
  { key: 'tripDistance', label: 'Trip Distance', unit: 'km', icon: Clock },
  { key: 'gear', label: 'Gear Position', unit: '', icon: Sliders },
  { key: 'throttle', label: 'Throttle Position', unit: '%', icon: Zap },
  { key: 'dtc', label: 'Diagnostic Info (DTC)', unit: '', icon: Wrench },
];

/* ============================================================================
 * 5. MAIN APPLICATION COMPONENT
 * ============================================================================ */

export default function App() {
  // Navigation & Layout
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [traceExpanded, setTraceExpanded] = useState(true);

  // Settings (persisted in localStorage)
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('ble_dashboard_settings_v3');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Custom Optional Service UUIDs
  const [customServices, setCustomServices] = useState(() => {
    try {
      const saved = localStorage.getItem('ble_custom_services_v3');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [newServiceInput, setNewServiceInput] = useState('');
  const [serviceInputError, setServiceInputError] = useState('');

  // Scan Mode & Previously Permitted Devices
  const [scanMode, setScanMode] = useState('all'); // 'all' | 'namePrefix' | 'service'
  const [namePrefix, setNamePrefix] = useState('');
  const [filterServiceInput, setFilterServiceInput] = useState('');
  const [permittedDevices, setPermittedDevices] = useState([]);

  // Environment Diagnostics
  const [envDiagnostics, setEnvDiagnostics] = useState({
    hasWebBluetooth: typeof navigator !== 'undefined' && 'bluetooth' in navigator,
    isSecureContext: typeof window !== 'undefined' && window.isSecureContext,
    adapterAvailable: null,
    inIframe: typeof window !== 'undefined' && window.self !== window.top,
    browserName: typeof navigator !== 'undefined' ? (navigator.userAgent.includes('Edg/') ? 'Microsoft Edge' : navigator.userAgent.includes('Chrome/') ? 'Google Chrome' : 'Other Browser') : 'Unknown',
  });

  // Strict Synchronized Connection State Machine
  const [connectionStatus, setConnectionStatus] = useState('disconnected'); // disconnected | connecting | discovering | connected
  const [connectionStep, setConnectionStep] = useState(0); // 0..4
  const [deviceInfo, setDeviceInfo] = useState(null); // { id, name, hasNativeName }
  const [durationSec, setDurationSec] = useState(0);
  const [errorBanner, setErrorBanner] = useState(null);
  const [disconnectDiagnosis, setDisconnectDiagnosis] = useState(null); // { durationMs, lastOp, reason, suggestion }

  // GATT Services & Characteristics Tree
  const [services, setServices] = useState([]);
  const [disFields, setDisFields] = useState({});
  const [gapFields, setGapFields] = useState({});
  const [activeNotifications, setActiveNotifications] = useState({});
  const [isReadingAll, setIsReadingAll] = useState(false);

  // Live Data, Auto-Poll & History
  const [isMonitoringPaused, setIsMonitoringPaused] = useState(false);
  const [autoPollMs, setAutoPollMs] = useState(0);
  const [livePackets, setLivePackets] = useState([]);
  const [historyPackets, setHistoryPackets] = useState([]);
  const [diagnosticLogs, setDiagnosticLogs] = useState([]);

  // Chart & Inspector selections
  const [selectedChartChar, setSelectedChartChar] = useState('');
  const [selectedChartFormat, setSelectedChartFormat] = useState('standard');
  const [selectedInspectorChar, setSelectedInspectorChar] = useState('');
  const [selectedInspectorPacketId, setSelectedInspectorPacketId] = useState('');
  const [manualDecodeFormat, setManualDecodeFormat] = useState('uint16LE');
  const [copiedKey, setCopiedKey] = useState('');

  // Explorer filters
  const [serviceSearch, setServiceSearch] = useState('');
  const [propFilter, setPropFilter] = useState('all');
  const [expandedServices, setExpandedServices] = useState({});
  const [expandedChars, setExpandedChars] = useState({});
  const [writeInputs, setWriteInputs] = useState({});
  const [liveCharFilter, setLiveCharFilter] = useState('all');
  const [historySearch, setHistorySearch] = useState('');
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  // Motorcycle / OBD-II Mode
  const [motoMappings, setMotoMappings] = useState(() => {
    try {
      const saved = localStorage.getItem('ble_moto_mappings_v3');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [newMotoMap, setNewMotoMap] = useState({
    metricKey: 'rpm',
    charUuid: '',
    byteOffset: 0,
    dataType: 'uint16',
    endianness: 'BE',
    scale: 0.25,
    valueOffset: 0,
  });
  const [obdCommand, setObdCommand] = useState('010C');
  const [obdTargetChar, setObdTargetChar] = useState('');
  const [obdParsedMetrics, setObdParsedMetrics] = useState({});
  const [obdConsoleLog, setObdConsoleLog] = useState([]);

  /* ==========================================================================
   * 6. ALL MUTABLE BLE HANDLES STRICTLY IN useRef (ZERO ACCIDENTAL DISCONNECTS)
   * ========================================================================== */
  const deviceRef = useRef(null);
  const serverRef = useRef(null);
  const charMapRef = useRef(new Map()); // charUuid -> BluetoothRemoteGATTCharacteristic
  const subsMapRef = useRef(new Map()); // charUuid -> listener fn
  const gattDisconnectHandlerRef = useRef(null);
  const sessionTokenRef = useRef(0);
  const isManualDisconnectRef = useRef(false);
  const pollTimerRef = useRef(null);
  const durationTimerRef = useRef(null);
  const connectedAtRef = useRef(null);
  const lastGattOpRef = useRef(null); // { step, uuid, label, startedAt }
  const gattQueueRef = useRef(Promise.resolve());
  const reconnectTimerRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);

  // Live mirrors for async callbacks
  const settingsRef = useRef(settings);
  const isPausedRef = useRef(isMonitoringPaused);
  const servicesRef = useRef(services);
  const lastNumericByCharRef = useRef(new Map());

  useEffect(() => {
    settingsRef.current = settings;
    try {
      localStorage.setItem('ble_dashboard_settings_v3', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  useEffect(() => {
    isPausedRef.current = isMonitoringPaused;
  }, [isMonitoringPaused]);

  useEffect(() => {
    servicesRef.current = services;
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem('ble_custom_services_v3', JSON.stringify(customServices));
    } catch {}
  }, [customServices]);

  useEffect(() => {
    try {
      localStorage.setItem('ble_moto_mappings_v3', JSON.stringify(motoMappings));
    } catch {}
  }, [motoMappings]);

  const addLog = useCallback((level, message, details = '') => {
    setDiagnosticLogs((prev) =>
      [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: Date.now(),
          level,
          message,
          details,
        },
        ...prev,
      ].slice(0, 400)
    );
  }, []);

  /* ==========================================================================
   * 7. STRICT FIFO SERIALIZED GATT QUEUE WITH SESSION TOKEN & OP TRACKING
   * ========================================================================== */

  const enqueueGattOp = useCallback((opMeta, fn, sessionToken) => {
    const run = async () => {
      if (sessionToken !== sessionTokenRef.current) {
        throw new Error('SESSION_ABORTED');
      }
      if (opMeta.requireConnected !== false && !deviceRef.current?.gatt?.connected) {
        throw new Error('GATT_NOT_CONNECTED');
      }
      lastGattOpRef.current = { ...opMeta, startedAt: Date.now() };
      const result = await fn();
      const pacing = Math.max(0, Number(settingsRef.current.gattPacingMs) || 100);
      if (pacing > 0) await sleep(pacing);
      return result;
    };
    const next = gattQueueRef.current.then(run, run);
    gattQueueRef.current = next.catch(() => {});
    return next;
  }, []);

  // Load IndexedDB history & check environment ONCE on mount
  useEffect(() => {
    idbGetAllPackets(1000).then(setHistoryPackets);

    const checkEnv = async () => {
      const hasBT = typeof navigator !== 'undefined' && 'bluetooth' in navigator;
      const isSecure = typeof window !== 'undefined' && window.isSecureContext;
      const inIframe = typeof window !== 'undefined' && window.self !== window.top;
      let adapterAvailable = null;

      if (hasBT && typeof navigator.bluetooth.getAvailability === 'function') {
        try {
          adapterAvailable = await navigator.bluetooth.getAvailability();
        } catch {}
      }
      if (hasBT && typeof navigator.bluetooth.getDevices === 'function') {
        try {
          const devs = await navigator.bluetooth.getDevices();
          setPermittedDevices(devs || []);
        } catch {}
      }
      setEnvDiagnostics((prev) => ({
        ...prev,
        hasWebBluetooth: hasBT,
        isSecureContext: isSecure,
        adapterAvailable,
        inIframe,
      }));
    };
    checkEnv();

    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);

    // SINGLE UNMOUNT-ONLY CLEANUP (empty dependency array [])
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      isManualDisconnectRef.current = true;
      sessionTokenRef.current += 1;
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
      if (durationTimerRef.current) clearInterval(durationTimerRef.current);
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      for (const [uuid, handler] of subsMapRef.current.entries()) {
        const ch = charMapRef.current.get(uuid);
        if (ch) {
          try {
            ch.removeEventListener('characteristicvaluechanged', handler);
          } catch {}
        }
      }
      subsMapRef.current.clear();
      charMapRef.current.clear();
      if (deviceRef.current && gattDisconnectHandlerRef.current) {
        try {
          deviceRef.current.removeEventListener('gattserverdisconnected', gattDisconnectHandlerRef.current);
        } catch {}
      }
      if (deviceRef.current?.gatt?.connected) {
        try {
          deviceRef.current.gatt.disconnect();
        } catch {}
      }
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch {}
  };

  /* ==========================================================================
   * 8. PACKET RECORDING, DELTA TRACKING & CLEANUP HELPERS
   * ========================================================================== */

  const recordPacket = useCallback((serviceUuid, charUuid, dataView, source) => {
    if (!dataView) return;
    const bytes = new Uint8Array(dataView.buffer, dataView.byteOffset, dataView.byteLength);
    const decoded = decodeBytes(bytes);
    const sigDecoded = decodeStandardSIG(charUuid, bytes);
    const now = Date.now();

    // Compute delta against previous numeric value
    const currNum = extractNumericValue(bytes, 'standard', charUuid);
    const prevNum = lastNumericByCharRef.current.get(charUuid);
    let delta = null;
    if (typeof currNum === 'number' && typeof prevNum === 'number') {
      delta = Number((currNum - prevNum).toFixed(2));
    }
    if (typeof currNum === 'number') lastNumericByCharRef.current.set(charUuid, currNum);

    const packet = {
      id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: now,
      deviceId: deviceRef.current?.id || 'unknown',
      deviceName: deviceRef.current?.name || 'Unnamed BLE Device',
      serviceUuid,
      serviceName: getServiceName(serviceUuid),
      charUuid,
      charName: getCharacteristicName(charUuid),
      source, // 'read' | 'poll' | 'notify'
      bytes: decoded.bytes,
      length: decoded.length,
      hex: decoded.hex,
      utf8: decoded.utf8Valid ? decoded.utf8 : '',
      utf8Valid: decoded.utf8Valid,
      sigSummary: sigDecoded?.summary || null,
      delta,
    };

    setServices((prev) =>
      prev.map((svc) =>
        svc.uuid !== serviceUuid
          ? svc
          : {
              ...svc,
              characteristics: svc.characteristics.map((ch) =>
                ch.uuid !== charUuid
                  ? ch
                  : {
                      ...ch,
                      latestPacket: packet,
                      latestValue: decoded,
                      lastUpdated: now,
                      lastError: null,
                    }
              ),
            }
      )
    );

    // Generic Access (0x1800) fallback fields
    if (serviceUuid === '00001800-0000-1000-8000-00805f9b34fb') {
      if (charUuid === '00002a00-0000-1000-8000-00805f9b34fb' && decoded.utf8Valid && decoded.utf8.trim()) {
        const cleanName = decoded.utf8.trim();
        setGapFields((p) => ({ ...p, deviceName: cleanName }));
        setDeviceInfo((prev) => (prev && !prev.hasNativeName ? { ...prev, name: cleanName } : prev));
      }
      if (charUuid === '00002a01-0000-1000-8000-00805f9b34fb' && sigDecoded) {
        setGapFields((p) => ({ ...p, appearance: sigDecoded.summary }));
      }
    }

    // Device Information Service (0x180A)
    if (serviceUuid === '0000180a-0000-1000-8000-00805f9b34fb') {
      const disMeta = DEVICE_INFO_FIELDS.find((f) => f.uuid === charUuid);
      if (disMeta) {
        const formatted = disMeta.type === 'utf8' && decoded.utf8Valid ? decoded.utf8 : decoded.hex;
        setDisFields((prev) => ({ ...prev, [disMeta.uuid]: formatted }));
      }
    }

    // Parse OBD-II ASCII responses if arriving on an OBD/UART bridge service
    if (OBD_BRIDGE_SERVICES.has(serviceUuid) && decoded.utf8Valid && decoded.utf8.trim()) {
      const parsed = parseObdAsciiResponse(decoded.utf8);
      if (Object.keys(parsed).length > 0) {
        setObdParsedMetrics((prev) => {
          const next = { ...prev };
          for (const [k, v] of Object.entries(parsed)) {
            next[k] = { value: v, updatedAt: now };
          }
          return next;
        });
      }
      setObdConsoleLog((prev) =>
        [{ id: packet.id, dir: 'RX', text: decoded.utf8.trim(), time: now }, ...prev].slice(0, 50)
      );
    }

    if (!isPausedRef.current) {
      setLivePackets((prev) => [packet, ...prev].slice(0, settingsRef.current.maxLiveBuffer || 250));
    }
    setHistoryPackets((prev) => [packet, ...prev].slice(0, 1000));
    idbSavePacket(packet);

    setSelectedInspectorChar((prev) => prev || charUuid);
    setSelectedChartChar((prev) => prev || charUuid);
  }, []);

  const clearTimersAndSubs = useCallback(async () => {
    if (pollTimerRef.current) {
      clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    if (durationTimerRef.current) {
      clearInterval(durationTimerRef.current);
      durationTimerRef.current = null;
    }
    for (const [uuid, handler] of subsMapRef.current.entries()) {
      const ch = charMapRef.current.get(uuid);
      if (ch) {
        try {
          ch.removeEventListener('characteristicvaluechanged', handler);
          if (deviceRef.current?.gatt?.connected) {
            await ch.stopNotifications().catch(() => {});
          }
        } catch {}
      }
    }
    subsMapRef.current.clear();
    charMapRef.current.clear();
    setActiveNotifications({});
  }, []);

  /* ==========================================================================
   * 9. SERIALIZED GATT OPERATIONS (READ, NOTIFY, ON-DEMAND DESCRIPTORS, WRITE)
   * ========================================================================== */

  const readSingleCharacteristic = useCallback(
    async (serviceUuid, charUuid, source = 'read', sessionToken = sessionTokenRef.current) => {
      const charObj = charMapRef.current.get(charUuid);
      if (!charObj || !deviceRef.current?.gatt?.connected) return false;
      const charName = getCharacteristicName(charUuid);
      try {
        const val = await enqueueGattOp(
          { step: 'readValue', uuid: charUuid, label: charName },
          () => charObj.readValue(),
          sessionToken
        );
        if (sessionToken !== sessionTokenRef.current) return false;
        recordPacket(serviceUuid, charUuid, val, source);
        return true;
      } catch (err) {
        if (err.message === 'SESSION_ABORTED' || err.message === 'GATT_NOT_CONNECTED') return false;
        const errName = err?.name || 'Error';
        const msg = `${errName}: ${err?.message || 'Read failed'}`;
        setServices((prev) =>
          prev.map((s) =>
            s.uuid !== serviceUuid
              ? s
              : {
                  ...s,
                  characteristics: s.characteristics.map((c) =>
                    c.uuid !== charUuid ? c : { ...c, lastError: msg }
                  ),
                }
          )
        );
        addLog('warn', `readValue failed on ${charName} (${charUuid})`, msg);
        return false;
      }
    },
    [addLog, enqueueGattOp, recordPacket]
  );

  const toggleNotification = useCallback(
    async (serviceUuid, charUuid, enable, sessionToken = sessionTokenRef.current) => {
      const charObj = charMapRef.current.get(charUuid);
      if (!charObj || !deviceRef.current?.gatt?.connected) return;
      const charName = getCharacteristicName(charUuid);

      if (enable) {
        if (subsMapRef.current.has(charUuid)) return;
        const handler = (event) => {
          if (sessionToken !== sessionTokenRef.current) return;
          recordPacket(serviceUuid, charUuid, event.target.value, 'notify');
        };
        charObj.addEventListener('characteristicvaluechanged', handler);
        subsMapRef.current.set(charUuid, handler);

        try {
          await enqueueGattOp(
            { step: 'startNotifications', uuid: charUuid, label: charName },
            () => charObj.startNotifications(),
            sessionToken
          );
          setActiveNotifications((prev) => ({ ...prev, [charUuid]: true }));
          setServices((prev) =>
            prev.map((s) =>
              s.uuid !== serviceUuid
                ? s
                : {
                    ...s,
                    characteristics: s.characteristics.map((c) =>
                      c.uuid !== charUuid ? c : { ...c, notifyError: null }
                    ),
                  }
            )
          );
          addLog('success', `Subscribed to ${charName}`);
        } catch (err) {
          charObj.removeEventListener('characteristicvaluechanged', handler);
          subsMapRef.current.delete(charUuid);
          if (err.message === 'SESSION_ABORTED' || err.message === 'GATT_NOT_CONNECTED') return;
          const msg = `${err?.name || 'Error'}: ${err?.message || 'startNotifications failed'}`;
          setServices((prev) =>
            prev.map((s) =>
              s.uuid !== serviceUuid
                ? s
                : {
                    ...s,
                    characteristics: s.characteristics.map((c) =>
                      c.uuid !== charUuid ? c : { ...c, notifyError: msg }
                    ),
                  }
            )
          );
          addLog('warn', `startNotifications failed on ${charName}`, msg);
        }
      } else {
        const handler = subsMapRef.current.get(charUuid);
        if (handler) {
          charObj.removeEventListener('characteristicvaluechanged', handler);
          subsMapRef.current.delete(charUuid);
        }
        await enqueueGattOp(
          { step: 'stopNotifications', uuid: charUuid, label: charName },
          () => charObj.stopNotifications(),
          sessionToken
        ).catch(() => {});
        setActiveNotifications((prev) => {
          const next = { ...prev };
          delete next[charUuid];
          return next;
        });
        addLog('info', `Unsubscribed from ${charName}`);
      }
    },
    [addLog, enqueueGattOp, recordPacket]
  );

  // On-demand Descriptors loader (NEVER called automatically during discovery)
  const handleLoadDescriptors = useCallback(
    async (serviceUuid, charUuid) => {
      const charObj = charMapRef.current.get(charUuid);
      if (!charObj || !deviceRef.current?.gatt?.connected) return;
      const sessionToken = sessionTokenRef.current;
      const charName = getCharacteristicName(charUuid);
      try {
        const descList = await enqueueGattOp(
          { step: 'getDescriptors', uuid: charUuid, label: charName },
          () => charObj.getDescriptors(),
          sessionToken
        );
        const uuids = descList.map((d) => ({ uuid: d.uuid.toLowerCase() }));
        setServices((prev) =>
          prev.map((s) =>
            s.uuid !== serviceUuid
              ? s
              : {
                  ...s,
                  characteristics: s.characteristics.map((c) =>
                    c.uuid !== charUuid ? c : { ...c, descriptors: uuids, descriptorsLoaded: true }
                  ),
                }
          )
        );
        addLog('info', `Loaded ${uuids.length} descriptor(s) for ${charName}`);
      } catch (err) {
        if (err.message === 'SESSION_ABORTED' || err.message === 'GATT_NOT_CONNECTED') return;
        const msg = `${err?.name || 'Error'}: ${err?.message || 'getDescriptors failed'}`;
        setServices((prev) =>
          prev.map((s) =>
            s.uuid !== serviceUuid
              ? s
              : {
                  ...s,
                  characteristics: s.characteristics.map((c) =>
                    c.uuid !== charUuid ? c : { ...c, lastError: msg, descriptorsLoaded: true }
                  ),
                }
          )
        );
        addLog('warn', `getDescriptors failed on ${charName}`, msg);
      }
    },
    [addLog, enqueueGattOp]
  );

  const handleWriteCharacteristic = async (charMeta, rawValue, mode) => {
    const charObj = charMapRef.current.get(charMeta.uuid);
    if (!charObj || !deviceRef.current?.gatt?.connected) return;
    const sessionToken = sessionTokenRef.current;
    try {
      const payload = parseWriteInput(rawValue, mode);
      await enqueueGattOp(
        { step: 'writeValue', uuid: charMeta.uuid, label: charMeta.name },
        async () => {
          if (charMeta.properties.write && typeof charObj.writeValueWithResponse === 'function') {
            await charObj.writeValueWithResponse(payload);
          } else if (
            charMeta.properties.writeWithoutResponse &&
            typeof charObj.writeValueWithoutResponse === 'function'
          ) {
            await charObj.writeValueWithoutResponse(payload);
          } else {
            await charObj.writeValue(payload);
          }
        },
        sessionToken
      );
      addLog('success', `Wrote ${payload.length}B to ${charMeta.name}`, `HEX: ${decodeBytes(payload).hex}`);
    } catch (err) {
      if (err.message !== 'SESSION_ABORTED' && err.message !== 'GATT_NOT_CONNECTED') {
        const msg = `${err?.name || 'Error'}: ${err?.message || 'Write failed'}`;
        setErrorBanner(`Write failed on ${charMeta.name}: ${msg}`);
        addLog('error', `Write failed on ${charMeta.uuid}`, msg);
      }
    }
  };

  /* ==========================================================================
   * 10. SAFE DISCOVERY PIPELINE & DISCONNECT FORENSICS
   * ========================================================================== */

  const discoverGATT = useCallback(
    async (server, sessionToken) => {
      setConnectionStatus('discovering');
      setConnectionStep(3);
      const mode = settingsRef.current.connectionMode || 'safe_read';
      addLog('info', `Starting GATT discovery (mode: ${mode}, pacing: ${settingsRef.current.gattPacingMs}ms)...`);

      let primaryServices = [];
      try {
        primaryServices = await enqueueGattOp(
          { step: 'getPrimaryServices', uuid: 'server', label: 'Primary GATT Services' },
          () => server.getPrimaryServices(),
          sessionToken
        );
      } catch (err) {
        if (err.message === 'SESSION_ABORTED' || err.message === 'GATT_NOT_CONNECTED') return;
        throw new Error(`${err?.name || 'Error'}: ${err?.message || 'Unable to discover primary services'}`);
      }

      if (sessionToken !== sessionTokenRef.current || !deviceRef.current?.gatt?.connected) return;
      addLog('success', `Discovered ${primaryServices.length} primary GATT service(s)`);

      const discoveredList = [];

      for (const svc of primaryServices) {
        if (sessionToken !== sessionTokenRef.current || !deviceRef.current?.gatt?.connected) return;
        const svcUuid = svc.uuid.toLowerCase();
        const svcName = getServiceName(svcUuid);

        let chars = [];
        try {
          chars = await enqueueGattOp(
            { step: 'getCharacteristics', uuid: svcUuid, label: svcName },
            () => svc.getCharacteristics(),
            sessionToken
          );
        } catch (err) {
          if (err.message === 'SESSION_ABORTED' || err.message === 'GATT_NOT_CONNECTED') return;
          const msg = `${err?.name || 'Error'}: ${err?.message || 'getCharacteristics failed'}`;
          addLog('warn', `Could not list characteristics for ${svcName}`, msg);
          discoveredList.push({ uuid: svcUuid, name: svcName, isPrimary: svc.isPrimary, characteristics: [], error: msg });
          setServices([...discoveredList]);
          continue;
        }

        const charList = [];
        for (const ch of chars) {
          const charUuid = ch.uuid.toLowerCase();
          charMapRef.current.set(charUuid, ch);
          charList.push({
            uuid: charUuid,
            serviceUuid: svcUuid,
            name: getCharacteristicName(charUuid),
            properties: {
              broadcast: Boolean(ch.properties.broadcast),
              read: Boolean(ch.properties.read),
              writeWithoutResponse: Boolean(ch.properties.writeWithoutResponse),
              write: Boolean(ch.properties.write),
              notify: Boolean(ch.properties.notify),
              indicate: Boolean(ch.properties.indicate),
              authenticatedSignedWrites: Boolean(ch.properties.authenticatedSignedWrites),
              reliableWrite: Boolean(ch.properties.reliableWrite),
              writableAuxiliaries: Boolean(ch.properties.writableAuxiliaries),
            },
            descriptors: [],
            descriptorsLoaded: false,
            latestPacket: null,
            latestValue: null,
            lastUpdated: null,
            lastError: null,
            notifyError: null,
          });
        }

        discoveredList.push({ uuid: svcUuid, name: svcName, isPrimary: svc.isPrimary, characteristics: charList });
        setServices([...discoveredList]);
        setExpandedServices((prev) => ({ ...prev, [svcUuid]: true }));
      }

      if (sessionToken !== sessionTokenRef.current || !deviceRef.current?.gatt?.connected) return;

      // Connected! Start duration timer & clear any previous disconnect banner
      const now = Date.now();
      connectedAtRef.current = now;
      setConnectionStep(4);
      setConnectionStatus('connected');
      setErrorBanner(null);
      setDisconnectDiagnosis(null);
      lastGattOpRef.current = { step: 'idle', uuid: '', label: 'Connected & Idle', startedAt: now };

      if (durationTimerRef.current) clearInterval(durationTimerRef.current);
      durationTimerRef.current = setInterval(() => {
        if (connectedAtRef.current && deviceRef.current?.gatt?.connected) {
          setDurationSec(Math.floor((Date.now() - connectedAtRef.current) / 1000));
        }
      }, 1000);

      const allChars = discoveredList.flatMap((s) => s.characteristics);
      if (allChars.length > 0) {
        setSelectedChartChar((prev) => prev || allChars[0].uuid);
        setSelectedInspectorChar((prev) => prev || allChars[0].uuid);
      }

      if (mode === 'safe_discovery') {
        addLog('success', 'Safe Discovery complete. No automatic reads/notifications sent.');
        return;
      }

      // Wait 150ms to let peripheral settle before gentle reads
      await sleep(150);
      if (sessionToken !== sessionTokenRef.current || !deviceRef.current?.gatt?.connected) return;

      addLog('info', 'Reading readable characteristics one-by-one (skipping 0x2A05)...');
      for (const svc of discoveredList) {
        for (const ch of svc.characteristics) {
          if (sessionToken !== sessionTokenRef.current || !deviceRef.current?.gatt?.connected) return;
          if (!ch.properties.read || ch.uuid === SERVICE_CHANGED_UUID) continue;
          await readSingleCharacteristic(svc.uuid, ch.uuid, 'read', sessionToken);
        }
      }

      if (mode === 'full_auto') {
        addLog('info', 'Subscribing to notify/indicate characteristics (skipping 0x2A05)...');
        for (const svc of discoveredList) {
          for (const ch of svc.characteristics) {
            if (sessionToken !== sessionTokenRef.current || !deviceRef.current?.gatt?.connected) return;
            if ((!ch.properties.notify && !ch.properties.indicate) || ch.uuid === SERVICE_CHANGED_UUID) continue;
            await toggleNotification(svc.uuid, ch.uuid, true, sessionToken);
          }
        }
      }

      if (sessionToken === sessionTokenRef.current && deviceRef.current?.gatt?.connected) {
        lastGattOpRef.current = { step: 'idle', uuid: '', label: 'Connected & Idle', startedAt: Date.now() };
        addLog('success', 'GATT initialization complete.');
      }
    },
    [addLog, enqueueGattOp, readSingleCharacteristic, toggleNotification]
  );

  const handleReadAllReadable = useCallback(
    async (source = 'read') => {
      if (!deviceRef.current?.gatt?.connected) return;
      const sessionToken = sessionTokenRef.current;
      setIsReadingAll(true);
      for (const svc of servicesRef.current) {
        for (const ch of svc.characteristics) {
          if (sessionToken !== sessionTokenRef.current || !deviceRef.current?.gatt?.connected) break;
          if (!ch.properties.read || ch.uuid === SERVICE_CHANGED_UUID) continue;
          await readSingleCharacteristic(svc.uuid, ch.uuid, source, sessionToken);
        }
      }
      setIsReadingAll(false);
      if (deviceRef.current?.gatt?.connected) {
        lastGattOpRef.current = { step: 'idle', uuid: '', label: 'Connected & Idle', startedAt: Date.now() };
      }
    },
    [readSingleCharacteristic]
  );

  // Auto-Poll manager (uses pollTimerRef, never touches deviceRef.gatt.disconnect)
  useEffect(() => {
    if (pollTimerRef.current) {
      clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    if (connectionStatus !== 'connected' || !autoPollMs || autoPollMs <= 0) return;
    pollTimerRef.current = setInterval(() => {
      if (deviceRef.current?.gatt?.connected) {
        handleReadAllReadable('poll');
      }
    }, autoPollMs);
    return () => {
      if (pollTimerRef.current) {
        clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
    };
  }, [connectionStatus, autoPollMs, handleReadAllReadable]);

  /* ==========================================================================
   * 11. CONNECTION & DISCONNECT FORENSICS HANDLER
   * ========================================================================== */

  const connectToDevice = useCallback(
    async (device) => {
      sessionTokenRef.current += 1;
      const token = sessionTokenRef.current;

      setConnectionStatus('connecting');
      setConnectionStep(2);
      setDisconnectDiagnosis(null);
      lastGattOpRef.current = { step: 'gatt.connect', uuid: device.id, label: device.name || 'Device', startedAt: Date.now() };
      addLog('info', `Connecting GATT server on "${device.name || 'Unnamed BLE Device'}"...`);

      const server = await device.gatt.connect();
      if (token !== sessionTokenRef.current) return;

      serverRef.current = server;
      reconnectAttemptsRef.current = 0;

      await discoverGATT(server, token);
    },
    [addLog, discoverGATT]
  );

  const handleDisconnectEvent = useCallback(async () => {
    const dropTime = Date.now();
    const durationMs = connectedAtRef.current ? dropTime - connectedAtRef.current : 0;
    const lastOp = lastGattOpRef.current;

    sessionTokenRef.current += 1;
    await clearTimersAndSubs();
    serverRef.current = null;
    connectedAtRef.current = null;
    setDurationSec(0);

    if (isManualDisconnectRef.current) {
      setConnectionStatus('disconnected');
      setConnectionStep(0);
      setErrorBanner(null);
      addLog('info', 'Disconnected by user.');
      return;
    }

    // Build accurate Disconnect Forensics diagnosis
    let reason = '';
    let suggestion = '';
    if (lastOp && (lastOp.step === 'readValue' || lastOp.step === 'startNotifications')) {
      reason = `Dropped during ${lastOp.step} on "${lastOp.label}" (${lastOp.uuid}) after ${durationMs}ms.`;
      suggestion =
        'This peripheral likely requires OS-level Bluetooth Pairing/Bonding (Windows Settings -> Bluetooth & devices) before reading or subscribing, or rejected an unauthenticated GATT request. Try switching Connection Mode to "Safe Discovery Only".';
    } else if (lastOp && (lastOp.step === 'getPrimaryServices' || lastOp.step === 'getCharacteristics')) {
      reason = `Dropped during ${lastOp.step} (${lastOp.label}).`;
      suggestion =
        'The peripheral closed the link during service discovery. Many phones, watches, and motorcycle clusters enforce a pairing/auth handshake timeout or drop secondary clients when already paired to another phone.';
    } else {
      reason = `Dropped while idle after ${(durationMs / 1000).toFixed(1)}s.`;
      suggestion =
        'Many BLE peripherals (smartphones, smartwatches, earbuds, motorcycle BT clusters) enforce a short idle/authentication timeout or disconnect secondary GATT clients when paired to a phone.';
    }

    setDisconnectDiagnosis({ durationMs, lastOp, reason, suggestion, timestamp: dropTime });
    addLog('error', `Unexpected disconnect (${durationMs}ms)`, `${reason} ${suggestion}`);

    if (settingsRef.current.autoReconnect && deviceRef.current && reconnectAttemptsRef.current < 2) {
      reconnectAttemptsRef.current += 1;
      const attempt = reconnectAttemptsRef.current;
      setConnectionStatus('connecting');
      setErrorBanner(`Connection lost. Auto-reconnecting (attempt ${attempt}/2 in 2s)...`);
      reconnectTimerRef.current = setTimeout(async () => {
        if (isManualDisconnectRef.current || !deviceRef.current) return;
        try {
          await connectToDevice(deviceRef.current);
          addLog('success', 'Auto-reconnected successfully.');
        } catch (err) {
          addLog('error', `Auto-reconnect attempt ${attempt} failed`, err.message);
          if (attempt >= 2) {
            setConnectionStatus('disconnected');
            setConnectionStep(0);
            setErrorBanner('Bluetooth device disconnected unexpectedly (auto-reconnect stopped after 2 attempts).');
          }
        }
      }, 2000);
    } else {
      setConnectionStatus('disconnected');
      setConnectionStep(0);
      setErrorBanner('Bluetooth device disconnected unexpectedly. See Disconnect Forensics below.');
    }
  }, [addLog, clearTimersAndSubs, connectToDevice]);

  const handleConnect = async (existingDevice = null) => {
    if (connectionStatus === 'connecting' || connectionStatus === 'discovering') return;

    if (!navigator.bluetooth) {
      const msg = 'Web Bluetooth API is unavailable. Use Chrome, Edge, or Opera over HTTPS or localhost.';
      setErrorBanner(msg);
      addLog('error', 'Web Bluetooth unavailable', msg);
      return;
    }

    if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
    isManualDisconnectRef.current = false;
    setErrorBanner(null);
    setDisconnectDiagnosis(null);

    const optionalServices = Array.from(
      new Set([
        ...DEFAULT_OPTIONAL_SERVICES,
        ...customServices.map((s) => s.normalized).filter((v) => v !== null && v !== undefined),
      ])
    );

    let device = existingDevice;
    if (!device) {
      setConnectionStep(1);
      let requestOptions;
      if (scanMode === 'namePrefix' && namePrefix.trim()) {
        requestOptions = { filters: [{ namePrefix: namePrefix.trim() }], optionalServices };
      } else if (scanMode === 'service' && filterServiceInput.trim()) {
        const norm = normalizeUuidInput(filterServiceInput);
        if (norm === null) {
          setConnectionStep(0);
          setErrorBanner('Invalid Service UUID filter. Use 4-char hex (e.g. 0x180D) or 128-bit UUID.');
          return;
        }
        requestOptions = { filters: [{ services: [norm] }], optionalServices };
      } else {
        requestOptions = { acceptAllDevices: true, optionalServices };
      }

      addLog('info', `Opening browser BLE picker (${optionalServices.length} optional services)...`);
      try {
        device = await navigator.bluetooth.requestDevice(requestOptions);
      } catch (err) {
        setConnectionStep(0);
        if (err.name === 'NotFoundError') {
          addLog('info', 'Device picker cancelled by user.');
        } else {
          const msg = `${err?.name || 'Error'}: ${err?.message || 'Device selection failed'}`;
          setErrorBanner(msg);
          addLog('error', 'requestDevice failed', msg);
        }
        return;
      }
    }

    // Remove previous disconnect listener cleanly via gattDisconnectHandlerRef
    if (deviceRef.current && gattDisconnectHandlerRef.current) {
      try {
        deviceRef.current.removeEventListener('gattserverdisconnected', gattDisconnectHandlerRef.current);
      } catch {}
    }

    deviceRef.current = device;
    gattDisconnectHandlerRef.current = handleDisconnectEvent;
    device.addEventListener('gattserverdisconnected', handleDisconnectEvent);

    setDeviceInfo({
      id: device.id,
      name: device.name || 'Unnamed BLE Device',
      hasNativeName: Boolean(device.name),
    });
    setServices([]);
    setDisFields({});
    setGapFields({});
    setSelectedChartChar('');
    setSelectedInspectorChar('');

    try {
      await connectToDevice(device);
    } catch (err) {
      if (err.message !== 'SESSION_ABORTED') {
        setConnectionStatus('disconnected');
        setConnectionStep(0);
        const msg = `${err?.name || 'Error'}: ${err?.message || 'Failed to connect GATT server'}`;
        setErrorBanner(msg);
        addLog('error', 'Connection failed', msg);
      }
    }
  };

  const handleDisconnect = async () => {
    isManualDisconnectRef.current = true;
    sessionTokenRef.current += 1;
    if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
    await clearTimersAndSubs();
    if (deviceRef.current?.gatt?.connected) {
      try {
        deviceRef.current.gatt.disconnect();
      } catch {}
    }
    serverRef.current = null;
    connectedAtRef.current = null;
    setConnectionStatus('disconnected');
    setConnectionStep(0);
    setDurationSec(0);
    setErrorBanner(null);
  };

  /* ==========================================================================
   * 12. DERIVED DATA & EXPORTS
   * ========================================================================== */

  const allCharacteristics = useMemo(() => services.flatMap((s) => s.characteristics), [services]);
  const activeNotificationCount = Object.keys(activeNotifications).length;

  const chartData = useMemo(() => {
    if (!selectedChartChar) return [];
    return livePackets
      .filter((p) => p.charUuid === selectedChartChar)
      .slice(0, 60)
      .reverse()
      .map((p) => ({
        time: formatTimeMs(p.timestamp),
        value: extractNumericValue(p.bytes, selectedChartFormat, p.charUuid),
      }))
      .filter((d) => d.value !== null);
  }, [livePackets, selectedChartChar, selectedChartFormat]);

  const motorcycleCapabilities = useMemo(() => {
    const obdServices = services.filter((s) => OBD_BRIDGE_SERVICES.has(s.uuid));
    const uartWritable = allCharacteristics.filter(
      (c) => (c.properties.write || c.properties.writeWithoutResponse) && OBD_BRIDGE_SERVICES.has(c.serviceUuid)
    );
    const uartNotifiable = allCharacteristics.filter(
      (c) => (c.properties.notify || c.properties.indicate) && OBD_BRIDGE_SERVICES.has(c.serviceUuid)
    );
    return {
      hasObdBridge: obdServices.length > 0 && uartWritable.length > 0,
      obdServices,
      uartWritable,
      uartNotifiable,
    };
  }, [services, allCharacteristics]);

  const motoLiveValues = useMemo(() => {
    const res = { ...obdParsedMetrics };
    for (const m of motoMappings) {
      const ch = allCharacteristics.find((c) => c.uuid === m.charUuid);
      if (ch?.latestValue) {
        const val = extractCustomMappedValue(ch.latestValue.bytes, m);
        if (val !== null) res[m.metricKey] = { value: val, updatedAt: ch.lastUpdated };
      }
    }
    return res;
  }, [motoMappings, allCharacteristics, obdParsedMetrics]);

  const copyToClipboard = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {}
  };

  const exportJSON = (packets, filename = 'ble-telemetry-export.json') =>
    downloadFile(JSON.stringify(packets, null, 2), filename, 'application/json');

  const exportCSV = (packets, filename = 'ble-telemetry-export.csv') => {
    const headers = ['Timestamp', 'ISO_Time', 'Device', 'Service_UUID', 'Char_UUID', 'Char_Name', 'Source', 'Bytes', 'Hex', 'UTF8'];
    const rows = packets.map((p) => [
      p.timestamp,
      new Date(p.timestamp).toISOString(),
      `"${(p.deviceName || '').replace(/"/g, '""')}"`,
      p.serviceUuid,
      p.charUuid,
      `"${(p.charName || '').replace(/"/g, '""')}"`,
      p.source,
      p.length,
      `"${p.hex}"`,
      `"${(p.utf8 || '').replace(/"/g, '""')}"`,
    ]);
    downloadFile([headers.join(','), ...rows.map((r) => r.join(','))].join('\n'), filename, 'text/csv');
  };

  const exportLogsTxt = () => {
    const txt = diagnosticLogs
      .map((l) => `[${new Date(l.timestamp).toISOString()}] [${l.level.toUpperCase()}] ${l.message}${l.details ? ` — ${l.details}` : ''}`)
      .join('\n');
    downloadFile(txt || 'No diagnostic logs.', 'ble-diagnostic-trace.txt', 'text/plain');
  };

  // Theme tokens
  const isDark = settings.theme === 'dark';
  const bgMain = isDark ? 'bg-[#090D16] text-slate-100' : 'bg-slate-50 text-slate-900';
  const bgCard = isDark ? 'bg-[#111827] border-slate-800/90' : 'bg-white border-slate-200 shadow-sm';
  const bgSubtle = isDark ? 'bg-[#161F30] border-slate-800' : 'bg-slate-100 border-slate-200';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputClass = isDark
    ? 'bg-[#0B1120] border-slate-700 text-slate-100 placeholder-slate-500 focus:border-cyan-500'
    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-cyan-600';

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'devices', label: 'Bluetooth Devices', icon: Bluetooth },
    { id: 'services', label: 'Device Services', icon: Layers, badge: services.length || null },
    { id: 'live', label: 'Live Data', icon: Radio, badge: activeNotificationCount || null },
    { id: 'inspector', label: 'Raw Data Inspector', icon: FileCode },
    { id: 'motorcycle', label: 'Motorcycle Mode', icon: Gauge },
    { id: 'history', label: 'Data History', icon: History, badge: historyPackets.length || null },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const statusBadge = () => {
    if (connectionStatus === 'connected') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Connected
        </span>
      );
    }
    if (connectionStatus === 'connecting' || connectionStatus === 'discovering') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-400 border border-amber-500/30">
          <RefreshCw className="w-3 h-3 animate-spin" />
          {connectionStatus === 'connecting' ? 'Connecting' : 'Discovering'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-500/15 text-slate-400 border border-slate-500/30">
        <BluetoothOff className="w-3 h-3" />
        Disconnected
      </span>
    );
  };

  /* ==========================================================================
   * 13. REUSABLE DIAGNOSTIC TRACE & FORENSICS PANEL
   * ========================================================================== */

  const renderForensicsAndTrace = () => (
    <div className={`rounded-xl border overflow-hidden ${bgCard}`}>
      <button
        onClick={() => setTraceExpanded((e) => !e)}
        className={`w-full flex items-center justify-between p-4 text-left ${isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}`}
      >
        <div className="flex items-center gap-2">
          <Bug className="w-4 h-4 text-cyan-400" />
          <h3 className="!text-sm !font-semibold !leading-tight !m-0">Connection Trace &amp; Disconnect Forensics</h3>
          <span className={`text-xs font-mono ${textMuted}`}>({diagnosticLogs.length} events)</span>
        </div>
        <div className="flex items-center gap-2">
          {disconnectDiagnosis && (
            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-rose-500/15 text-rose-400 border border-rose-500/30">
              Drop Diagnosed
            </span>
          )}
          {traceExpanded ? <ChevronDown className="w-4 h-4 text-cyan-400" /> : <ChevronRight className={`w-4 h-4 ${textMuted}`} />}
        </div>
      </button>

      {traceExpanded && (
        <div className="p-4 pt-0 space-y-3 border-t border-slate-800/60">
          {disconnectDiagnosis && (
            <div className="mt-3 p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 space-y-1.5 text-xs">
              <div className="font-semibold text-rose-300 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                Disconnect Diagnosis ({formatTimeMs(disconnectDiagnosis.timestamp)})
              </div>
              <div className="font-mono text-rose-200">{disconnectDiagnosis.reason}</div>
              <div className={textMuted}>{disconnectDiagnosis.suggestion}</div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <span className={`text-xs ${textMuted}`}>Real-time millisecond GATT trace</span>
            <div className="flex items-center gap-2">
              <button onClick={exportLogsTxt} className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-xs ${bgSubtle}`}>
                <Download className="w-3 h-3" /> .txt
              </button>
              <button onClick={() => setDiagnosticLogs([])} className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-rose-500/30 text-rose-400 text-xs">
                <Trash2 className="w-3 h-3" /> Clear
              </button>
            </div>
          </div>

          <div className="space-y-1 max-h-52 overflow-y-auto font-mono text-xs">
            {diagnosticLogs.length === 0 ? (
              <p className={`py-2 ${textMuted}`}>No GATT events recorded yet.</p>
            ) : (
              diagnosticLogs.slice(0, 80).map((l) => (
                <div key={l.id} className={`flex items-start gap-2 p-2 rounded border ${bgSubtle}`}>
                  <span className={`shrink-0 ${textMuted}`}>{formatTimeMs(l.timestamp)}</span>
                  <span
                    className={`font-semibold w-14 shrink-0 ${
                      l.level === 'error'
                        ? 'text-rose-400'
                        : l.level === 'warn'
                        ? 'text-amber-400'
                        : l.level === 'success'
                        ? 'text-emerald-400'
                        : 'text-cyan-400'
                    }`}
                  >
                    {l.level.toUpperCase()}
                  </span>
                  <span className="flex-1 break-all">
                    {l.message}
                    {l.details && <span className={`block mt-0.5 ${textMuted}`}>{l.details}</span>}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );

  /* ==========================================================================
   * 14. SECTION RENDERERS
   * ========================================================================== */

  const renderDashboard = () => {
    const exposedDis = DEVICE_INFO_FIELDS.filter((f) => disFields[f.uuid]);
    const steps = ['Select Device', 'Connect GATT', 'Discover Services', 'Live Telemetry'];

    return (
      <div className="space-y-6">
        {/* Connection Pipeline & Quick Actions */}
        <div className={`rounded-xl border p-4 space-y-4 ${bgCard}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {connectionStatus === 'connected' ? <BluetoothConnected className="w-5 h-5" /> : <BluetoothSearching className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="!text-sm !font-semibold !leading-tight !m-0">Connection Pipeline</h2>
                <p className={`text-xs mt-0.5 ${textMuted}`}>
                  {connectionStatus === 'connected'
                    ? `Active serialized GATT session (${settings.connectionMode}) with ${deviceInfo?.name}`
                    : 'Choose a Connection Mode and click "Connect Bluetooth Device".'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto">
              {steps.map((label, idx) => (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${
                      connectionStep >= idx + 1 ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30' : `${bgSubtle} ${textMuted}`
                    }`}
                  >
                    <span className="font-mono">{idx + 1}.</span>
                    <span>{label}</span>
                  </div>
                  {idx < steps.length - 1 && <ChevronRight className={`w-3.5 h-3.5 ${textMuted}`} />}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Controls Bar */}
          <div className="pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={settings.connectionMode}
                onChange={(e) => setSettings((p) => ({ ...p, connectionMode: e.target.value }))}
                className={`text-xs rounded-lg border px-2.5 py-1.5 outline-none ${inputClass}`}
                title="Connection Behavior Mode"
              >
                {CONNECTION_MODES.map((m) => (
                  <option key={m.id} value={m.id}>
                    Mode: {m.label}
                  </option>
                ))}
              </select>

              {connectionStatus === 'connected' && (
                <>
                  <button
                    onClick={() => handleReadAllReadable('read')}
                    disabled={isReadingAll}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 border border-cyan-500/30 text-xs font-medium disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isReadingAll ? 'animate-spin' : ''}`} />
                    {isReadingAll ? 'Reading...' : 'Read All Readable'}
                  </button>
                  <div className="flex items-center gap-1 text-xs">
                    <span className={textMuted}>Auto-Poll:</span>
                    {[
                      { ms: 0, label: 'Off' },
                      { ms: 1000, label: '1s' },
                      { ms: 2000, label: '2s' },
                      { ms: 5000, label: '5s' },
                    ].map((opt) => (
                      <button
                        key={opt.ms}
                        onClick={() => setAutoPollMs(opt.ms)}
                        className={`px-2 py-1 rounded border text-xs ${
                          autoPollMs === opt.ms ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40' : `${bgSubtle} ${textMuted}`
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            <span className={`text-xs font-mono ${textMuted}`}>Queue Pacing: {settings.gattPacingMs}ms</span>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`rounded-xl border p-4 ${bgCard}`}>
            <div className={`text-xs font-medium uppercase tracking-wider ${textMuted}`}>Connected Device</div>
            <div className="mt-2 text-lg font-semibold truncate">{deviceInfo ? deviceInfo.name : 'No Device Connected'}</div>
            <div className={`mt-1 text-xs font-mono truncate ${textMuted}`}>ID: {deviceInfo ? deviceInfo.id : '—'}</div>
          </div>
          <div className={`rounded-xl border p-4 ${bgCard}`}>
            <div className={`text-xs font-medium uppercase tracking-wider ${textMuted}`}>Connection Duration</div>
            <div className="mt-2 text-2xl font-mono font-semibold text-cyan-400">
              {connectionStatus === 'connected' ? formatDuration(durationSec) : '00:00:00'}
            </div>
            <div className={`mt-1 text-xs capitalize ${textMuted}`}>Status: {connectionStatus}</div>
          </div>
          <div className={`rounded-xl border p-4 ${bgCard}`}>
            <div className={`text-xs font-medium uppercase tracking-wider ${textMuted}`}>GATT Services / Chars</div>
            <div className="mt-2 text-2xl font-mono font-semibold">
              {services.length} <span className={`text-sm font-normal ${textMuted}`}>/ {allCharacteristics.length} chars</span>
            </div>
            <div className={`mt-1 text-xs ${textMuted}`}>FIFO Serialized Queue</div>
          </div>
          <div className={`rounded-xl border p-4 ${bgCard}`}>
            <div className={`text-xs font-medium uppercase tracking-wider ${textMuted}`}>Active Notifications</div>
            <div className="mt-2 text-2xl font-mono font-semibold text-emerald-400">{activeNotificationCount}</div>
            <div className={`mt-1 text-xs ${textMuted}`}>{livePackets.length} packets in buffer</div>
          </div>
        </div>

        {/* Disconnect Forensics & Connection Trace */}
        {renderForensicsAndTrace()}

        {/* Discovered Services & Live Values Summary Table */}
        {allCharacteristics.length > 0 && (
          <div className={`rounded-xl border overflow-hidden ${bgCard}`}>
            <div className="p-4 border-b border-slate-800/60 flex items-center justify-between">
              <div>
                <h3 className="!text-sm !font-semibold !leading-tight !m-0">Discovered Characteristics &amp; Live Values</h3>
                <p className={`text-xs mt-0.5 ${textMuted}`}>Immediate view of every characteristic exposed by this device</p>
              </div>
              <button onClick={() => setActiveTab('services')} className="text-xs text-cyan-400 hover:underline">
                Open Explorer →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={`border-b ${isDark ? 'border-slate-800 bg-[#0D1424]' : 'border-slate-200 bg-slate-100'}`}>
                    <th className="p-3 font-semibold">Service</th>
                    <th className="p-3 font-semibold">Characteristic</th>
                    <th className="p-3 font-semibold">Latest Value / HEX</th>
                    <th className="p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {allCharacteristics.map((ch) => {
                    const sig = ch.latestValue ? decodeStandardSIG(ch.uuid, ch.latestValue.bytes) : null;
                    return (
                      <tr key={ch.uuid}>
                        <td className={`p-3 ${textMuted}`}>{getServiceName(ch.serviceUuid)}</td>
                        <td className="p-3">
                          <div className="font-medium">{ch.name}</div>
                          <div className={`text-[10px] font-mono ${textMuted}`}>{ch.uuid}</div>
                        </td>
                        <td className="p-3 font-mono">
                          {ch.latestValue ? (
                            <div>
                              {sig && <span className="mr-2 text-emerald-400 font-sans font-semibold">{sig.summary}</span>}
                              <span className="text-cyan-400">{ch.latestValue.hex}</span>
                            </div>
                          ) : ch.lastError ? (
                            <span className="text-amber-400">{ch.lastError}</span>
                          ) : (
                            <span className={textMuted}>Not read yet</span>
                          )}
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          {ch.properties.read && connectionStatus === 'connected' && (
                            <button
                              onClick={() => readSingleCharacteristic(ch.serviceUuid, ch.uuid, 'read')}
                              className="mr-2 text-cyan-400 hover:underline"
                            >
                              Read
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setSelectedInspectorChar(ch.uuid);
                              setActiveTab('inspector');
                            }}
                            className={`hover:underline ${textMuted}`}
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Chart + Device Information */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={`lg:col-span-2 rounded-xl border p-5 ${bgCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="!text-sm !font-semibold !leading-tight !m-0">Real-Time Characteristic Plot</h3>
                <p className={`text-xs mt-0.5 ${textMuted}`}>Plots live reads, polls, and notifications</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedChartChar}
                  onChange={(e) => setSelectedChartChar(e.target.value)}
                  className={`text-xs rounded-lg border px-2.5 py-1.5 outline-none ${inputClass}`}
                >
                  <option value="">-- Select Characteristic --</option>
                  {allCharacteristics.map((c) => (
                    <option key={c.uuid} value={c.uuid}>
                      {c.name} ({c.uuid.slice(0, 8)}…)
                    </option>
                  ))}
                </select>
                <select
                  value={selectedChartFormat}
                  onChange={(e) => setSelectedChartFormat(e.target.value)}
                  className={`text-xs rounded-lg border px-2.5 py-1.5 outline-none ${inputClass}`}
                >
                  <option value="standard">Standard SIG</option>
                  <option value="uint8">Uint8</option>
                  <option value="int8">Int8</option>
                  <option value="uint16LE">Uint16 (LE)</option>
                  <option value="uint16BE">Uint16 (BE)</option>
                  <option value="int16LE">Int16 (LE)</option>
                  <option value="float32LE">Float32 (LE)</option>
                </select>
              </div>
            </div>

            {chartData.length === 0 ? (
              <div className={`h-64 rounded-lg border border-dashed flex flex-col items-center justify-center text-center p-6 ${isDark ? 'border-slate-700' : 'border-slate-300'}`}>
                <Activity className={`w-8 h-8 mb-2 ${textMuted}`} />
                <p className="text-sm font-medium">No Live Numeric Data Yet</p>
                <p className={`text-xs mt-1 max-w-md ${textMuted}`}>
                  Connect a BLE device and click "Read All Readable", enable Auto-Poll, or subscribe to a characteristic.
                </p>
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                    <XAxis dataKey="time" tick={{ fontSize: 10, fill: isDark ? '#94a3b8' : '#64748b' }} />
                    <YAxis tick={{ fontSize: 10, fill: isDark ? '#94a3b8' : '#64748b' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#0f172a' : '#ffffff',
                        borderColor: isDark ? '#334155' : '#cbd5e1',
                        fontSize: '12px',
                      }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} fill="url(#cyanGrad)" isAnimationActive={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className={`rounded-xl border p-5 ${bgCard}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="!text-sm !font-semibold !leading-tight !m-0">Device Information</h3>
                <p className={`text-xs mt-0.5 ${textMuted}`}>0x180A &amp; 0x1800 Generic Access</p>
              </div>
              <Cpu className="w-4 h-4 text-cyan-400" />
            </div>
            {exposedDis.length === 0 && !gapFields.deviceName && !gapFields.appearance ? (
              <div className={`rounded-lg border border-dashed p-5 text-center ${isDark ? 'border-slate-700' : 'border-slate-300'}`}>
                <p className="text-xs font-medium">No Device Metadata Exposed</p>
                <p className={`text-xs mt-1 ${textMuted}`}>
                  {connectionStatus === 'connected'
                    ? 'This device did not expose readable 0x180A or 0x1800 fields.'
                    : 'Connect a device to read Manufacturer, Model, Firmware, and GAP Name.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {gapFields.deviceName && (
                  <div className={`flex items-center justify-between p-2.5 rounded-lg border ${bgSubtle}`}>
                    <span className={`text-xs ${textMuted}`}>GAP Device Name</span>
                    <span className="text-xs font-mono font-medium">{gapFields.deviceName}</span>
                  </div>
                )}
                {gapFields.appearance && (
                  <div className={`flex items-center justify-between p-2.5 rounded-lg border ${bgSubtle}`}>
                    <span className={`text-xs ${textMuted}`}>GAP Appearance</span>
                    <span className="text-xs font-mono font-medium">{gapFields.appearance}</span>
                  </div>
                )}
                {exposedDis.map((f) => (
                  <div key={f.uuid} className={`flex items-center justify-between p-2.5 rounded-lg border ${bgSubtle}`}>
                    <span className={`text-xs ${textMuted}`}>{f.label}</span>
                    <span className="text-xs font-mono font-medium text-right break-all">{disFields[f.uuid]}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderDevices = () => {
    const handleAddCustomService = (e) => {
      e.preventDefault();
      setServiceInputError('');
      const norm = normalizeUuidInput(newServiceInput);
      if (norm === null) {
        setServiceInputError('Invalid UUID. Use 4-char hex (e.g. ffe0 or 0xffe0) or 128-bit UUID.');
        return;
      }
      if (customServices.some((s) => s.normalized === norm)) {
        setServiceInputError('This Service UUID is already registered.');
        return;
      }
      setCustomServices((prev) => [...prev, { label: newServiceInput.trim(), normalized: norm }]);
      setNewServiceInput('');
    };

    return (
      <div className="space-y-6">
        {/* Environment Diagnostics */}
        <div className={`rounded-xl border p-5 ${bgCard}`}>
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h2 className="!text-base !font-semibold !leading-tight !m-0">Web Bluetooth Environment Checks</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: 'Web Bluetooth API', ok: envDiagnostics.hasWebBluetooth, yes: 'Available', no: 'Unavailable' },
              { label: 'Secure Context', ok: envDiagnostics.isSecureContext, yes: 'HTTPS / localhost', no: 'Insecure' },
              {
                label: 'Bluetooth Adapter',
                ok: envDiagnostics.adapterAvailable === true,
                yes: 'Available',
                no: envDiagnostics.adapterAvailable === false ? 'Not Detected' : 'Unknown',
              },
              { label: 'Browser / Context', ok: !envDiagnostics.inIframe, yes: envDiagnostics.browserName, no: 'Embedded iframe' },
            ].map((item) => (
              <div key={item.label} className={`p-3 rounded-lg border ${bgSubtle}`}>
                <div className={`text-xs ${textMuted}`}>{item.label}</div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                  {item.ok ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-amber-400" />}
                  {item.ok ? item.yes : item.no}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connection Behavior Mode + Scan Mode */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`rounded-xl border p-5 space-y-4 ${bgCard}`}>
            <h3 className="!text-sm !font-semibold !leading-tight !m-0">Connection Behavior Mode</h3>
            <div className="space-y-2">
              {CONNECTION_MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSettings((p) => ({ ...p, connectionMode: m.id }))}
                  className={`w-full text-left p-3 rounded-lg border transition ${
                    settings.connectionMode === m.id ? 'bg-cyan-500/15 border-cyan-500/40' : bgSubtle
                  }`}
                >
                  <div className="text-xs font-semibold text-cyan-400">{m.label}</div>
                  <div className={`text-[11px] mt-0.5 ${textMuted}`}>{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className={`rounded-xl border p-5 space-y-4 ${bgCard}`}>
            <h3 className="!text-sm !font-semibold !leading-tight !m-0">Scan Mode &amp; Custom Optional Services</h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'all', label: 'All Advertising BLE' },
                { id: 'namePrefix', label: 'Name Prefix' },
                { id: 'service', label: 'Service UUID' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setScanMode(m.id)}
                  className={`px-2 py-2 rounded-lg text-xs font-medium border ${
                    scanMode === m.id ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40' : `${bgSubtle} ${textMuted}`
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {scanMode === 'namePrefix' && (
              <input
                type="text"
                value={namePrefix}
                onChange={(e) => setNamePrefix(e.target.value)}
                placeholder="Name prefix (e.g. ESP32, OBDII, Polar)"
                className={`w-full text-xs rounded-lg border px-3 py-2 outline-none ${inputClass}`}
              />
            )}
            {scanMode === 'service' && (
              <input
                type="text"
                value={filterServiceInput}
                onChange={(e) => setFilterServiceInput(e.target.value)}
                placeholder="Service UUID (e.g. 0x180D or 128-bit UUID)"
                className={`w-full text-xs font-mono rounded-lg border px-3 py-2 outline-none ${inputClass}`}
              />
            )}

            <button
              onClick={() => handleConnect()}
              disabled={connectionStatus === 'connecting' || connectionStatus === 'discovering'}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs disabled:opacity-50"
            >
              <Bluetooth className="w-4 h-4" /> Connect Bluetooth Device
            </button>

            <div className="pt-3 border-t border-slate-800/60 space-y-2">
              <div className="text-xs font-semibold">Custom Optional Service UUIDs ({DEFAULT_OPTIONAL_SERVICES.length} built-in)</div>
              <form onSubmit={handleAddCustomService} className="flex gap-2">
                <input
                  type="text"
                  value={newServiceInput}
                  onChange={(e) => setNewServiceInput(e.target.value)}
                  placeholder="ffe0, 0xFFE0, or 128-bit UUID"
                  className={`flex-1 text-xs font-mono rounded-lg border px-3 py-1.5 outline-none ${inputClass}`}
                />
                <button type="submit" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 text-xs">
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </form>
              {serviceInputError && <p className="text-xs text-rose-400">{serviceInputError}</p>}
              <div className="flex flex-wrap gap-1.5">
                {customServices.map((s) => (
                  <span key={String(s.normalized)} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono border ${bgSubtle}`}>
                    {s.label}
                    <button onClick={() => setCustomServices((p) => p.filter((x) => x.normalized !== s.normalized))} className="text-rose-400"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
            </div>

            {permittedDevices.length > 0 && (
              <div className="pt-3 border-t border-slate-800/60 space-y-2">
                <div className="text-xs font-semibold">Previously Permitted Devices ({permittedDevices.length})</div>
                {permittedDevices.map((d) => (
                  <div key={d.id} className={`flex items-center justify-between p-2 rounded border text-xs ${bgSubtle}`}>
                    <span className="truncate">{d.name || 'Unnamed BLE Device'}</span>
                    <button onClick={() => handleConnect(d)} className="px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 text-xs">
                      Reconnect
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Troubleshooting Card */}
        <div className={`rounded-xl border p-5 space-y-2 ${bgCard}`}>
          <div className="flex items-center gap-2 text-cyan-400">
            <HelpCircle className="w-4 h-4" />
            <h3 className="!text-sm !font-semibold !leading-tight !m-0">Why aren't all Bluetooth devices visible?</h3>
          </div>
          <ul className={`text-xs space-y-1.5 list-disc pl-5 ${textMuted}`}>
            <li><strong>BLE Only (No Classic Bluetooth):</strong> Web Bluetooth only discovers Bluetooth Low Energy (BLE) peripherals. Classic Bluetooth speakers, older headsets, and Classic-only ELM327 dongles will never appear.</li>
            <li><strong>Active Advertising Required:</strong> Phones, smartwatches, and sensors stop broadcasting BLE advertisements once connected to another app or phone. Disconnect them from other apps or enter pairing mode.</li>
            <li><strong>Unnamed / RPA Devices:</strong> Many BLE devices (like smartphones and modern wearables) use Resolvable Private Addresses and omit their name in advertisements, appearing as "Unknown or Unsupported Device" until connected.</li>
            <li><strong>Windows Pairing / Bonding:</strong> If a device disconnects as soon as you read a characteristic, pair it first in <em>Windows Settings → Bluetooth &amp; devices</em>, or use <strong>Safe Discovery Only</strong> mode.</li>
          </ul>
        </div>

        {renderForensicsAndTrace()}
      </div>
    );
  };

  const renderServicesExplorer = () => {
    const q = serviceSearch.trim().toLowerCase();
    const filtered = services
      .map((s) => ({
        ...s,
        characteristics: s.characteristics.filter((c) => {
          const matchQ = !q || s.uuid.includes(q) || s.name.toLowerCase().includes(q) || c.uuid.includes(q) || c.name.toLowerCase().includes(q);
          const matchP =
            propFilter === 'all' ||
            (propFilter === 'read' && c.properties.read) ||
            (propFilter === 'write' && (c.properties.write || c.properties.writeWithoutResponse)) ||
            (propFilter === 'notify' && (c.properties.notify || c.properties.indicate));
          return matchQ && matchP;
        }),
      }))
      .filter((s) => s.characteristics.length > 0 || (!q && propFilter === 'all'));

    return (
      <div className="space-y-5">
        <div className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${bgCard}`}>
          <div className="relative flex-1 min-w-[200px]">
            <Search className={`w-4 h-4 absolute left-3 top-2.5 ${textMuted}`} />
            <input
              type="text"
              value={serviceSearch}
              onChange={(e) => setServiceSearch(e.target.value)}
              placeholder="Search services or characteristics..."
              className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border outline-none ${inputClass}`}
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {['all', 'read', 'write', 'notify'].map((id) => (
              <button
                key={id}
                onClick={() => setPropFilter(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border capitalize ${
                  propFilter === id ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40' : `${bgSubtle} ${textMuted}`
                }`}
              >
                {id === 'notify' ? 'Notifiable' : id === 'read' ? 'Readable' : id === 'write' ? 'Writable' : 'All'}
              </button>
            ))}
          </div>
        </div>

        {services.length === 0 ? (
          <div className={`rounded-xl border border-dashed p-12 text-center ${bgCard}`}>
            <Layers className={`w-10 h-10 mx-auto mb-3 ${textMuted}`} />
            <h3 className="!text-sm !font-semibold !m-0">No GATT Services Discovered</h3>
            <p className={`text-xs mt-1 ${textMuted}`}>Connect a BLE device to explore its services and characteristics.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((svc) => {
              const isOpen = Boolean(expandedServices[svc.uuid]);
              return (
                <div key={svc.uuid} className={`rounded-xl border overflow-hidden ${bgCard}`}>
                  <button
                    onClick={() => setExpandedServices((p) => ({ ...p, [svc.uuid]: !p[svc.uuid] }))}
                    className={`w-full flex items-center justify-between p-4 text-left ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isOpen ? <ChevronDown className="w-4 h-4 text-cyan-400 shrink-0" /> : <ChevronRight className={`w-4 h-4 shrink-0 ${textMuted}`} />}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{svc.name}</div>
                        <div className={`text-xs font-mono truncate ${textMuted}`}>{svc.uuid}</div>
                      </div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full border shrink-0 ${bgSubtle}`}>{svc.characteristics.length} char(s)</span>
                  </button>

                  {isOpen && (
                    <div className="p-4 pt-0 space-y-3 border-t border-slate-800/60">
                      {svc.characteristics.map((ch) => {
                        const isCharOpen = Boolean(expandedChars[ch.uuid]);
                        const isSub = Boolean(activeNotifications[ch.uuid]);
                        const canWrite = ch.properties.write || ch.properties.writeWithoutResponse;
                        const ws = writeInputs[ch.uuid] || { value: '', mode: 'hex' };
                        const sig = ch.latestValue ? decodeStandardSIG(ch.uuid, ch.latestValue.bytes) : null;

                        return (
                          <div key={ch.uuid} className={`rounded-lg border p-3.5 mt-3 ${bgSubtle}`}>
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div className="min-w-0 flex-1">
                                <button onClick={() => setExpandedChars((p) => ({ ...p, [ch.uuid]: !p[ch.uuid] }))} className="flex items-center gap-2 text-left">
                                  {isCharOpen ? <ChevronDown className="w-3.5 h-3.5 text-cyan-400" /> : <ChevronRight className={`w-3.5 h-3.5 ${textMuted}`} />}
                                  <span className="text-sm font-medium">{ch.name}</span>
                                </button>
                                <div className={`text-xs font-mono mt-0.5 break-all ${textMuted}`}>{ch.uuid}</div>
                                <div className="flex flex-wrap gap-1.5 mt-2">
                                  {Object.entries(ch.properties)
                                    .filter(([, on]) => on)
                                    .map(([k]) => (
                                      <span key={k} className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                                        {k}
                                      </span>
                                    ))}
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                {ch.properties.read && (
                                  <button
                                    onClick={() => readSingleCharacteristic(svc.uuid, ch.uuid, 'read')}
                                    disabled={connectionStatus !== 'connected'}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 border border-cyan-500/30 disabled:opacity-40"
                                  >
                                    Read
                                  </button>
                                )}
                                {(ch.properties.notify || ch.properties.indicate) && (
                                  <button
                                    onClick={() => toggleNotification(svc.uuid, ch.uuid, !isSub)}
                                    disabled={connectionStatus !== 'connected'}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border disabled:opacity-40 ${
                                      isSub ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' : 'bg-slate-500/10 text-slate-300 border-slate-600/40'
                                    }`}
                                  >
                                    {isSub ? 'Subscribed' : 'Notify'}
                                  </button>
                                )}
                                <button
                                  onClick={() => {
                                    setExpandedChars((p) => ({ ...p, [ch.uuid]: true }));
                                    handleLoadDescriptors(svc.uuid, ch.uuid);
                                  }}
                                  disabled={connectionStatus !== 'connected'}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs border disabled:opacity-40 ${bgCard}`}
                                >
                                  Descriptors
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedInspectorChar(ch.uuid);
                                    setSelectedInspectorPacketId('');
                                    setActiveTab('inspector');
                                  }}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs border ${bgCard}`}
                                >
                                  Inspect Raw
                                </button>
                              </div>
                            </div>

                            {ch.latestValue && (
                              <div className="mt-3 pt-2.5 border-t border-slate-700/40 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                <div>
                                  {sig && <span className="mr-3 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-sans font-semibold">{sig.summary}</span>}
                                  <span className={textMuted}>HEX: </span>
                                  <span className="text-cyan-400">{ch.latestValue.hex || '—'}</span>
                                </div>
                                <span className={textMuted}>{ch.latestValue.length}B · {formatTimeMs(ch.lastUpdated)}</span>
                              </div>
                            )}

                            {(ch.lastError || ch.notifyError) && (
                              <div className="mt-2.5 p-2 rounded bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-mono">
                                {ch.lastError && <div>{ch.lastError}</div>}
                                {ch.notifyError && <div>{ch.notifyError}</div>}
                              </div>
                            )}

                            {isCharOpen && (
                              <div className="mt-3 pt-3 border-t border-slate-700/40 space-y-3">
                                {canWrite && (
                                  <div className="flex flex-wrap gap-2">
                                    <select
                                      value={ws.mode}
                                      onChange={(e) => setWriteInputs((p) => ({ ...p, [ch.uuid]: { ...ws, mode: e.target.value } }))}
                                      className={`text-xs rounded-lg border px-2 py-1.5 outline-none ${inputClass}`}
                                    >
                                      <option value="hex">HEX</option>
                                      <option value="utf8">UTF-8</option>
                                    </select>
                                    <input
                                      type="text"
                                      value={ws.value}
                                      onChange={(e) => setWriteInputs((p) => ({ ...p, [ch.uuid]: { ...ws, value: e.target.value } }))}
                                      placeholder={ws.mode === 'hex' ? 'e.g. 01 0A FF' : 'UTF-8 string'}
                                      className={`flex-1 min-w-[140px] text-xs font-mono rounded-lg border px-3 py-1.5 outline-none ${inputClass}`}
                                    />
                                    <button
                                      onClick={() => handleWriteCharacteristic(ch, ws.value, ws.mode)}
                                      disabled={connectionStatus !== 'connected'}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-xs disabled:opacity-40"
                                    >
                                      <Send className="w-3.5 h-3.5" /> Write
                                    </button>
                                  </div>
                                )}
                                {ch.descriptorsLoaded && (
                                  <div className="text-xs font-mono space-y-1">
                                    <div className="font-sans font-semibold">Descriptors ({ch.descriptors.length})</div>
                                    {ch.descriptors.length === 0 ? (
                                      <div className={textMuted}>No descriptors exposed.</div>
                                    ) : (
                                      ch.descriptors.map((d) => (
                                        <div key={d.uuid} className={`px-2 py-1 rounded bg-black/20 ${textMuted}`}>{d.uuid}</div>
                                      ))
                                    )}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderLiveData = () => {
    const filtered = liveCharFilter === 'all' ? livePackets : livePackets.filter((p) => p.charUuid === liveCharFilter);
    return (
      <div className="space-y-5">
        <div className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${bgCard}`}>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsMonitoringPaused((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                isMonitoringPaused ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
              }`}
            >
              {isMonitoringPaused ? <><Play className="w-3.5 h-3.5" /> Resume</> : <><Pause className="w-3.5 h-3.5" /> Pause</>}
            </button>
            <button onClick={() => setLivePackets([])} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border border-rose-500/30 text-rose-400">
              <Trash2 className="w-3.5 h-3.5" /> Clear Buffer
            </button>
          </div>
          <select
            value={liveCharFilter}
            onChange={(e) => setLiveCharFilter(e.target.value)}
            className={`text-xs rounded-lg border px-2.5 py-1.5 outline-none ${inputClass}`}
          >
            <option value="all">All Characteristics ({livePackets.length})</option>
            {allCharacteristics.map((c) => (
              <option key={c.uuid} value={c.uuid}>{c.name} ({c.uuid.slice(0, 8)}…)</option>
            ))}
          </select>
        </div>

        <div className={`rounded-xl border overflow-hidden ${bgCard}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className={`border-b ${isDark ? 'border-slate-800 bg-[#0D1424]' : 'border-slate-200 bg-slate-100'}`}>
                  <th className="p-3 font-semibold">Timestamp</th>
                  <th className="p-3 font-semibold">Source</th>
                  <th className="p-3 font-semibold">Characteristic</th>
                  <th className="p-3 font-semibold">Delta</th>
                  <th className="p-3 font-semibold">Decoded / Raw HEX</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 font-mono">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className={`p-8 text-center font-sans ${textMuted}`}>
                      No live packets yet. Connect a device and click "Read All Readable" or subscribe to notifications.
                    </td>
                  </tr>
                ) : (
                  filtered.slice(0, 100).map((pkt, idx) => (
                    <tr key={pkt.id} className={idx === 0 ? 'bg-cyan-500/10' : ''}>
                      <td className={`p-3 whitespace-nowrap ${textMuted}`}>{formatTimeMs(pkt.timestamp)}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                            pkt.source === 'notify'
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : pkt.source === 'poll'
                              ? 'bg-amber-500/15 text-amber-400'
                              : 'bg-cyan-500/15 text-cyan-400'
                          }`}
                        >
                          {pkt.source}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="font-sans font-medium">{pkt.charName}</div>
                        <div className={`text-[10px] ${textMuted}`}>{pkt.charUuid}</div>
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        {pkt.delta === null ? (
                          <span className={textMuted}>—</span>
                        ) : pkt.delta > 0 ? (
                          <span className="inline-flex items-center text-emerald-400"><ArrowUpRight className="w-3 h-3" />+{pkt.delta}</span>
                        ) : pkt.delta < 0 ? (
                          <span className="inline-flex items-center text-rose-400"><ArrowDownRight className="w-3 h-3" />{pkt.delta}</span>
                        ) : (
                          <span className={`inline-flex items-center ${textMuted}`}><Minus className="w-3 h-3" />0</span>
                        )}
                      </td>
                      <td className="p-3">
                        {pkt.sigSummary && <span className="mr-2 text-emerald-400 font-sans font-semibold">{pkt.sigSummary}</span>}
                        <span className="text-cyan-400">{pkt.hex}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderRawDataInspector = () => {
    const charMeta = allCharacteristics.find((c) => c.uuid === selectedInspectorChar) || allCharacteristics[0] || null;
    const activeCharUuid = charMeta?.uuid || selectedInspectorChar;
    const charHistory = historyPackets.filter((p) => p.charUuid === activeCharUuid);
    const activePacket = charHistory.find((p) => p.id === selectedInspectorPacketId) || charHistory[0] || charMeta?.latestPacket || null;
    const decoded = activePacket ? decodeBytes(activePacket.bytes) : charMeta?.latestValue || null;
    const sigDecoded = decoded ? decodeStandardSIG(activeCharUuid, decoded.bytes) : null;
    const isSub = Boolean(activeNotifications[activeCharUuid]);

    return (
      <div className="space-y-6">
        <div className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${bgCard}`}>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={activeCharUuid}
              onChange={(e) => {
                setSelectedInspectorChar(e.target.value);
                setSelectedInspectorPacketId('');
              }}
              className={`text-xs rounded-lg border px-3 py-2 outline-none ${inputClass}`}
            >
              <option value="">-- Select Characteristic --</option>
              {allCharacteristics.map((c) => (
                <option key={c.uuid} value={c.uuid}>
                  {c.name} ({c.uuid.slice(0, 8)}…) {c.latestValue ? '●' : ''}
                </option>
              ))}
            </select>

            {charMeta?.properties.read && (
              <button
                onClick={() => readSingleCharacteristic(charMeta.serviceUuid, charMeta.uuid, 'read')}
                disabled={connectionStatus !== 'connected'}
                className="px-3 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 border border-cyan-500/30 text-xs font-medium disabled:opacity-40"
              >
                Read Now
              </button>
            )}
            {(charMeta?.properties.notify || charMeta?.properties.indicate) && (
              <button
                onClick={() => toggleNotification(charMeta.serviceUuid, charMeta.uuid, !isSub)}
                disabled={connectionStatus !== 'connected'}
                className={`px-3 py-2 rounded-lg text-xs font-medium border disabled:opacity-40 ${
                  isSub ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' : `${bgSubtle} ${textMuted}`
                }`}
              >
                {isSub ? 'Unsubscribe' : 'Subscribe'}
              </button>
            )}
          </div>

          {decoded && (
            <div className="flex items-center gap-2">
              <button onClick={() => copyToClipboard(decoded.hex, 'hex')} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${bgSubtle}`}>
                {copiedKey === 'hex' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Copy HEX
              </button>
              <button onClick={() => copyToClipboard(JSON.stringify(activePacket || decoded, null, 2), 'json')} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${bgSubtle}`}>
                {copiedKey === 'json' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Copy JSON
              </button>
            </div>
          )}
        </div>

        {charMeta && (charMeta.lastError || charMeta.notifyError) && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-300 font-mono">
            {charMeta.lastError && <div>Read Error: {charMeta.lastError}</div>}
            {charMeta.notifyError && <div>Notify Error: {charMeta.notifyError}</div>}
          </div>
        )}

        {!decoded ? (
          <div className={`rounded-xl border border-dashed p-10 text-center ${bgCard}`}>
            <FileCode className={`w-10 h-10 mx-auto mb-3 ${textMuted}`} />
            <h3 className="!text-sm !font-semibold !m-0">
              {charMeta ? `${charMeta.name} has no packet data yet` : 'No Characteristic Selected'}
            </h3>
            <p className={`text-xs mt-1 ${textMuted}`}>
              {charMeta?.properties.read ? 'Click "Read Now" above to fetch live bytes.' : 'Click "Subscribe" or select a readable characteristic.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {sigDecoded && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                  <div className="text-xs font-semibold text-emerald-400 mb-2">
                    Verified Bluetooth SIG Standard Decode — {sigDecoded.title}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {sigDecoded.fields.map((f) => (
                      <div key={f.k} className="flex justify-between p-2 rounded bg-black/20">
                        <span className={textMuted}>{f.k}</span>
                        <span className="font-mono font-semibold text-emerald-300">{f.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className={`rounded-xl border p-4 space-y-3 ${bgCard}`}>
                <div className="flex items-center justify-between">
                  <h3 className="!text-sm !font-semibold !m-0">Raw Multi-Format Viewers</h3>
                  <span className={`text-xs font-mono ${textMuted}`}>{decoded.length} byte(s)</span>
                </div>
                {[
                  { label: 'HEX', value: decoded.hex, color: 'text-cyan-400' },
                  { label: 'Byte Array (Hex)', value: decoded.hexArray, color: '' },
                  { label: 'Byte Array (Dec)', value: decoded.decArray, color: '' },
                  { label: `UTF-8 (${decoded.utf8Valid ? 'Valid UTF-8' : 'Binary / Invalid'})`, value: decoded.utf8 || '—', color: decoded.utf8Valid ? 'text-emerald-400' : textMuted },
                  { label: 'ASCII', value: decoded.ascii || '—', color: '' },
                  { label: 'Binary', value: decoded.binary || '—', color: 'text-amber-400' },
                ].map((r) => (
                  <div key={r.label} className={`p-3 rounded-lg border ${bgSubtle}`}>
                    <div className={`text-[11px] mb-1 ${textMuted}`}>{r.label}</div>
                    <div className={`text-xs font-mono break-all ${r.color}`}>{r.value}</div>
                  </div>
                ))}
              </div>

              <div className={`rounded-xl border p-4 ${bgCard}`}>
                <h3 className="!text-sm !font-semibold !mb-3 !mt-0">Multi-Format Numeric Decoder (Raw Bytes)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                  {Object.entries(decoded.numbers).map(([fmt, val]) => (
                    <button
                      key={fmt}
                      onClick={() => setManualDecodeFormat(fmt)}
                      className={`text-left p-2.5 rounded-lg border ${
                        fmt === manualDecodeFormat ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300' : bgSubtle
                      }`}
                    >
                      <div className={`text-[10px] uppercase ${textMuted}`}>{fmt}</div>
                      <div className="mt-1 font-semibold">{val !== null ? String(val) : 'N/A'}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={`rounded-xl border p-4 ${bgCard}`}>
              <h3 className="!text-sm !font-semibold !mb-3 !mt-0">Characteristic Packet History ({charHistory.length})</h3>
              <div className="space-y-1.5 max-h-[540px] overflow-y-auto font-mono text-xs">
                {charHistory.slice(0, 50).map((pkt) => (
                  <button
                    key={pkt.id}
                    onClick={() => setSelectedInspectorPacketId(pkt.id)}
                    className={`w-full text-left p-2.5 rounded-lg border ${
                      activePacket?.id === pkt.id ? 'bg-cyan-500/15 border-cyan-500/40' : bgSubtle
                    }`}
                  >
                    <div className="flex justify-between text-[10px]">
                      <span className={textMuted}>{formatTimeMs(pkt.timestamp)}</span>
                      <span>{pkt.length}B</span>
                    </div>
                    <div className="mt-1 truncate text-cyan-400">{pkt.hex}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMotorcycleMode = () => {
    const handleAddMapping = (e) => {
      e.preventDefault();
      if (!newMotoMap.charUuid) return;
      setMotoMappings((p) => [...p.filter((m) => m.metricKey !== newMotoMap.metricKey), { ...newMotoMap, id: Date.now() }]);
    };

    const sendObd = (cmd) => {
      const target = allCharacteristics.find((c) => c.uuid === obdTargetChar) || motorcycleCapabilities.uartWritable[0];
      if (!target) return;
      handleWriteCharacteristic(target, `${cmd.trim()}\r`, 'utf8');
      setObdConsoleLog((prev) => [{ id: `${Date.now()}`, dir: 'TX', text: cmd.trim(), time: Date.now() }, ...prev].slice(0, 50));
    };

    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-start gap-3 text-xs">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-300">Strict Authenticity Guarantee:</strong> Standard Bluetooth pairing does not expose motorcycle ECU data. Only real values parsed from an OBD-II BLE adapter or explicitly mapped characteristics below are displayed.
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {MOTORCYCLE_METRICS.map((m) => {
            const Icon = m.icon;
            const live = motoLiveValues[m.key];
            return (
              <div key={m.key} className={`rounded-xl border p-4 flex flex-col justify-between ${bgCard}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-medium ${textMuted}`}>{m.label}</span>
                  <Icon className={`w-4 h-4 ${live ? 'text-cyan-400' : textMuted}`} />
                </div>
                <div className="my-3">
                  {live ? (
                    <div className="text-2xl font-mono font-bold text-cyan-400">
                      {live.value} <span className="text-xs font-normal text-slate-400">{m.unit}</span>
                    </div>
                  ) : (
                    <div className={`text-xs font-mono ${textMuted}`}>Not Exposed by Device</div>
                  )}
                </div>
                <div className={`text-[10px] font-mono ${textMuted}`}>
                  {live ? formatTimeMs(live.updatedAt) : 'Awaiting real telemetry'}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Custom Byte Mapper */}
          <div className={`rounded-xl border p-5 space-y-4 ${bgCard}`}>
            <h3 className="!text-sm !font-semibold !m-0">Extensible Custom Protocol Byte Mapper</h3>
            <form onSubmit={handleAddMapping} className="grid grid-cols-2 gap-2.5 text-xs">
              <select value={newMotoMap.metricKey} onChange={(e) => setNewMotoMap((p) => ({ ...p, metricKey: e.target.value }))} className={`rounded-lg border px-2.5 py-2 outline-none ${inputClass}`}>
                {MOTORCYCLE_METRICS.map((m) => <option key={m.key} value={m.key}>{m.label}</option>)}
              </select>
              <select value={newMotoMap.charUuid} onChange={(e) => setNewMotoMap((p) => ({ ...p, charUuid: e.target.value }))} className={`rounded-lg border px-2.5 py-2 outline-none ${inputClass}`}>
                <option value="">-- Characteristic --</option>
                {allCharacteristics.map((c) => <option key={c.uuid} value={c.uuid}>{c.name} ({c.uuid.slice(0, 8)}…)</option>)}
              </select>
              <input type="number" min={0} value={newMotoMap.byteOffset} onChange={(e) => setNewMotoMap((p) => ({ ...p, byteOffset: Number(e.target.value) }))} placeholder="Byte Offset" className={`rounded-lg border px-2.5 py-2 outline-none ${inputClass}`} />
              <select value={newMotoMap.dataType} onChange={(e) => setNewMotoMap((p) => ({ ...p, dataType: e.target.value }))} className={`rounded-lg border px-2.5 py-2 outline-none ${inputClass}`}>
                <option value="uint8">Uint8</option><option value="int8">Int8</option><option value="uint16">Uint16</option><option value="int16">Int16</option><option value="float32">Float32</option>
              </select>
              <select value={newMotoMap.endianness} onChange={(e) => setNewMotoMap((p) => ({ ...p, endianness: e.target.value }))} className={`rounded-lg border px-2.5 py-2 outline-none ${inputClass}`}>
                <option value="BE">Big Endian</option><option value="LE">Little Endian</option>
              </select>
              <input type="number" step="any" value={newMotoMap.scale} onChange={(e) => setNewMotoMap((p) => ({ ...p, scale: e.target.value }))} placeholder="Multiplier" className={`rounded-lg border px-2.5 py-2 outline-none ${inputClass}`} />
              <input type="number" step="any" value={newMotoMap.valueOffset} onChange={(e) => setNewMotoMap((p) => ({ ...p, valueOffset: e.target.value }))} placeholder="Offset" className={`rounded-lg border px-2.5 py-2 outline-none ${inputClass}`} />
              <button type="submit" disabled={!newMotoMap.charUuid} className="rounded-lg bg-cyan-500 text-slate-950 font-semibold py-2 disabled:opacity-40">Bind Rule</button>
            </form>
            {motoMappings.map((m) => (
              <div key={m.id} className={`flex items-center justify-between p-2 rounded border text-xs font-mono ${bgSubtle}`}>
                <span>{m.metricKey} ← {m.charUuid.slice(0, 8)}… [{m.dataType} {m.endianness} @{m.byteOffset}] ×{m.scale} +{m.valueOffset}</span>
                <button onClick={() => setMotoMappings((p) => p.filter((x) => x.id !== m.id))} className="text-rose-400"><X className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>

          {/* OBD-II / UART Console */}
          <div className={`rounded-xl border p-5 space-y-4 ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Terminal className="w-4 h-4 text-cyan-400" /><h3 className="!text-sm !font-semibold !m-0">ELM327 / OBD-II BLE Console</h3></div>
              <span className={`text-xs ${motorcycleCapabilities.hasObdBridge ? 'text-emerald-400' : textMuted}`}>
                {motorcycleCapabilities.hasObdBridge ? 'OBD/UART Bridge Ready' : 'No OBD/UART Bridge'}
              </span>
            </div>
            <select value={obdTargetChar} onChange={(e) => setObdTargetChar(e.target.value)} className={`w-full text-xs rounded-lg border px-3 py-2 outline-none ${inputClass}`}>
              <option value="">-- Select Writable Characteristic --</option>
              {allCharacteristics.filter((c) => c.properties.write || c.properties.writeWithoutResponse).map((c) => (
                <option key={c.uuid} value={c.uuid}>{c.name} ({c.uuid})</option>
              ))}
            </select>
            <div className="flex flex-wrap gap-1.5">
              {[
                { cmd: 'ATZ', label: 'ATZ Reset' },
                { cmd: '010C', label: '010C RPM' },
                { cmd: '010D', label: '010D Speed' },
                { cmd: '0105', label: '0105 Temp' },
                { cmd: 'ATRV', label: 'ATRV Volts' },
              ].map((q) => (
                <button
                  key={q.cmd}
                  onClick={() => sendObd(q.cmd)}
                  disabled={connectionStatus !== 'connected' || (!obdTargetChar && !motorcycleCapabilities.uartWritable.length)}
                  className={`px-2.5 py-1 rounded border text-xs font-mono disabled:opacity-40 ${bgSubtle}`}
                >
                  {q.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={obdCommand} onChange={(e) => setObdCommand(e.target.value)} placeholder="ATZ, 010C, 010D..." className={`flex-1 text-xs font-mono rounded-lg border px-3 py-2 outline-none ${inputClass}`} />
              <button
                onClick={() => sendObd(obdCommand)}
                disabled={connectionStatus !== 'connected' || (!obdTargetChar && !motorcycleCapabilities.uartWritable.length)}
                className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-xs disabled:opacity-40"
              >
                Send
              </button>
            </div>
            {obdConsoleLog.length > 0 && (
              <div className="space-y-1 max-h-32 overflow-y-auto font-mono text-xs">
                {obdConsoleLog.map((row) => (
                  <div key={row.id} className={`p-1.5 rounded border ${bgSubtle}`}>
                    <span className={row.dir === 'TX' ? 'text-cyan-400 mr-2' : 'text-emerald-400 mr-2'}>{row.dir}</span>
                    <span>{row.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderDataHistory = () => {
    const q = historySearch.trim().toLowerCase();
    const filtered = historyPackets.filter((p) => !q || p.charName.toLowerCase().includes(q) || p.charUuid.includes(q) || p.hex.toLowerCase().includes(q));
    return (
      <div className="space-y-5">
        <div className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${bgCard}`}>
          <input
            type="text"
            value={historySearch}
            onChange={(e) => setHistorySearch(e.target.value)}
            placeholder="Search IndexedDB history..."
            className={`flex-1 min-w-[200px] text-xs rounded-lg border px-3 py-2 outline-none ${inputClass}`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => exportJSON(filtered)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${bgSubtle}`}><Download className="w-3.5 h-3.5" /> JSON</button>
            <button onClick={() => exportCSV(filtered)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${bgSubtle}`}><Download className="w-3.5 h-3.5" /> CSV</button>
            <button onClick={exportLogsTxt} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${bgSubtle}`}><Download className="w-3.5 h-3.5" /> Diagnostic Log</button>
            {!confirmClearHistory ? (
              <button onClick={() => setConfirmClearHistory(true)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-400 text-xs"><Trash2 className="w-3.5 h-3.5" /> Clear</button>
            ) : (
              <button
                onClick={async () => {
                  await idbClearPackets();
                  setHistoryPackets([]);
                  setConfirmClearHistory(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-medium"
              >
                Confirm Clear
              </button>
            )}
          </div>
        </div>

        <div className={`rounded-xl border overflow-hidden ${bgCard}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className={`border-b ${isDark ? 'border-slate-800 bg-[#0D1424]' : 'border-slate-200 bg-slate-100'}`}>
                  <th className="p-3 font-semibold">Timestamp</th>
                  <th className="p-3 font-semibold">Device</th>
                  <th className="p-3 font-semibold">Characteristic</th>
                  <th className="p-3 font-semibold">HEX</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 font-mono">
                {filtered.length === 0 ? (
                  <tr><td colSpan={4} className={`p-8 text-center font-sans ${textMuted}`}>No packets stored in IndexedDB yet.</td></tr>
                ) : (
                  filtered.slice(0, 150).map((p) => (
                    <tr key={p.id}>
                      <td className={`p-3 whitespace-nowrap ${textMuted}`}>{new Date(p.timestamp).toLocaleString()}</td>
                      <td className="p-3 font-sans">{p.deviceName}</td>
                      <td className="p-3 font-sans">{p.charName}</td>
                      <td className="p-3 text-cyan-400 max-w-xs truncate">{p.hex}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderSettings = () => (
    <div className={`rounded-xl border p-6 max-w-2xl space-y-5 ${bgCard}`}>
      <h2 className="!text-base !font-semibold !m-0">Application &amp; GATT Queue Settings</h2>
      <div className="space-y-5 text-sm">
        <div className="flex items-center justify-between">
          <div><div className="font-medium">Theme</div><div className={`text-xs ${textMuted}`}>Dark or Light dashboard</div></div>
          <button onClick={() => setSettings((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }))} className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs ${bgSubtle}`}>
            {isDark ? <Moon className="w-4 h-4 text-cyan-400" /> : <Sun className="w-4 h-4 text-amber-500" />} {isDark ? 'Dark' : 'Light'}
          </button>
        </div>

        <div>
          <div className="font-medium mb-2">Connection Behavior Mode</div>
          <select
            value={settings.connectionMode}
            onChange={(e) => setSettings((p) => ({ ...p, connectionMode: e.target.value }))}
            className={`w-full text-xs rounded-lg border px-3 py-2 outline-none ${inputClass}`}
          >
            {CONNECTION_MODES.map((m) => (
              <option key={m.id} value={m.id}>{m.label} — {m.desc}</option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="font-medium">GATT Queue Delay</span>
            <span className="text-xs font-mono text-cyan-400">{settings.gattPacingMs} ms</span>
          </div>
          <input
            type="range"
            min={50}
            max={300}
            step={10}
            value={settings.gattPacingMs}
            onChange={(e) => setSettings((p) => ({ ...p, gattPacingMs: Number(e.target.value) }))}
            className="w-full accent-cyan-500"
          />
          <div className={`text-xs ${textMuted}`}>Delay between serialized GATT calls (50–300ms; default 100ms for Windows stability).</div>
        </div>

        <label className="flex items-center justify-between cursor-pointer">
          <div><div className="font-medium">Auto-Reconnect (Default OFF)</div><div className={`text-xs ${textMuted}`}>Max 2 retries with 2s backoff on unexpected disconnect</div></div>
          <input type="checkbox" checked={settings.autoReconnect} onChange={(e) => setSettings((p) => ({ ...p, autoReconnect: e.target.checked }))} className="accent-cyan-500 w-4 h-4" />
        </label>

        <div className="pt-4 border-t border-slate-800/60 flex flex-wrap gap-2">
          <button
            onClick={() => {
              localStorage.removeItem('ble_dashboard_settings_v3');
              localStorage.removeItem('ble_custom_services_v3');
              localStorage.removeItem('ble_moto_mappings_v3');
              setSettings(DEFAULT_SETTINGS);
              setCustomServices([]);
              setMotoMappings([]);
            }}
            className="px-3 py-2 rounded-lg border border-amber-500/30 text-amber-400 text-xs"
          >
            Reset Saved Preferences
          </button>
          <button
            onClick={async () => {
              await idbClearPackets();
              setHistoryPackets([]);
            }}
            className="px-3 py-2 rounded-lg border border-rose-500/30 text-rose-400 text-xs"
          >
            Clear IndexedDB History
          </button>
        </div>
      </div>
    </div>
  );

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'dashboard': return renderDashboard();
      case 'devices': return renderDevices();
      case 'services': return renderServicesExplorer();
      case 'live': return renderLiveData();
      case 'inspector': return renderRawDataInspector();
      case 'motorcycle': return renderMotorcycleMode();
      case 'history': return renderDataHistory();
      case 'settings': return renderSettings();
      default: return renderDashboard();
    }
  };

  return (
    <div className={`w-full min-h-screen text-left flex ${bgMain} transition-colors duration-200`}>
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/60 z-30 lg:hidden" />}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 flex flex-col border-r transition-all duration-200 ${isDark ? 'bg-[#0C1220] border-slate-800/90' : 'bg-white border-slate-200'} ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} ${sidebarCollapsed ? 'lg:w-20' : 'w-64'}`}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800/60">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 shrink-0"><Bluetooth className="w-5 h-5" /></div>
            {!sidebarCollapsed && (
              <div className="truncate">
                <div className="text-sm font-bold tracking-tight">BLE Telemetry</div>
                <div className={`text-[10px] font-mono ${textMuted}`}>Web Bluetooth GATT</div>
              </div>
            )}
          </div>
          <button onClick={() => setSidebarCollapsed((c) => !c)} className={`hidden lg:block p-1.5 rounded-lg ${textMuted} hover:text-cyan-400`}><Menu className="w-4 h-4" /></button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition ${
                  active ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : `${textMuted} hover:bg-slate-800/40 border border-transparent`
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </div>
                {!sidebarCollapsed && item.badge ? (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/20 text-cyan-300">{item.badge}</span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {!sidebarCollapsed && (
          <div className="p-3 border-t border-slate-800/60 text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            <span>IndexedDB Active</span>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className={`h-16 border-b px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-20 backdrop-blur ${isDark ? 'bg-[#090D16]/90 border-slate-800/90' : 'bg-white/90 border-slate-200'}`}>
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg border border-slate-700/50"><Menu className="w-4 h-4" /></button>
            <h1 className="!text-base sm:!text-lg !font-semibold !leading-tight !m-0 truncate">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
            {statusBadge()}
          </div>

          <div className="flex items-center gap-2">
            {connectionStatus === 'connected' ? (
              <button onClick={handleDisconnect} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30 text-xs font-medium">
                <BluetoothOff className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Disconnect</span>
              </button>
            ) : (
              <button
                onClick={() => handleConnect()}
                disabled={connectionStatus === 'connecting' || connectionStatus === 'discovering'}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs disabled:opacity-50"
              >
                <Bluetooth className="w-3.5 h-3.5" /> <span>Connect Bluetooth Device</span>
              </button>
            )}
            <button onClick={() => setSettings((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }))} className={`p-2 rounded-lg border ${bgSubtle}`}>
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={toggleFullscreen} className={`hidden sm:inline-flex p-2 rounded-lg border ${bgSubtle}`}>
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {errorBanner && connectionStatus !== 'connected' && (
          <div className="mx-4 sm:mx-6 mt-4 p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-between gap-3 text-xs text-rose-300">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorBanner}</span>
            </div>
            <button onClick={() => setErrorBanner(null)} className="text-rose-400 hover:text-rose-200"><X className="w-4 h-4" /></button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">{renderActiveSection()}</main>
      </div>
    </div>
  );
}