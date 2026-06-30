import React, { useState, useMemo, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useAuth, useUser, SignInButton } from '@clerk/clerk-react';

// ============================================================
// DATA INVENTORI ASAL
// ============================================================
const INITIAL_ITEMS = [
  // --- KUMPULAN: GIRN PGO ---
  { id: 1, name: 'HANDHELD STP 9038 | 3228359 | 8PR701433G864CE', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 2, name: 'HANDHELD STP 9038 | 3228384 | 8PR701433G863ZZ', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 3, name: 'HANDHELD STP 9038 | 3228518 | 8PR701433G863MD', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 4, name: 'HANDHELD STP 9038 | 3229891 | 8PR701433G863RV', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 5, name: 'HANDHELD STP 9038 | 3231838 | 8PR701433G8641N', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 6, name: 'HANDHELD STP 9038 | 3231840 | 8PR701433G863JY', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 7, name: 'HANDHELD STP 9038 | 3231851 | 8PR701433G86421', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 8, name: 'HANDHELD STP 9038 | 3232679 | 8PR701432G86397', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 9, name: 'HANDHELD STP 9038 | 3232946 | 8PR701432G8639T', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 10, name: 'HANDHELD STP 9038 | 3233016 | 8PR701433G864EL', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 11, name: 'HANDHELD STP 9038 | 3233179 | 8PR701433G864UV', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 12, name: 'HANDHELD STP 9038 | 3233530 | 8PR701432G863C2', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 13, name: 'HANDHELD STP 9038 | 3233537 | 8PR701433G863O5', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 14, name: 'HANDHELD STP 9038 | 3235465 | 1PR701436G8E9CW', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 15, name: 'HANDHELD STP 9038 | 3235608 | 8PR701433G864QS', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 16, name: 'HANDHELD STP 9038 | 3235644 | 8PR701433G864OC', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 17, name: 'HANDHELD STP 9038 | 3235993 | 8PRC01638G8035E', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 18, name: 'HANDHELD STP 9038 | 3235994 | 8PRC01622G8C1O1', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 19, name: 'HANDHELD STP 9038 | 3235997 | 8PRC01622G8C1T9', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 20, name: 'HANDHELD STP 9038 | 3235998 | 8PRC01638G803ID', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 21, name: 'HANDHELD SRH 3500 | 3230734 | 2PN400808G0K5J0', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 22, name: 'HANDHELD SRH 3500 | 3230750 | 2PN400805G0J4KF', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 23, name: 'HANDHELD SRH 3500 | 3230872 | 2PN400811G0L647', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 24, name: 'HANDHELD SRH 3500 | 3230883 | 2PN400805G0J6YJ', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 25, name: 'HANDHELD SRH 3500 | 3230926 | 2PN400812G0L8HW', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 26, name: 'HANDHELD SRH 3500 | 3230985 | 2PN300750G0H6WX', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 27, name: 'HANDHELD SRH 3500 | 3231100 | 2PN400804G0J0KK', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 28, name: 'HANDHELD SRH 3500 | 3231219 | 2PN300804G0I91Y', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 29, name: 'HANDHELD SRH 3500 | 3234163 | 3PN600837G0D7J9', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 30, name: 'HANDHELD SRH 3500 | 3234164 | 3PN600837G0D7KB', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 31, name: 'DESKTOP SRG 3500 | 3230781 | 2PN200803G2I6IK', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 32, name: 'DESKTOP SRG 3500 | 3230782 | 2PN200812G2M0Y3', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 33, name: 'DESKTOP SRG 3500 | 3231036 | 2PN200807G2K27O', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 34, name: 'DESKTOP SRG 3500 | 3234094 | 2PN100723G3B1HR', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 35, name: 'DESKTOP SRG 3500 | 3236345 | 2PN200808G2K5OV', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 36, name: 'DESKTOP SRG 3500 | 3236386 | 2PN200807G2K16V', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 37, name: 'DESKTOP SRG 3500 | 3236391 | 2PN200820G2N5KN', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 38, name: 'VEHICULAR SRG 3500 UTILITI | 3229047 | 2PN200806G2J81R', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 39, name: 'VEHICULAR SRG 3500 UTILITI | 3231157 | 2PN200805G2J6G5', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 40, name: 'VEHICULAR SRG 3500 JENTERA | 3231157 | 2PN200831G2P2XD', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 41, name: 'VEHICULAR SRG 3500 UTILITI | 3233802 | 2PN600906G2U728', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 42, name: 'VEHICULAR SRG 3500 UTILITI | 3234306 | 2PN600905G2U48S', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 43, name: 'HYTERA STM - SM | 3234324 | 2290201545', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 44, name: 'HYTERA STM - SM | 3234328 | 2290201571', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 45, name: 'HYTERA PTC680 - DM | 3234977 | 3234358 | 23920A1658', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 46, name: 'HYTERA PTC680 - DM | 3235059 | 3234356 | 23920A1659', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 47, name: 'HYTERA PTC680 - DM | 3235122 | 3234448 | 23920A1661', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 48, name: 'HYTERA PTC680 - DM | 3235523 | 3234447 | 23920A1670', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 49, name: 'HYTERA PTC680 - DM | 3235542 | 3234449 | 23920A1671', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 50, name: 'HYTERA PTC680 - DM | 3235572 | 3234450 | 23920A1672', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 51, name: 'HYTERA PTC680 - DM | 3235625 | 3234442 | 23920A1673', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 52, name: 'HYTERA PTC680 - DM | 3235074 | 3234445 | 23920A1660', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 53, name: 'BRIEFCASE (LAMA) | 3233933 | 2PN200829G2P0FK', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 54, name: 'BRIEFCASE (LAMA) | 3233934 | 2PN200830G2P26P', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 55, name: 'X CHARGER - 24 SLOT SRH | 2SM110808E80007', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  { id: 56, name: 'X CHARGER - 12 SLOT STP | 2SM001623F70029', category: 'Komunikasi', status: 'Belum disemak', checked: false },
  // --- KUMPULAN: KOMPUTER PGO ---
  { id: 57, name: 'WS. 3 CPU VERTION X2710G SERIES D22E1 UDVY3SM01S342055', category: 'Komputer', status: 'Belum disemak', checked: false },
  { id: 58, name: 'WS. 1 CPU VERTION X2710G SERIES D22E1 UDVY3SM01S342028', category: 'Komputer', status: 'Belum disemak', checked: false },
  { id: 59, name: 'WS. 4 CPU VERTION X2710G SERIES D22E1 UDVY3SM01S342022', category: 'Komputer', status: 'Belum disemak', checked: false },
  { id: 60, name: 'WS. PGO CPU VERTION X2720G_W UDR1NSM08A543041', category: 'Komputer', status: 'Belum disemak', checked: false },
  { id: 61, name: 'PRINTER STATION CPU VERTION X2710G SERIES D22E1 UDVY3SM01S342019', category: 'Komputer', status: 'Belum disemak', checked: false },
  { id: 62, name: 'WS. T. HAIROL CPU VERTION X2720G_W UDR1NSM08A543023', category: 'Komputer', status: 'Belum disemak', checked: false },
  { id: 63, name: 'WS. T. ZAMRI CPU VERTION X2720G_W UDR1NSM08A543002', category: 'Komputer', status: 'Belum disemak', checked: false },
  { id: 64, name: 'WS. T. MURTAZA CPU VERTION X2720G_WUDR1NSM08A543024', category: 'Komputer', status: 'Belum disemak', checked: false },
  // --- KUMPULAN: BARANG ELEKTRIK ---
  { id: 65, name: 'AIRCOND YORK 1.5 HP (NO.1)', category: 'Elektrik', status: 'Belum disemak', checked: false },
  { id: 66, name: 'AIRCOND YORK 2.0 HP (NO.2)', category: 'Elektrik', status: 'Belum disemak', checked: false },
  { id: 67, name: 'AIRCOND YORK 1.5 HP (NO.3)', category: 'Elektrik', status: 'Belum disemak', checked: false },
  // --- KUMPULAN: MULTIMEDIA ---
  { id: 68, name: 'PGO-PANASONIC TV 5O INCH + MOUNT (NO.1)', category: 'Multimedia', status: 'Belum disemak', checked: false },
  { id: 69, name: 'PGO-PANASONIC TV 50 INCH + MOUNT (NO.2)', category: 'Multimedia', status: 'Belum disemak', checked: false },
  { id: 70, name: 'PGO-SMART TV LG 55 INCH + MOVING STAND', category: 'Multimedia', status: 'Belum disemak', checked: false },
  // --- KUMPULAN: NG999 ---
  { id: 71, name: 'NG999-WS.1-CPU-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 72, name: 'NG999-WS.1-MONITOR-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 73, name: 'NG999-WS.1-MONITOR-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 74, name: 'NG999-WS.1-KEYBOARD-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 75, name: 'NG999-WS.1-MOUSE-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 76, name: 'NG999-WS.1-SPEAKER-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 77, name: 'NG999-WS.1-UPS-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 78, name: 'NG999-WS.2-CPU-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 79, name: 'NG999-WS.2-MONITOR-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 80, name: 'NG999-WS.2-MONITOR-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 81, name: 'NG999-WS.2-KEYBOARD-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 82, name: 'NG999-WS.2-MOUSE-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 83, name: 'NG999-WS.2-SPEAKER-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 84, name: 'NG999-WS.2-UPS-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 85, name: 'NG999-WS.3-CPU-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 86, name: 'NG999-WS.3-MONITOR-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 87, name: 'NG999-WS.3-MONITOR-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 88, name: 'NG999-WS.3-KEYBOARD-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 89, name: 'NG999-WS.3-MOUSE-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 90, name: 'NG999-WS.3-SPEAKER-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 91, name: 'NG999-WS.3-UPS-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 92, name: 'NG999-WS.4-CPU-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 93, name: 'NG999-WS.4-MONITOR-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 94, name: 'NG999-WS.4-MONITOR-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 95, name: 'NG999-WS.4-KEYBOARD-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 96, name: 'NG999-WS.4-MOUSE-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 97, name: 'NG999-WS.4-SPEAKER-', category: 'NG999', status: 'Belum disemak', checked: false },
  { id: 98, name: 'NG999-WS.4-UPS-', category: 'NG999', status: 'Belum disemak', checked: false },
  // --- KUMPULAN: SPKA ---
  { id: 99, name: 'SPKA-CPU ', category: 'SPKA', status: 'Belum disemak', checked: false },
  { id: 100, name: 'SPKA-MONITOR 1', category: 'SPKA', status: 'Belum disemak', checked: false },
  { id: 101, name: 'SPKA-MONITOR 2', category: 'SPKA', status: 'Belum disemak', checked: false },
  { id: 102, name: 'SPKA-UPS', category: 'SPKA', status: 'Belum disemak', checked: false },
  { id: 103, name: 'SPKA-MODEM NOKIA WIFI', category: 'SPKA', status: 'Belum disemak', checked: false },
  { id: 104, name: 'SPKA-HP PRINTER', category: 'SPKA', status: 'Belum disemak', checked: false },
  { id: 105, name: 'SPKA-TABLE GAMING TT RACING', category: 'SPKA', status: 'Belum disemak', checked: false },
  { id: 106, name: 'SPKA-CHAIR GAMING TTRACING', category: 'SPKA', status: 'Belum disemak', checked: false },
  { id: 107, name: 'SPKA-SMART TV SAMSUNG 55 INCH ', category: 'SPKA', status: 'Belum disemak', checked: false },
  // --- KUMPULAN: MBJB ---
  { id: 108, name: 'MBJB-SAMSUNG TABLET S10 (PEN+KEYBOARD) - FULLSET(WITHOUT CHARGER)', category: 'MBJB', status: 'Belum disemak', checked: false },
  // --- KUMPULAN: I-ALERT ---
  { id: 109, name: 'I-ALERT-XXXXXXXXX', category: 'i-Alert', status: 'Belum disemak', checked: false },
  { id: 110, name: 'I-ALERT-XXXXXXXXX', category: 'i-Alert', status: 'Belum disemak', checked: false },
  { id: 111, name: 'I-ALERT-XXXXXXXXX', category: 'i-Alert', status: 'Belum disemak', checked: false },
  { id: 112, name: 'I-ALERT-XXXXXXXXX', category: 'i-Alert', status: 'Belum disemak', checked: false },
  // --- KUMPULAN: GCAD ---
  { id: 113, name: 'GCAD-XXXXXXXXX', category: 'GCAD', status: 'Belum disemak', checked: false },
  { id: 114, name: 'GCAD-XXXXXXXXX', category: 'GCAD', status: 'Belum disemak', checked: false },
  { id: 115, name: 'GCAD-XXXXXXXXX', category: 'GCAD', status: 'Belum disemak', checked: false },
  { id: 116, name: 'GCAD-XXXXXXXXX', category: 'GCAD', status: 'Belum disemak', checked: false },
];

// ============================================================
// SENARAI PENGGUNA
// ============================================================
const USERS = [
  { ic: 'ADMIN ACESS', password: 'PGOADMIN123', name: 'ADMIN ACESS', email: 'PGOADMIN123' },
  { ic: 'ADMIN ACESS', password: 'Q', name: 'ADMIN ACESS', email: 'Q' },
  { ic: '21201', password: 'pgo21201', name: 'JEVINSON', email: 'jevinsonjustin0711@gmail.com' },
  { ic: '17647', password: 'pgo17647', name: 'MOHAMAD AIDIL', email: 'mohdaidil1993@gmail.com' },
  { ic: '21447', password: 'pgo21447', name: 'MOHD SHAFRIE', email: 'mohdshafriehussien@gmail.com' },
  { ic: '14870', password: 'pgo14870', name: 'MURTAZA KHATIBIN', email: 'murtaza.bomba@gmail.com' },
  { ic: '18724', password: 'pgo18724', name: 'MALIK', email: 'maliquer95@gmail.com' },
  { ic: '16873', password: 'pgo16873', name: 'MOHD FAKHRUL', email: 'fakhrulpie@gmail.com' },
  { ic: '20291', password: 'pgo20291', name: 'WINNIE KASING', email: 'winnie.kasing@bomba.gov.my' },
  { ic: '17957', password: 'pgo17957', name: 'KHAIRUL AFIFI', email: 'khairulafifi8206@gmail.com' },
  { ic: '20905', password: 'pgo20905', name: 'MOHAMMAD SYHILIH', email: 'skyfruit92@gmail.com' },
  { ic: '21332', password: 'pgo21332', name: 'REXNOLD JIKIN', email: 'jikinrexnold@gmail.com' },
  { ic: '17400', password: 'pgo17400', name: 'ROBERT ANAK BARAU', email: 'robertbarau944@gmail.com' },
  { ic: '20450', password: 'pgo20450', name: 'BEONNIE ONIE', email: 'bbeonnie0607@gmail.com' },
  { ic: '14809', password: 'pgo14809', name: 'NARESH KUMAR', email: 'resh5481@gmail.com' },
  { ic: '18109', password: 'pgo18109', name: 'HAMIZAH', email: 'hamizahhartono@gmail.com' },
  { ic: '14866', password: 'pgo14866', name: 'MUHAMAD ZAMRI', email: 'zamri.jb01@yahoo.com' },
  { ic: '18128', password: 'pgo18128', name: 'SALWA', email: 'salwaali7711@gmail.com' },
  { ic: '17988', password: 'pgo17988', name: 'MOHAMAD ROZAIMI', email: 'rozaimiwahab93@gmail.com' },
  { ic: '18678', password: 'pgo18678', name: 'SAHRIN', email: 'sahrin539688@gmail.com' },
  { ic: '9702', password: 'pgo9702', name: 'HAIROL ANUAR', email: 'hairol.anuar@bomba.gov.my' },
];

// ============================================================
// KOMPONEN UTAMA
// ============================================================
export default function App() {
  // ========== CLERK HOOKS ==========
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();

  // ========== LOGIN MANUAL STATE ==========
  const [isManualLoggedIn, setIsManualLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [namaPetugas, setNamaPetugas] = useState('');

  // ========== DEV MODE (CTRL + D) ==========
  const [devMode, setDevMode] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setDevMode(true);
        setIsManualLoggedIn(true);
        setNamaPetugas('DV. MODE');
        setLoginError('');
        console.log('Shortcut Berjaya! Mod Developer Diaktifkan.');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    const userFound = USERS.find(
      (u) => u.ic === username && u.password === password
    );

    if (userFound) {
      setIsManualLoggedIn(true);
      setNamaPetugas(userFound.name);
      setLoginError('');

      const waktuSemasa = new Date().toLocaleString('ms-MY', {
        timeZone: 'Asia/Kuala_Lumpur',
      });

      const emailGoogleClerk = user ? user.primaryEmailAddress.emailAddress : '';

      const dataLog = {
        nama: userFound.name,
        noBadan: username,
        emailGoogle: emailGoogleClerk,
        waktuMasuk: waktuSemasa,
      };

      const GOOGLE_SHEET_URL =
        'https://script.google.com/macros/s/AKfycbzgeJ93zk25hvu_8VCLGgo8Bkg-ALZD1ymzYWlZMf8Ji_ZC--3DlmBZlEBGJg59zW1F/exec';

      try {
        await fetch(GOOGLE_SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify(dataLog),
        });
        console.log('Data log berjaya dihantar ke Google Sheets!');
      } catch (error) {
        console.error('Gagal hantar log ke Google Sheets:', error);
      }
    } else {
      setLoginError('Maaf! Kata laluan salah, Sila turun 10');
    }
  };

  // ========== INVENTORI STATE ==========
  const [items, setItems] = useState(() => {
    const localData = localStorage.getItem('inventori_items');
    if (localData) return JSON.parse(localData);
    return INITIAL_ITEMS.map((item) => ({ ...item, status: 'Belum Disemak', checked: false }));
  });

  useEffect(() => {
    localStorage.setItem('inventori_items', JSON.stringify(items));
  }, [items]);

  const [staffName, setStaffName] = useState('');
  const [statusAset, setStatusAset] = useState('');
  const [secondStaffName, setSecondStaffName] = useState('');

  const [records, setRecords] = useState(() => {
    const dataTersimpan = localStorage.getItem('sejarah_records_tempatan');
    return dataTersimpan ? JSON.parse(dataTersimpan) : [];
  });

  const [selectedRecordId, setSelectedRecordId] = useState('semasa');
  const [activeShift, setActiveShift] = useState('A');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');

  const [itemImages, setItemImages] = useState(() => {
    const dataTersimpan = localStorage.getItem('inventori_gambar_items');
    return dataTersimpan ? JSON.parse(dataTersimpan) : {};
  });

  const [itemLocations, setItemLocations] = useState({});
  const [itemPurposes, setItemPurposes] = useState({});
  const [itemCaptions, setItemCaptions] = useState({});
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Elektronik');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [activeTab, setActiveTab] = useState('syif');
  const [showReminder, setShowReminder] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [showScanner, setShowScanner] = useState(false);

  // ========== CLOCK ==========
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('ms-MY', { hour12: false });
      setCurrentTime(timeString);
    };
    updateClock();
    const timerId = setInterval(updateClock, 1000);
    return () => clearInterval(timerId);
  }, []);

  // ========== QR SCANNER ==========
  useEffect(() => {
    let scanner = null;
    if (showScanner && selectedRecordId === 'semasa' && typeof Html5QrcodeScanner !== 'undefined') {
      scanner = new Html5QrcodeScanner('reader', { fps: 15, qrbox: { width: 250, height: 250 } }, false);
      scanner.render(
        (decodedText) => {
          let rawText = decodedText.trim();
          let keyword = rawText;
          if (rawText.includes('http://') || rawText.includes('https://')) {
            const parts = rawText.split('/');
            keyword = parts[parts.length - 1] || parts[parts.length - 2];
          }
          if (window.isQrProcessing) return;
          window.isQrProcessing = true;
          setTimeout(() => { window.isQrProcessing = false; }, 3000);

          let finalStatus = 'Belum Disemak';
          const itemIndex = items.findIndex((item) => {
            if (!item || !item.name) return false;
            const itemNameLower = item.name.toLowerCase().trim();
            const keywordLower = keyword.toLowerCase().trim();
            const rawTextLower = rawText.toLowerCase().trim();
            if (keywordLower === 'zsnk3acn' && (itemNameLower.includes('ws. 3') || itemNameLower.includes('342055'))) return true;
            return itemNameLower === rawTextLower || itemNameLower.includes(keywordLower) || rawTextLower.includes(itemNameLower);
          });

          if (itemIndex !== -1) {
            const matchedItemName = items[itemIndex].name;
            const inputStatus = window.prompt(
              `SISTEM IMBASAN BERJAYA!\n\nItem: ${matchedItemName}\n\nSila taip pilihan status di bawah (Taip 1, 2, 3 atau 4):\n1. BAIK\n2. ROSAK\n3. DIPINJAMKAN\n4. DIPULANGKAN`,
              '1'
            );
            if (inputStatus !== null) {
              if (inputStatus === '1' || inputStatus.toLowerCase() === 'baik') finalStatus = 'Baik';
              else if (inputStatus === '2' || inputStatus.toLowerCase() === 'rosak') finalStatus = 'Rosak';
              else if (inputStatus === '3' || inputStatus.toLowerCase() === 'dipinjamkan') finalStatus = 'Dipinjamkan';
              else if (inputStatus === '4' || inputStatus.toLowerCase() === 'dipulangkan') finalStatus = 'Dipulangkan';
              else { alert("Pilihan tidak sah! Status dikekalkan kepada 'BELUM DISEMAK'."); finalStatus = 'Belum Disemak'; }

              setItems((prev) => {
                const updated = [...prev];
                updated[itemIndex] = { ...updated[itemIndex], checked: true, status: finalStatus };
                localStorage.setItem('bomba_inventori_items', JSON.stringify(updated));
                return updated;
              });
              setTimeout(() => { alert(`✅ REKOD DISIMPAN:\n\nItem: ${matchedItemName}\nStatus: ${finalStatus.toUpperCase()}\n\nJadual telah dikemaskini!`); }, 100);
            }
          } else {
            alert(`❌ RALAT PADANAN:\nSistem gagal mencari item yang sepadan.\n\nIsi QR Semasa: "${decodedText}"`);
          }
          if (scanner) scanner.clear().catch(console.error);
          setShowScanner(false);
        },
        (error) => {}
      );
    }
    return () => { if (scanner) scanner.clear().catch(console.error); };
  }, [showScanner, selectedRecordId, items]);

  useEffect(() => {
    const localItems = localStorage.getItem('bomba_inventori_items');
    if (localItems) setItems(JSON.parse(localItems));
    else setItems(INITIAL_ITEMS);
  }, []);

  // ========== STATISTIK ==========
  const stats = useMemo(() => {
    let currentItems = items;
    if (selectedRecordId !== 'semasa') {
      const found = records.find((r) => r.id === selectedRecordId);
      if (found) currentItems = found.itemsSnapshot;
    }
    const total = currentItems.length;
    const ok = currentItems.filter((i) => i.status === 'Baik').length;
    const rosak = currentItems.filter((i) => i.status === 'Rosak').length;
    const checkedCount = currentItems.filter((i) => i.checked).length;
    return { total, ok, rosak, checkedCount };
  }, [items, records, selectedRecordId]);

  const filteredItems = useMemo(() => {
    let currentItems = items;
    if (selectedRecordId !== 'semasa') {
      const found = records.find((r) => r.id === selectedRecordId);
      if (found) currentItems = found.itemsSnapshot;
    }
    return currentItems.filter((item) => {
      const carian = searchTerm.toLowerCase().trim();
      const nama = (item.name || '').toLowerCase();
      const siri = (item.noSiri || '').toLowerCase();
      const matchSearch = nama.includes(carian) || siri.includes(carian);
      const itemStatus = (item.status || '').toUpperCase().trim();
      const filterStatusUpper = (statusFilter || '').toUpperCase().trim();
      const isSemua = filterStatusUpper === 'SEMUA STATUS' || filterStatusUpper === 'SEMUA';
      const matchStatus = isSemua || itemStatus === filterStatusUpper;
      return (carian === '' || matchSearch) && matchStatus;
    });
  }, [items, records, selectedRecordId, searchTerm, statusFilter]);

  // ========== DRAG AND DROP ==========
  const handleDragStart = (e, index) => {
    if (selectedRecordId !== 'semasa') { e.preventDefault(); return; }
    e.dataTransfer.setData('text/plain', index);
  };
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (selectedRecordId !== 'semasa') return;
    const sourceIndex = e.dataTransfer.getData('text/plain');
    if (sourceIndex === '') return;
    const sourceIdx = parseInt(sourceIndex, 10);
    const sourceItem = filteredItems[sourceIdx];
    const targetItem = filteredItems[targetIndex];
    const realSourceIndex = items.findIndex((item) => item.id === sourceItem.id);
    const realTargetIndex = items.findIndex((item) => item.id === targetItem.id);
    if (realSourceIndex === -1 || realTargetIndex === -1) return;
    const updatedItems = [...items];
    const [removedItem] = updatedItems.splice(realSourceIndex, 1);
    updatedItems.splice(realTargetIndex, 0, removedItem);
    setItems(updatedItems);
    localStorage.setItem('bomba_inventori_items', JSON.stringify(updatedItems));
  };

  const handleToggleCheck = (id) => {
    if (selectedRecordId !== 'semasa') return;
    setItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      );
      localStorage.setItem('bomba_inventori_items', JSON.stringify(updated));
      return updated;
    });
  };

  const handleStatusChange = (id, newStatus) => {
    if (selectedRecordId !== 'semasa') return;
    setItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      );
      localStorage.setItem('bomba_inventori_items', JSON.stringify(updated));
      return updated;
    });
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const newItem = {
      id: `item_${Date.now()}`,
      name: newItemName.trim(),
      category: newItemCategory,
      status: 'Baik',
      checked: false,
    };
    setItems((prev) => {
      const updated = [...prev, newItem];
      localStorage.setItem('bomba_inventori_items', JSON.stringify(updated));
      return updated;
    });
    setNewItemName('');
    alert('🎉 Item baru berjaya ditambah!');
  };

  const handleStartEdit = (id, currentName) => {
    if (selectedRecordId !== 'semasa') return;
    setEditingId(id);
    setEditingName(currentName);
  };

  const handleSaveInlineEdit = (id) => {
    if (!editingName.trim()) return;
    setItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, name: editingName.trim() } : item
      );
      localStorage.setItem('bomba_inventori_items', JSON.stringify(updated));
      return updated;
    });
    setEditingId(null);
  };

  const handleImageUploadWithWatermark = (id, e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const gambarSediaAda = Array.isArray(itemImages[id]) ? itemImages[id] : itemImages[id] ? [itemImages[id]] : [];
    if (gambarSediaAda.length + files.length > 5) {
      alert('Maksimum 5 gambar sahaja boleh dimuat naik!');
      return;
    }
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const timestamp = new Date().toLocaleString('ms-MY');
        setItemImages((prev) => {
          const currentImages = Array.isArray(prev[id]) ? prev[id] : prev[id] ? [prev[id]] : [];
          return { ...prev, [id]: [...currentImages, { failGambar: reader.result, teksWatermark: timestamp }] };
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (itemId, indexPadam) => {
    setItemImages((prev) => {
      const gambarSediaAda = Array.isArray(prev[itemId]) ? prev[itemId] : prev[itemId] ? [prev[itemId]] : [];
      const gambarBaki = gambarSediaAda.filter((_, index) => index !== indexPadam);
      const updated = { ...prev };
      if (gambarBaki.length === 0) delete updated[itemId];
      else updated[itemId] = gambarBaki;
      return updated;
    });
  };

  const handlePadamGambar = (itemId) => {
    setItemImages((prev) => { const updated = { ...prev }; delete updated[itemId]; return updated; });
    setItemCaptions((prev) => { const updated = { ...prev }; delete updated[itemId]; return updated; });
    setItemLocations((prev) => { const updated = { ...prev }; delete updated[itemId]; return updated; });
  };

  const handleCaptionChange = (itemId, text) => {
    setItemCaptions((prev) => ({ ...prev, [itemId]: text }));
  };

  const handleSaveDaily = async () => {
    if (!namaPetugas) { alert('⚠️ Sila log masuk dahulu sebelum menyimpan data!'); return; }
    const checkedItemsOnly = items.filter((item) => item.checked);
    const needsSecondName = checkedItemsOnly.some((item) => item.status === 'Dipinjamkan' || item.status === 'Dipulangkan');
    if (needsSecondName && (!secondStaffName || !secondStaffName.trim())) {
      alert('⚠️ Sila isi NAMA PEGAWAI PEMINJAM/PEMULANG kerana terdapat item berkaitan!');
      return;
    }
    const confirmSave = window.confirm(`Simpan snapshot untuk Syif ${activeShift} oleh ${namaPetugas}?`);
    if (!confirmSave) return;
    alert('Sedang menyimpan data ke Google Sheet, sila tunggu...');

    const payload = {
      jenisAktiviti: 'SIMPAN_SEMACAN_DAN_GAMBAR',
      date: new Date().toISOString(),
      shift: activeShift,
      staff: namaPetugas,
      userId: username,
      password: password,
      items: checkedItemsOnly.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category || '-',
        status: item.status,
        peminjam: item.status === 'Dipinjamkan' ? secondStaffName : '',
        pemulang: item.status === 'Dipulangkan' ? secondStaffName : '',
        checked: item.checked,
        captionGambar: itemCaptions[item.id] || '',
        gambar: itemImages[item.id] ? JSON.stringify(Array.isArray(itemImages[item.id]) ? itemImages[item.id].map((img) => typeof img === 'object' ? img.failGambar : img) : [itemImages[item.id]]) : '',
        lokasiLuar: itemLocations[item.id] || '-',
        urusanTujuan: itemPurposes[item.id] || '-',
      })),
    };

    try {
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwR4gqf08VUNnX46gEqdgWGRel5WCoKT7v8Q3UqxMQqJxi5m7X2mag50zepZyESh5iqAA/exec';
      await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload) });
      alert('✅ Data berjaya disalurkan terus ke Google Sheet!');
      const newRecord = { id: `rec_${Date.now()}`, date: payload.date, shift: payload.shift, itemsSnapshot: [...items] };
      const updatedRecords = [newRecord, ...records];
      setRecords(updatedRecords);
      localStorage.setItem('sejarah_records_tempatan', JSON.stringify(updatedRecords));
    } catch (error) {
      console.error('Ralat simpan ke Google Sheet:', error);
      alert('❌ Gagal menyambung atau menghantar data ke Google Sheet.');
    }
  };

  const handleResetData = () => {
    const confirmReset = window.confirm('Tekan OK untuk set semula semua semakan. Semua tanda tick akan dikosongkan dan status kembali ke Belum Disemak.');
    if (!confirmReset) return;
    const cleanItems = items.map((item) => ({ ...item, status: 'Belum Disemak', checked: false }));
    setItems(cleanItems);
    localStorage.setItem('bomba_inventori_items', JSON.stringify(cleanItems));
    setItemImages({});
    setItemCaptions({});
    setSelectedRecordId('semasa');
    alert('Terbaik!! Semua tanda tick telah dikosongkan dan status kembali kepada BELUM DISEMAK!');
  };

  const handleExportToExcel = () => {
    let currentItems = items;
    let label = 'DATA_SEMASA';
    if (selectedRecordId !== 'semasa') {
      const found = records.find((r) => r.id === selectedRecordId);
      if (found) { currentItems = found.itemsSnapshot; label = `SYIF_${found.shift}_${found.date.replace(/\//g, '-')}`; }
    }
    let csvContent = 'data:text/csv;charset=utf-8,Bil,Nama Peralatan,Kategori,Status,Semakan\n';
    currentItems.forEach((item, index) => {
      const safeName = item.name.replace(/,/g, ' ');
      csvContent += `${index + 1},${safeName},${item.category},${item.status},${item.checked ? 'SUDAH' : 'BELUM'}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Inventori_${label}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteRecord = (id) => {
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
    localStorage.setItem('sejarah_records_tempatan', JSON.stringify(updated));
    setSelectedRecordId('semasa');
  };

  // ============================================================
  // RENDER
  // ============================================================
  if (!isLoaded && !devMode) {
    return <div style={styles.loginContainer}><p>Memuatkan sistem...</p></div>;
  }

  if (devMode || isManualLoggedIn) {
    // APLIKASI UTAMA
    return (
      <div style={{ ...styles.bannerHeader, padding: '10px 20px' }}>
        <div style={styles.banner}>
          <img src="/logo unit komunikasi.png" alt="Logo Bomba Johor" style={{ height: '130px', width: 'auto', marginRight: '00px', objectFit: 'contain' }} />
          <h1 style={{ ...styles.bannerTitle, fontFamily: 'Arial black, sans-serif', fontWeight: 'bold', letterSpacing: '0.1px', fontSize: '15px' }}>
            SISTEM SENARAI SEMAK PENGUJIAN DAN PERALATAN/KELENGKAPAN PEJABAT(PGO JOHOR)
          </h1>
          <p style={{ ...styles.bannerSub, fontFamily: 'Arial, sans-serif', fontWeight: 'narrow', letterSpacing: '0px', fontSize: '9px', height: '12PX' }}>P01 - POS 1.2 MANUAL OPERASI</p>
        </div>

        {/* TABS */}
        <div style={styles.tabContainerGrid}>
          <button onClick={() => setActiveTab('syif')} style={{ ...styles.tabBtn, backgroundColor: activeTab === 'syif' ? '#1e3a8a' : '#e2e8f0', color: activeTab === 'syif' ? '#ffffff' : '#334155' }}>📋 SYIF &amp; STATISTIK</button>
          <button onClick={() => { setActiveTab('senarai'); setShowReminder(true); }} style={{ ...styles.tabBtn, backgroundColor: activeTab === 'senarai' ? '#1e3a8a' : '#e2e8f0', color: activeTab === 'senarai' ? '#ffffff' : '#334155', fontFamily: 'arial' }}>🔍 SENARAI SEMAK PERALATAN</button>
        </div>

        {activeTab === 'senarai' && (
          <div style={{ display: 'flex', gap: '12px', marginBottom: '15px', justifyContent: 'center', width: '100%', marginTop: '40px' }}>
            <button type="button" onClick={handleSaveDaily} style={{ flex: 1, maxWidth: '200px', height: '40px', backgroundColor: '#1e3a8a', color: '#ffffff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '10px', alignItems: 'center', justifyContent: 'center' }}>💾 SIMPAN DATA</button>
            <button onClick={handleResetData} style={{ flex: 1, maxWidth: '200px', height: '40px', backgroundColor: '#FF0000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: '10px', fontFamily: 'calibri', fontWeight: 'bold', color: '#ffffff' }}>🔄 RESET PAPARAN</span></button>
          </div>
        )}

        {/* SYIF & STATISTIK */}
        {activeTab === 'syif' && (
          <div style={styles.sectionCard}>
            <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <label style={{ display: 'block', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '8px', textAlign: 'center', fontFamily: 'Arial' }}>👤 NAMA PETUGAS / PEGAWAI SEMAKAN:</label>
              <input type="text" value={namaPetugas} readOnly disabled style={{ textAlign: 'center', width: '100%', padding: '12px', borderRadius: '6px', border: '2px solid #cbd5e1', fontSize: '16px', boxSizing: 'border-box', outline: 'none', backgroundColor: '#f0f0f0' }} />
              {items.some((item) => item.checked && (item.status === 'Dipinjamkan' || item.status === 'Dipulangkan')) && (
                <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '2px solid #cbd5e1' }}>
                  <label style={{ display: 'block', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '8px', textAlign: 'center', fontFamily: 'Arial' }}>👤 NAMA PEGAWAI PEMINJAM/PEMULANG:</label>
                  <input type="text" placeholder="Taip Nama Penuh Pegawai Peminjam/Pemulang..." value={secondStaffName} onChange={(e) => setSecondStaffName(e.target.value)} style={{ textAlign: 'center', width: '100%', padding: '12px', borderRadius: '6px', border: '2px solid #cbd5e1', fontSize: '16px', boxSizing: 'border-box', outline: 'none' }} />
                </div>
              )}
            </div>

            <div style={styles.gridTwoColumn}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                <div style={styles.digitalClockBox}>
                  <div style={styles.ledTime}>{currentTime || '00:00:00'}</div>
                  <div style={styles.ledDate}><span>{new Date().toLocaleDateString('ms-MY', { day: '2-digit', month: '2-digit', year: 'numeric' })}</span></div>
                </div>
                <div style={{ width: '100%', maxWidth: '350px', marginBottom: '25px', textAlign: 'center' }}>
                  {selectedRecordId === 'semasa' ? (
                    <>
                      <button onClick={() => setShowScanner(!showScanner)} style={{ width: '100%', padding: '12px', backgroundColor: showScanner ? '#dc2626' : '#1e3a8a', color: '#ffffff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>{showScanner ? '❌ Tutup Kamera Imbasan' : '📷 Buka Pengimbas Kod QR'}</button>
                      {showScanner && <div id="reader" style={{ marginTop: '15px', width: '100%', borderRadius: '8px', overflow: 'hidden', border: '1px solid #cbd5e1', backgroundColor: '#fff' }}></div>}
                    </>
                  ) : (
                    <div style={{ padding: '10px', backgroundColor: '#f1f5f9', borderRadius: '6px', fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>🔒 Imbasan Ditutup (Mod Paparan Sejarah)</div>
                  )}
                </div>

                <label style={{ ...styles.labelBlock, textAlign: 'center', width: '100%', fontFamily: 'arial' }}>🟢 PILIH SYIF BERTUGAS SEKARANG:</label>
                <div style={{ display: 'flex', gap: '12px', marginTop: '5px', width: '100%', justifyContent: 'center' }}>
                  {['A', 'B', 'C'].map((shift) => (
                    <button key={shift} onClick={() => selectedRecordId === 'semasa' && setActiveShift(shift)} style={{ ...styles.shiftBtn, flex: 1, textAlign: 'center', backgroundColor: activeShift === shift ? '#2563eb' : '#f1f5f9', color: activeShift === shift ? '#fff' : '#334155', opacity: selectedRecordId === 'semasa' ? 1 : 0.6 }}>SYIF {shift}</button>
                  ))}
                </div>
                <small style={{ color: '#dc2626', display: 'block', marginTop: '6px', fontWeight: 'bold', textAlign: 'center', width: '100%', fontSize: '10px', fontfamily: 'arial' }}>⚠️ PASTIKAN SYIF YANG DIPILIH ADALAH BETUL (IKUT SYIF KERJA ANDA)</small>
              </div>

              <div>
                <label style={styles.labelBlock}>📁 SEJARAH REKOD TERSIMPAN SEBELUM KEMASKINI DATA:</label>
                <div style={{ display: 'flex', gap: '8px', marginTop: '5px' }}>
                  <select value={selectedRecordId} onChange={(e) => setSelectedRecordId(e.target.value)} style={styles.selectInput}>
                    <option value="semasa">-- Data Semasa (Boleh Edit) --</option>
                    {records.map((rec) => <option key={rec.id} value={rec.id}>Syif {rec.shift} · {rec.date} ({rec.itemsSnapshot.length} item)</option>)}
                  </select>
                  {selectedRecordId !== 'semasa' && <button onClick={() => handleDeleteRecord(selectedRecordId)} style={styles.dangerBtnSmall}>🗑️</button>}
                </div>
                {selectedRecordId !== 'semasa' && <div style={styles.readOnlyBadge}>👁️ MOD PAPARAN SAHAJA (Rekod Sejarah)</div>}
              </div>
            </div>

            <div style={{ ...styles.actionRow, marginTop: '20px' }}>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                {selectedRecordId === 'semasa' && <button onClick={handleSaveDaily} style={{ ...styles.primaryBtn, width: '300px', height: '40px', backgroundColor: '#1d4499' }}><span style={{ fontSize: '12px', color: '#ffffff', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>💾SIMPAN DATA (SPREADSHEET)</span></button>}
                <button onClick={handleExportToExcel} style={{ ...styles.primaryBtn, width: '300px', height: '40px', backgroundColor: '#10A84B' }}><span style={{ fontSize: '12px', color: '#ffffff', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>📊EKSPORT EXCEL (CSV)</span></button>
                {selectedRecordId === 'semasa' && <button onClick={handleResetData} style={{ ...styles.primaryBtn, width: '300px', height: '40px', backgroundColor: '#FF0000' }}><span style={{ fontSize: '12px', fontfamily: 'calibri', fontWeight: 'bold', color: '#ffffff' }}>🔄RESET PAPARAN</span></button>}
              </div>
            </div>

            <div style={styles.statsGrid}>
              <div style={{ ...styles.statCard, fontFamily: 'arial', borderLeft: '10px solid #2563eb', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '300px', height: '60px' }}>
                <div style={styles.statLabel}>Jumlah Peralatan</div>
                <div style={{ ...styles.statValue, color: stats.total > 0 ? '#216AEE' : '#FF0000' }}>{stats.total}</div>
                <div style={styles.statSubText}>{stats.checkedCount} disemak (✓)</div>
              </div>
              <div style={{ ...styles.statCard, fontFamily: 'arial', borderLeft: '10px solid #16a34a', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '300px', height: '60px' }}>
                <div style={styles.statLabel}>Status Baik (OK)</div>
                <div style={{ ...styles.statValue, color: '#16a34a' }}>{stats.ok}</div>
                <div style={styles.statSubText}>Mantap ✌︎㋡</div>
              </div>
              <div style={{ ...styles.statCard, fontFamily: 'arial', borderLeft: '10px solid #dc2626', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '300px', height: '60px' }}>
                <div style={styles.statLabel}>Status Rosak</div>
                <div style={{ ...styles.statValue, color: '#dc2626' }}>{stats.rosak}</div>
                <div style={styles.statSubText}>perlu dibaiki (🔧)</div>
              </div>
            </div>
          </div>
        )}

        {/* SENARAI SEMAK */}
        {activeTab === 'senarai' && (
          <div style={styles.sectionCard}>
            <div style={{ ...styles.gridTwoColumn, marginBottom: '15px' }}>
              <input type="text" placeholder="🔍 Cari nama stesen kerja..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={styles.searchInput} />
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={styles.filterSelect}>
                <option value="SEMUA STATUS">SEMUA STATUS</option>
                <option value="BELUM DISEMAK">BELUM DISEMAK</option>
                <option value="BAIK">BAIK</option>
                <option value="ROSAK">ROSAK</option>
                <option value="DIPINJAMKAN">DIPINJAMKAN</option>
                <option value="DIPULANGKAN">DIPULANGKAN</option>
                <option value="TIADA">TIADA</option>
              </select>
            </div>

            <div style={{ ...styles.tableContainer, overflowX: 'auto' }}>
              <table style={{ ...styles.table, minWidth: '150px', tableLayout: 'fixed', fontFamily: 'arial' }}>
                <thead>
                  <tr>
                    <th style={{ ...styles.th, width: '30px', fontSize: '12px', textAlign: 'center' }}>Semak</th>
                    <th style={{ ...styles.th, width: '60px', fontSize: '12px', textAlign: 'center' }}>Nama Peralatan &amp; No Siri</th>
                    <th style={{ ...styles.th, width: '70px', fontSize: '12px', textAlign: 'center' }}>Kategori</th>
                    <th style={{ ...styles.th, width: '40px', padding: '20px', fontSize: '12px', textAlign: 'CENTER' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.length === 0 ? (
                    <tr><td colSpan={4} style={{ ...styles.td, textAlign: 'center', padding: '20px', color: '#64748b' }}>Tiada sebarang peralatan ditemui.</td></tr>
                  ) : (
                    filteredItems.map((item, index) => (
                      <tr key={item.id} draggable={selectedRecordId === 'semasa'} onDragStart={(e) => handleDragStart(e, index)} onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, index)} style={{ borderBottom: '2px solid #e2e8f0', backgroundColor: item.checked ? '#f8fafc' : '#ffffff', width: '100%' }}>
                        <td style={{ ...styles.td, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', height: '46px' }}>
                          {selectedRecordId === 'semasa' && <span style={{ color: '#94a3b8', fontSize: '20px' }}>☰</span>}
                          <input type="checkbox" style={{ width: '20px', height: '20px', cursor: 'pointer' }} checked={item.checked || false} onChange={(e) => { handleToggleCheck(item.id); }} />
                        </td>
                        <td style={styles.td}>
                          {editingId === item.id ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '3px' }}>
                              <div style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '4px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
                                <img src={typeof itemImages[item.id] === 'object' ? itemImages[item.id].failGambar : itemImages[item.id]} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                {typeof itemImages[item.id] === 'object' && itemImages[item.id].teksWatermark && (
                                  <div style={{ position: 'absolute', bottom: '2px', left: '2px', right: '2px', backgroundColor: 'rgba(0, 0, 0, 0.6)', color: 'yellow', fontSize: '8px', fontWeight: 'bold', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', padding: '1px 0' }}>{itemImages[item.id].teksWatermark}</div>
                                )}
                              </div>
                              <button onClick={() => handleRemoveImage(item.id)} style={{ backgroundColor: '#dc2626', color: '#fff', border: 'none', padding: '2px 5px', borderRadius: '4px', fontSize: '10px', cursor: 'pointer' }}>Padam</button>
                            </div>
                          ) : (
                            <div style={{ cursor: selectedRecordId === 'semasa' ? 'pointer' : 'default', color: '#1e293b', wordBreak: 'break-word' }}>{item.name}</div>
                          )}
                        </td>
                        <td style={styles.td}><span style={styles.categoryBadge}>{item.category}</span></td>
                        <td style={{ ...styles.td, textAlign: 'center', verticalAlign: 'middle' }}>
                          {selectedRecordId === 'semasa' ? (
                            <>
                              <select value={item.status} onChange={(e) => handleStatusChange(item.id, e.target.value)} style={{ ...styles.statusSelect, width: '103px', fontSize: '10px', fontWeight: 'bold', marginTop: '5px', marginLeft: 'auto', marginRight: 'auto', textAlign: 'left', borderRadius: '1PX', backgroundColor: item.status === 'Baik' ? '#dcfce7' : item.status === 'Dipinjamkan' ? '#fef9c3' : item.status === 'Dipulangkan' ? '#dbeafe' : '#fee2e2', color: item.status === 'Baik' ? '#15803d' : item.status === 'Dipinjamkan' ? '#a16207' : item.status === 'Dipulangkan' ? '#1d4ed8' : '#b91c1c' }}>
                                <option value="Belum Disemak">🔴 BELUM DISEMAK</option>
                                <option value="Baik">🟢 BAIK</option>
                                <option value="Rosak">🔧 ROSAK</option>
                                <option value="Dipinjamkan">🟡 DIPINJAMKAN</option>
                                <option value="Dipulangkan">🔵 DIPULANGKAN</option>
                                <option value="Tiada">⬤ TIADA</option>
                              </select>
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                <label htmlFor={`muat-naik-gambar-${item.id}`} style={{ padding: '5px 10px', width: '82px', backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', fontSize: '10px', fontWeight: 'bold', marginTop: '5px', textAlign: 'left', marginLeft: 'auto', marginRight: 'auto' }}><span>+ GAMBAR</span></label>
                                <input id={`muat-naik-gambar-${item.id}`} type="file" accept="image/*" multiple onClick={(e) => { e.target.value = null; }} onChange={(e) => handleImageUploadWithWatermark(item.id, e)} style={{ display: 'none' }} />
                                {itemImages[item.id] && (Array.isArray(itemImages[item.id]) ? itemImages[item.id] : [itemImages[item.id]]).length > 0 && (
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '5px', width: '100%', alignItems: 'center' }}>
                                    {(Array.isArray(itemImages[item.id]) ? itemImages[item.id] : [itemImages[item.id]]).map((imgObj, idx) => (
                                      <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', width: '145px' }}>
                                        <img src={typeof imgObj === 'object' ? imgObj.failGambar : imgObj} alt={`Preview ${idx + 1}`} style={{ width: '45px', height: '45px', borderRadius: '4px', objectFit: 'cover', border: '1px solid #cbd5e1' }} />
                                        <button onClick={() => handleRemoveImage(item.id, idx)} style={{ backgroundColor: '#dc2626', color: '#fff', border: 'none', padding: '4px 6px', borderRadius: '4px', fontSize: '10px', cursor: 'pointer', fontWeight: 'bold' }}>Padam</button>
                                      </div>
                                    ))}
                                    <input type="text" placeholder="Caption gambar" value={itemCaptions[item.id] || ''} onChange={(e) => handleCaptionChange(item.id, e.target.value)} style={{ padding: '6px', fontSize: '11px', height: '45px', width: '90%', border: '1px solid #cbd5e1', borderRadius: '10px' }} />
                                  </div>
                                )}
                              </div>
                              {(item.status === 'Dipinjamkan' || item.status === 'Dipulangkan') && (
                                <div style={{ marginTop: '5px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                  <select value={itemLocations[item.id] || ''} onChange={(e) => { const pilihan = e.target.value; if (pilihan === 'NEGERI LAIN / LUAR JOHOR') { const catatanNegeri = prompt('Sila masukkan nama negeri / lokasi luar Johor:'); if (catatanNegeri && catatanNegeri.trim() !== '') setItemLocations((prev) => ({ ...prev, [item.id]: `LUAR JOHOR (${catatanNegeri.toUpperCase()})` })); else setItemLocations((prev) => ({ ...prev, [item.id]: pilihan })); } else setItemLocations((prev) => ({ ...prev, [item.id]: pilihan })); }} style={{ width: '103px', height: '20px', fontSize: '10px', fontWeight: 'narrow', marginLeft: 'auto', marginRight: 'auto', textAlign: 'left', borderRadius: '3px' }}>
                                    <option value="">-- Pilih balai/bhg/negeri lain --</option>
                                    <option value="BHG PENGURUSAN">BHG PENGURUSAN</option>
                                    <option value="BHG PENYIASATAN">BHG PENYIASATAN</option>
                                    <option value="BHG KEJUTERAAN">BHG KEJUTERAAN</option>
                                    <option value="BHG LATIHAN">BHG LATIHAN</option>
                                    <option value="BHG OPERASI">BHG OPERASI</option>
                                    <option value="BHG KESELAMATAN KEBAKARAN">BHG KESELAMATAN KEBAKARAN</option>
                                    <option value="BHG PEMBANGUNAN/PRO">BHG PEMBANGUNAN/PRO</option>
                                    <option value="CAWANGAN ICT">CAWANGAN ICT</option>
                                    <option value="PEJABAT ZON 1">PEJABAT ZON 1</option>
                                    <option value="PEJABAT ZON 2">PEJABAT ZON 2</option>
                                    <option value="PEJABAT ZON 3">PEJABAT ZON 3</option>
                                    <option value="PEJABAT ZON 4">PEJABAT ZON 4</option>
                                    <option value="BBP LARKIN">BBP LARKIN</option>
                                    <option value="BBP PASIR GUDANG">BBP PASIR GUDANG</option>
                                    <option value="BBP JOHOR JAYA">BBP JOHOR JAYA</option>
                                    <option value="BBP SKUDAI">BBP SKUDAI</option>
                                    <option value="BBP ISKANDAR PUTERI">BBP ISKANDAR PUTERI</option>
                                    <option value="BBP TEBRAU">BBP TEBRAU</option>
                                    <option value="BBP PEKAN NENAS">BBP PEKAN NENAS</option>
                                    <option value="BBP PONTIAN">BBP PONTIAN</option>
                                    <option value="BBP PONTIAN BARU">BBP PONTIAN BARU</option>
                                    <option value="BBP KULAI">BBP KULAI</option>
                                    <option value="BBP BANDAR BARU KULAI">BBP BANDAR BARU KULAI</option>
                                    <option value="BBP KEMPAS">BBP KEMPAS</option>
                                    <option value="BBP FIRE POST BENUT">BBP FIRE POST BENUT</option>
                                    <option value="BBP KOTA TINGGI">BBP KOTA TINGGI</option>
                                    <option value="BBP SUNGAI RENGIT">BBP SUNGAI RENGIT</option>
                                    <option value="BBP BANDAR PENAWAR">BBP BANDAR PENAWAR</option>
                                    <option value="BBP MERSING">BBP MERSING</option>
                                    <option value="BBP ENDAU">BBP ENDAU</option>
                                    <option value="BBP SEBANA COVE">BBP SEBANA COVE</option>
                                    <option value="BBP PUNGGAI">BBP PUNGGAI</option>
                                    <option value="BBP BANDAR TENGGARA">BBP BANDAR TENGGARA</option>
                                    <option value="BBP PENGGARAM">BBP PENGGARAM</option>
                                    <option value="BBP KLUANG">BBP KLUANG</option>
                                    <option value="BBP BATU PAHAT">BBP BATU PAHAT</option>
                                    <option value="BBP RENGIT">BBP RENGIT</option>
                                    <option value="BBP RENGGAM">BBP RENGGAM</option>
                                    <option value="BBP YONG PENG">BBP YONG PENG</option>
                                    <option value="BBP AYER HITAM">BBP AYER HITAM</option>
                                    <option value="BBP FIRE POST PARIT SULONG">BBP FIRE POST PARIT SULONG</option>
                                    <option value="BBP MUAR">BBP MUAR</option>
                                    <option value="BBP BANDAR BARU SEGAMAT">BBP BANDAR BARU SEGAMAT</option>
                                    <option value="BBP SEGAMAT">BBP SEGAMAT</option>
                                    <option value="BBP LABIS">BBP LABIS</option>
                                    <option value="BBP BUKIT GAMBIR">BUKIT GAMBIR</option>
                                    <option value="BBP TANGKAK">BBP TANGKAK</option>
                                    <option value="BBP PAGOH">BBP PAGOH</option>
                                    <option value="NEGERI LAIN / LUAR JOHOR">NEGERI LAIN / LUAR JOHOR</option>
                                  </select>
                                  <input type="text" placeholder={item.status === 'Dipinjamkan' ? 'Urusan/Tujuan Pinjam...' : 'Urusan/Sebab Pulang...'} value={itemPurposes[item.id] || ''} onChange={(e) => setItemPurposes((prev) => ({ ...prev, [item.id]: e.target.value }))} style={{ width: '103px', height: '20px', fontSize: '10px', fontWeight: 'bold', marginLeft: 'auto', marginRight: 'auto', textAlign: 'center', borderRadius: '3px' }} />
                                </div>
                              )}
                            </>
                          ) : (
                            <span style={{ padding: '3px 8px', borderRadius: '4px', backgroundColor: item.status === 'Baik' ? '#dcfce7' : '#fee2e2', color: item.status === 'Baik' ? '#16a34a' : '#dc2626', fontWeight: 'bold', fontSize: '11px' }}>{item.status}</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FLOATING BUTTONS */}
        <a id="accessibility-spreadsheet-btn" data-edge="right" style={{ position: 'fixed', top: '300px', right: '0px', backgroundColor: 'rgba(33, 115, 70, 0.75)', color: '#ffffff', padding: '12px 16px', borderRadius: '25px 0 0 25px', boxShadow: '-2px 4px 12px rgba(0,0,0,0.15)', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', zIndex: 9999, display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(255, 255, 255, 0.6)', fontFamily: 'system-ui, sans-serif', touchAction: 'none', userSelect: 'none' }} onClick={() => window.open('https://docs.google.com/spreadsheets/d/e/2PACX-1vT_HERE_IS_YOUR_SHEET_ID/pubhtml?gid=0&single=true&widget=true&headers=false', '_blank')}>
  📊 Live Checklist
</a>

        <div id="accessibility-admin-btn" onClick={() => document.getElementById('custom-admin-modal-overlay').style.display = 'flex'} style={{ position: 'fixed', top: '350px', right: '0px', backgroundColor: 'rgba(220, 38, 38, 0.75)', color: '#ffffff', padding: '12px 16px', borderRadius: '25px 0 0 25px', boxShadow: '-2px 4px 12px rgba(0,0,0,0.15)', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', zIndex: 9999, display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(255, 255, 255, 0.6)', fontFamily: 'system-ui, sans-serif', touchAction: 'none', userSelect: 'none' }} data-edge="right">📞 Admin</div>

        <div id="custom-admin-modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'none', justifyContent: 'center', alignItems: 'center', zIndex: 10000, fontFamily: 'system-ui, sans-serif', padding: '16px', boxSizing: 'border-box' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', maxWidth: '430px', width: '100%', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', boxSizing: 'border-box', maxHeight: '85vh', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ margin: '0 0 15px 0', color: '#dc2626', textAlign: 'center', fontSize: '16px', fontWeight: 'bold' }}>🚨 MAKLUMAT SOKONGAN SISTEM INVENTORI PGO JOHOR 🚨</h3>
            <div style={{ fontSize: '13px', color: '#334155', lineHeight: '1.6', marginBottom: '20px' }}>
              <p style={{ margin: '0 0 10px 0' }}><strong>1. MASALAH SISTEM / BUG:</strong><br /> Sila tangkap layar (screenshot) ralat, isi borang 'Pilihan A' dan sila maklum segera kepada Admin.</p>
              <p style={{ margin: '0 0 15px 0' }}><strong>2. PENAMBAHAN/PENGURANGAN DATA:</strong><br /> Sediakan dokumen berkaitan sebelum mengisi borang 'Pilihan B' dan sila maklum segera kepada Admin.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
              <button onClick={(e) => { e.stopPropagation(); window.open('https://docs.google.com/forms/d/e/1FAIpQLSf6QheB-5zBpwuYPPPx3fSfOV4oZ3OjrYLD0BiwWBvGIOyszg/viewform?usp=pp_url&entry.243985671=Pilihan+A:+Laporan+Masalah+Sistem+/+Bug', '_blank'); }} style={{ background: 'none', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#334155' }}><div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '2px solid #64748b' }}></div><strong>Pilihan A:</strong> Laporan Masalah Sistem / Bug</button>
              <button onClick={(e) => { e.stopPropagation(); window.open('https://docs.google.com/forms/d/e/1FAIpQLSf6QheB-5zBpwuYPPPx3fSfOV4oZ3OjrYLD0BiwWBvGIOyszg/viewform?usp=pp_url&entry.243985671=Pilihan+B:+Permohonan+Tambah+Peralatan+Baharu', '_blank'); }} style={{ background: 'none', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#334155' }}><div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '2px solid #64748b' }}></div><strong>Pilihan B:</strong> Permohonan Tambah Peralatan Baharu</button>
              <hr style={{ border: 0, borderTop: '1px dashed #cbd5e1', margin: '15px 0' }} />
              <p style={{ margin: 0, textAlign: 'center', fontWeight: 'bold', color: '#1e3a8a' }}>📞 HUBUNGI ADMIN MELALUI WHATSAPP:</p>
              <button onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/60145061463?text=${encodeURIComponent('Assalamualaikum, saya ada masalah/keperluan dalam Sistem Inventori PGO Johor.')}`, '_blank'); }} style={{ padding: '10px', backgroundColor: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' }}>🟢 WhatsApp PB Aidil</button>
              <button onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/60174903106?text=${encodeURIComponent('Selamat Sejahtera, saya ada masalah/keperluan dalam Sistem Inventori PGO Johor.')}`, '_blank'); }} style={{ padding: '10px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' }}>🔵 WhatsApp PB Jevinson</button>
              <button onClick={(e) => { e.stopPropagation(); document.getElementById('custom-admin-modal-overlay').style.display = 'none'; }} style={{ padding: '10px', backgroundColor: '#64748b', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer', marginTop: '5px' }}>⚪ Tutup Panduan</button>
            </div>
          </div>
        </div>

        {showReminder && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: '95%' }}>
            <div style={{ background: '#121212', padding: '30px', borderRadius: '12px', maxWidth: '500px', width: '90%', textAlign: 'center', boxShadow: '0 4px 25px rgba(0,0,0,0.5)', border: '2px solid #F72800', boxSizing: 'border-box' }}>
              <h2 style={{ color: '#FFFFFF', margin: '0 0 15px 0', fontSize: '22px', fontFamily: 'arial', fontWeight: 'bold' }}>⚠️ PERHATIAN ⚠️</h2>
              <p style={{ color: '#FFFFFF', fontSize: '16px', marginBottom: '25px', lineHeight: '1.5', fontFamily: 'arial' }}>JANGAN LUPA SIMPAN DATA SELEPAS MEMBUAT SEMAKAN MANUAL.</p>
              <button onClick={() => setShowReminder(false)} style={{ display: 'block', margin: '0 auto', background: 'transparent', border: '1px solid #F72800', color: '#FFFFFF', padding: '10px 30px', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', transition: '0.2s', textAlign: 'center' }} onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'} onMouseOut={(e) => e.target.style.background = 'transparent'}>FAHAM BOS</button>
            </div>
          </div>
        )}

        <div style={{ textAlign: 'center', padding: '20px 0 10px 0', marginTop: '12px', fontSize: '11px', fontFamily: 'Arial, sans-serif', color: '#666666', fontWeight: 'narrow', letterSpacing: '0.5px', userSelect: 'none', opacity: 0.6 }}>
          <img src="logo unit komunikasi.png" alt="Logo" style={{ width: '30px', height: '18px', verticalAlign: 'middle', display: 'inline-block', objectFit: 'contain' }} />
          <span style={{ display: 'inline-block', verticalAlign: 'middle', lineHeight: '1' }}>© 2026 BRAVO PGO | Hak Cipta Terpelihara</span>
        </div>
      </div>
    );
  }

  // SKRIN LOGIN CLERK (GOOGLE)
  if (!isSignedIn) {
    return (
      <div style={styles.loginContainer}>
        <div style={styles.loginBox}>
          <img src="logo unit komunikasi.png" alt="Logo" style={{ width: '77px', marginBottom: '1px', marginTop: '21px' }} />
          <h2 style={{ marginBottom: '12px', margin: '0.1px', fontSize: '20px', marginTop: '21px' }}>SISTEM SENARAI SEMAK</h2>
          <h3 style={{ marginBottom: '20px', marginTop: '1px', fontSize: '9px', letterSpacing: '1.1px' }}>PUSAT GERAKAN OPERASI JOHOR</h3>
          <div style={{ width: '100%', textAlign: 'center', marginTop: '20px' }}>
            <SignInButton mode="modal">
              <button style={{ width: '100%', padding: '12px', backgroundColor: '#4285F4', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="white"><path d="M17.64 9.2c0-.63-.06-1.25-.16-1.84H9v3.47h4.84c-.21 1.12-.84 2.07-1.79 2.7l2.78 2.16c1.63-1.5 2.57-3.71 2.57-6.49z"/><path d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.78-2.16c-.77.52-1.76.83-2.78.83-2.34 0-4.32-1.58-5.03-3.71L1.54 13.1C3.02 16.03 6.06 18 9 18z"/><path d="M3.97 10.78c-.18-.54-.28-1.11-.28-1.7s.1-1.16.28-1.7L1.54 5.3C.95 6.48.61 7.82.61 9c0 1.18.34 2.52.93 3.7l2.43-1.92z"/><path d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59C13.46.86 11.42 0 9 0 6.06 0 3.02 1.97 1.54 4.9l2.43 1.92c.71-2.13 2.69-3.71 5.03-3.71z"/></svg>
                Log Masuk Dengan Google
              </button>
            </SignInButton>
          </div>
          <p style={{ fontSize: '8px', color: '#888', marginTop: '25px' }}>© 2026 BRAVO PGO | Hak Cipta Terpelihara</p>
        </div>
      </div>
    );
  }

  // SKRIN LOGIN MANUAL (SELEPAS CLERK)
  return (
    <div style={styles.loginContainer}>
      <div style={styles.loginBox}>
        <img src="logo unit komunikasi.png" alt="Logo" style={{ width: '77px', marginBottom: '1px', marginTop: '21px' }} />
        <h2 style={{ marginBottom: '12px', margin: '0.1px', fontSize: '20px', marginTop: '21px' }}>SISTEM SENARAI SEMAK</h2>
        <h3 style={{ marginBottom: '20px', marginTop: '1px', fontSize: '9px', letterSpacing: '1.1px' }}>PUSAT GERAKAN OPERASI JOHOR</h3>
        <p style={{ fontSize: '12px', color: '#1e3a8a', fontWeight: 'bold', margin: '10px 0' }}>✓ Log Masuk Google: {user ? user.primaryEmailAddress.emailAddress : ''}</p>
        <form onSubmit={handleLogin} style={{ width: '100%', marginTop: '10px' }}>
          <input type="text" placeholder="No. Badan" style={styles.input} value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input type="password" placeholder="Kata Kunci" style={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} required />
          {loginError && <p style={{ color: 'red', fontWeight: 'bold', fontSize: '9px', marginBottom: '10px' }}>{loginError}</p>}
          <button type="submit" style={styles.loginButton}>Masuk</button>
        </form>
        <p style={{ fontSize: '8px', color: '#888', marginTop: '25px' }}>© 2026 BRAVO PGO | Hak Cipta Terpelihara</p>
      </div>
    </div>
  );
}

// ============================================================
// STYLES
// ============================================================
const styles = {
  loginContainer: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundImage: 'url("https://www.firefighternation.com/wp-content/uploads/2025/01/20241219ifd-fire.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', fontFamily: 'Arial' },
  loginBox: { backgroundColor: '#fff', padding: '12px', borderRadius: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', width: '306px', height: '400px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  input: { width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ccc', borderRadius: '7px', boxSizing: 'border-box' },
  loginButton: { width: '100%', padding: '10px', background: '#4facfe', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' },
  bannerHeader: {},
  banner: { backgroundColor: '#1e3a8a', color: '#fff', padding: '20px', borderRadius: '8px', textAlign: 'center', marginBottom: '15px' },
  bannerTitle: { fontSize: '20px', margin: '0 0 5px 0', fontWeight: 'bold' },
  bannerSub: { fontSize: '13px', margin: 0, opacity: 0.9 },
  tabContainerGrid: { display: 'flex', gap: '6px', marginBottom: '15px' },
  tabBtn: { flex: 1, padding: '12px 6px', fontSize: '13px', fontWeight: 'bold', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  sectionCard: { backgroundColor: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '15px' },
  gridTwoColumn: { display: 'flex', flexDirection: 'column', gap: '15px' },
  labelBlock: { fontSize: '13px', fontWeight: 'bold', color: '#334155' },
  shiftBtn: { padding: '8px 16px', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' },
  selectInput: { flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#fff' },
  dangerBtnSmall: { padding: '8px 12px', backgroundColor: '#dc2626', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  readOnlyBadge: { marginTop: '8px', padding: '6px', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '4px', fontSize: '12px', textAlign: 'center', fontWeight: 'bold' },
  actionRow: { display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' },
  primaryBtn: { padding: '10px 15px', backgroundColor: '#16a34a', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' },
  statsGrid: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '15px', justifyContent: 'center' },
  statCard: { backgroundColor: '#fff', padding: '12px', borderRadius: '6px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' },
  statLabel: { fontSize: '12px', color: '#64748b', fontWeight: 'bold' },
  statValue: { fontSize: '24px', fontWeight: 'bold', color: '#1e293b', margin: '4px 0' },
  statSubText: { fontSize: '11px', color: '#94a3b8' },
  searchInput: { width: '96%', padding: '10px', borderRadius: '4px', border: '1px solid #cbd5e1', margin: '10px auto', fontSize: '14px' },
  filterSelect: { width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontSize: '14px' },
  tableContainer: { marginTop: '10px', border: '1px solid #e2e8f0', borderRadius: '6px' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '13px' },
  th: { backgroundColor: '#f1f5f9', color: '#334155', padding: '10px', fontWeight: 'bold', borderBottom: '2px solid #cbd5e1', textAlign: 'left' },
  td: { padding: '1px', verticalAlign: 'middle', fontSize: '11px', lineHeight: 'auto' },
  categoryBadge: { padding: '3px 8px', borderRadius: '12px', backgroundColor: '#f1f5f9', color: '#475569', fontWeight: 'bold', fontSize: '11px' },
  statusSelect: { padding: '5px 8px', borderRadius: '4px', border: '1px solid #cbd5e1', fontWeight: 'narrow', cursor: 'pointer', fontSize: '12px' },
  digitalClockBox: { borderRadius: '6px', padding: '14px 24px', display: 'inline-block', textAlign: 'center', minWidth: '240px', margin: '15px auto' },
  ledTime: { fontFamily: 'calibri', fontSize: '44px', fontWeight: '600', color: '#ff2222', letterSpacing: '9px' },
  ledDate: { fontFamily: 'Arial', fontSize: '14px', color: '#666666', letterSpacing: '7px', fontWeight: 'narrow', marginTop: '1px', paddingTop: '1px' },
};