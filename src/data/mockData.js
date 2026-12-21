// src/data/mockData.js
// Lấy dữ liệu giá thực từ API VPS (histdatafeed.vps.com.vn)

const TICKERS = [
    "A32","AAA","AAH","AAM","AAS","AAT","AAV","ABB","ABC","ABI","ABR","ABS","ABT","ABW","ACB","ACC","ACE","ACG","ACL","ACM","ACS","ACV","ADC","ADG","ADP","ADS","AFX","AG1","AGF","AGG","AGM","AGP","AGR","AGX","AIC","AIG","ALT","ALV","AMC","AME","AMP","AMS","ANT","ANV","APC","APF","APG","APH","API","APL","APP","APS","ARM","ASG","ASM","ASP","AST","ATA","ATG","ATS","AVC","AVG","BAB","BAF","BAL","BAX","BBC","BBM","BBS","BBT","BCA","BCC","BCE","BCF","BCG","BCM","BCP","BCR","BDG","BDT","BDW","BFC","BGE","BHA","BHC","BHH","BHI","BHK","BHN","BHP","BIC","BID","BIG","BII","BIO","BKC","BKG","BLF","BLI","BLN","BLT","BMC","BMD","BMF","BMG","BMI","BMJ","BMK","BMP","BMS","BMV","BNA","BOT","BPC","BQB","BRC","BRR","BRS","BSA","BSG","BSH","BSI","BSL","BSP","BSQ","BSR","BTB","BTD","BTG","BTH","BTN","BTP","BTS","BTT","BTU","BTV","BTW","BVB","BVG","BVH","BVL","BVN","BVS","BWE","BWS","BXH","C21","C22","C32","C47","C4G","C69","C92","CAD","CAG","CAN","CAP","CAT","CBI","CBS","CC1","CCA","CCC","CCI","CCL","CCM","CCP","CCR","CCT","CCV","CDC","CDH","CDN","CDO","CDP","CDR","CEN","CEO","CET","CFM","CFV","CGV","CH5","CHC","CHP","CHS","CI5","CIA","CID","CIG","CII","CIP","CKA","CKD","CKG","CKV","CLC","CLH","CLL","CLM","CLW","CLX","CMC","CMD","CMF","CMG","CMI","CMM","CMN","CMS","CMT","CMV","CMW","CMX","CNC","CNG","CNN","CNT","COM","CPA","CPC","CPI","CQN","CQT","CRC","CRE","CSC","CSI","CSM","CST","CSV","CT3","CTB","CTD","CTF","CTG","CTI","CTP","CTR","CTS","CTT","CTW","CTX","CVN","CVT","CX8","D11","D2D","DAD","DAE","DAH","DAS","DAT","DBC","DBD","DBT","DC1","DC2","DC4","DCF","DCG","DCL","DCM","DCR","DCS","DCT","DDB","DDG","DDM","DDN","DDV","DFC","DFF","DGC","DGT","DGW","DHA","DHB","DHC","DHD","DHG","DHM","DHN","DHP","DHT","DIC","DID","DIG","DIH","DKG","DL1","DLG","DMC","DMN","DNA","DNC","DND","DNE","DNH","DNM","DNP","DNT","DNW","DOP","DP1","DP3","DPC","DPG","DPH","DPM","DPR","DQC","DRC","DRG","DRH","DRI","DRL","DS3","DSC","DSD","DSE","DSG","DSH","DSN","DST","DTA","DTC","DTD","DTG","DTH","DTI","DTK","DTL","DTP","DTT","DVC","DVG","DVM","DVN","DVP","DVT","DVW","DWC","DWS","DXG","DXP","DXS","DXV","E12","E29","EBS","ECI","ECO","EFI","EIB","EIC","EID","EIN","ELC","EMS","EPC","EVE","EVF","EVG","EVS","F88","FCM","FCN","FCS","FHS","FIC","FID","FIR","FIT","FMC","FOC","FOX","FPT","FRC","FRM","FRT","FSO","FT1","FTM","FTS","G20","G36","GAS","GCB","GCF","GDA","GDT","GDW","GEE","GEG","GEX","GGG","GHC","GIC","GIL","GKM","GLT","GMC","GMD","GMH","GMX","GPC","GSM","GSP","GTA","GTD","GTS","GVR","GVT","H11","HAC","HAD","HAF","HAG","HAH","HAN","HAP","HAR","HAS","HAT","HAV","HAX","HBC","HBD","HBH","HBS","HC3","HCC","HCD","HCM","HD2","HD6","HD8","HDA","HDB","HDC","HDG","HDM","HDP","HDW","HEC","HEJ","HEP","HES","HEV","HFB","HFC","HGM","HHC","HHG","HHP","HHS","HHV","HID","HII","HIO","HJC","HJS","HKB","HKT","HLB","HLC","HLD","HLO","HMC","HMD","HMH","HMR","HMS","HNA","HNB","HND","HNF","HNG","HNI","HNM","HNP","HOM","HOT","HPD","HPG","HPH","HPI","HPP","HPT","HPW","HPX","HQC","HRC","HSG","HSI","HSL","HSM","HSP","HSV","HT1","HTC","HTE","HTG","HTI","HTL","HTM","HTN","HTP","HTT","HTV","HU1","HU3","HU4","HU6","HUB","HUG","HUT","HVA","HVH","HVN","HVT","HVX","HWS","ICC","ICF","ICG","ICI","ICN","ICT","IDC","IDI","IDJ","IDV","IFS","IHK","IJC","ILA","ILB","ILC","ILS","IMP","INC","INN","IPA","ISH","IST","ITC","ITD","ITQ","ITS","IVS","JOS","JVC","KBC","KCB","KDC","KDH","KDM","KGM","KHD","KHG","KHP","KHS","KHW","KIP","KKC","KLB","KMR","KMT","KOS","KSB","KSD","KSF","KSQ","KST","KSV","KTL","KTS","KVC","L10","L12","L14","L18","L40","L43","L45","L61","L62","LAF","LAI","LAS","LBE","LBM","LCG","LCM","LCS","LDG","LDP","LEC","LG9","LGC","LGL","LHC","LHG","LIC","LIG","LIX","LKW","LLM","LM7","LM8","LMC","LMH","LMI","LPB","LPT","LSG","LSS","LTC","LTG","LUT","M10","MA1","MAC","MAS","MBB","MBG","MBS","MBT","MCF","MCG","MCH","MCM","MCO","MCP","MDC","MDF","MDG","MEC","MED","MEL","MFS","MGC","MGG","MGR","MH3","MHC","MIC","MIE","MIG","MKP","MKV","MLS","MML","MNB","MPC","MPT","MQB","MQN","MSB","MSH","MSN","MSR","MST","MTA","MTG","MTH","MTL","MTP","MTS","MVB","MVC","MVN","MWG","MZG","NAB","NAF","NAG","NAP","NAS","NAV","NAW","NBB","NBC","NBE","NBP","NBT","NBW","NCG","NCS","NCT","ND2","NDC","NDN","NDP","NDT","NDX","NED","NET","NFC","NHA","NHH","NHT","NJC","NKG","NLG","NNC","NNT","NO1","NOS","NQN","NRC","NS2","NSC","NSG","NSH","NSL","NST","NT2","NTC","NTH","NTL","NTP","NTT","NTW","NUE","NVB","NVL","NVP","NVT","NXT","OCB","OCH","ODE","OGC","OIL","ONE","ONW","OPC","ORS","PAC","PAN","PAP","PAS","PAT","PBC","PBP","PBT","PC1","PCE","PCF","PCG","PCH","PCT","PDB","PDC","PDN","PDR","PDV","PEG","PEN","PEQ","PET","PFL","PGB","PGC","PGD","PGI","PGN","PGS","PGT","PGV","PHC","PHH","PHN","PHP","PHR","PHS","PIA","PIC","PIT","PIV","PJC","PJS","PJT","PLA","PLC","PLO","PLP","PLX","PMB","PMC","PMG","PMJ","PMP","PMS","PMT","PNC","PND","PNG","PNJ","PNP","PNT","POM","POS","POT","POV","POW","PPC","PPH","PPP","PPS","PPT","PPY","PRC","PRE","PRO","PRT","PSB","PSC","PSD","PSE","PSI","PSL","PSN","PSP","PSW","PTB","PTC","PTD","PTI","PTL","PTM","PTO","PTP","PTS","PTT","PTV","PTX","PV2","PVB","PVC","PVD","PVE","PVG","PVH","PVI","PVL","PVM","PVO","PVP","PVR","PVS","PVT","PVV","PVX","PVY","PWA","PWS","PXA","PXI","PXL","PXM","PXS","PXT","QBS","QCC","QCG","QHD","QHW","QNC","QNP","QNS","QNW","QPH","QSP","QST","QTP","RAL","RBC","RCC","RCD","RCL","REE","RIC","RTB","RYG","S12","S4A","S55","S72","S99","SAB","SAC","SAF","SAM","SAS","SAV","SB1","SBA","SBB","SBD","SBG","SBH","SBL","SBM","SBR","SBS","SBT","SBV","SC5","SCC","SCD","SCG","SCI","SCJ","SCL","SCO","SCR","SCS","SD2","SD3","SD4","SD5","SD6","SD7","SD9","SDA","SDC","SDD","SDK","SDN","SDP","SDT","SDU","SDV","SDY","SEA","SEB","SED","SEP","SFC","SFG","SFI","SFN","SGB","SGC","SGD","SGH","SGI","SGN","SGP","SGR","SGS","SGT","SHA","SHB","SHC","SHE","SHG","SHI","SHN","SHP","SHS","SID","SIG","SII","SIP","SIV","SJ1","SJD","SJE","SJG","SJM","SJS","SKG","SKH","SKN","SKV","SLD","SLS","SMA","SMB","SMC","SMN","SMT","SNC","SNZ","SP2","SPC","SPM","SPV","SQC","SRA","SRB","SRC","SRF","SSB","SSC","SSG","SSH","SSI","SSM","ST8","STB","STC","STG","STH","STK","STP","STT","SVC","SVD","SVG","SVI","SVN","SVT","SWC","SZB","SZC","SZE","SZG","SZL","TA6","TA9","TAL","TAN","TAR","TAW","TBC","TBR","TBX","TCB","TCD","TCH","TCI","TCL","TCM","TCO","TCR","TCT","TCW","TD6","TDB","TDC","TDF","TDG","TDH","TDM","TDP","TDS","TDT","TDW","TED","TEG","TEL","TET","TFC","TGP","TH1","THB","THD","THG","THM","THP","THT","THW","TID","TIE","TIG","TIN","TIP","TIS","TIX","TJC","TKU","TL4","TLD","TLG","TLH","TLI","TLP","TLT","TMB","TMC","TMG","TMP","TMS","TMT","TMW","TMX","TN1","TNB","TNC","TNG","TNH","TNI","TNP","TNS","TNT","TNV","TNW","TOS","TOT","TOW","TPB","TPC","TPP","TPS","TR1","TRA","TRC","TRS","TRV","TS3","TSA","TSB","TSC","TSD","TSJ","TST","TT6","TTA","TTC","TTD","TTE","TTF","TTG","TTH","TTL","TTN","TTT","TUG","TV1","TV2","TV3","TV4","TV6","TVB","TVC","TVD","TVN","TVS","TVT","TW3","TXM","TYA","UCT","UDC","UDJ","UDL","UIC","UNI","UPC","UPH","USC","USD","UXC","V12","V21","VAB","VAF","VAV","VBB","VBC","VBH","VC1","VC2","VC3","VC6","VC7","VC9","VCA","VCB","VCC","VCF","VCG","VCI","VCM","VCP","VCR","VCS","VCW","VCX","VDG","VDL","VDN","VDP","VDS","VDT","VE1","VE2","VE3","VE8","VE9","VEA","VEC","VEF","VES","VET","VFC","VFG","VFR","VFS","VGC","VGG","VGI","VGP","VGR","VGS","VGT","VGV","VHC","VHD","VHE","VHG","VHL","VHM","VIB","VIC","VID","VIE","VIF","VIG","VIH","VIM","VIN","VIP","VIT","VIW","VIX","VJC","VKC","VLA","VLB","VLC","VLF","VLG","VLW","VMC","VMD","VMG","VMK","VMT","VNA","VNB","VNC","VND","VNE","VNF","VNG","VNH","VNI","VNL","VNM","VNP","VNR","VNS","VNT","VNY","VNZ","VOC","VOS","VPA","VPB","VPD","VPG","VPH","VPI","VPL","VPR","VPS","VQC","VRC","VRE","VRG","VSA","VSC","VSE","VSF","VSG","VSH","VSI","VSM","VSN","VST","VTA","VTB","VTC","VTD","VTG","VTH","VTJ","VTK","VTL","VTO","VTP","VTQ","VTR","VTV","VTZ","VUA","VVN","VVS","VW3","VWS","VXB","WCS","WSB","WSS","WTC","X20","XHC","XMC","XMD","XMP","XPH","YBC","YBM","YEG","YTC"
];

function parseVPSData(json) {
    const data = [];
    if (!json || json.s !== 'ok' || !json.t) return data;

    for (let i = 0; i < json.t.length; i++) {
        // Bỏ qua ngày không giao dịch (volume = 0) — nhất quán với scan script
        if (!json.v[i] || json.v[i] === 0) continue;

        // Chuyển unix timestamp (giây) sang định dạng YYYY-MM-DD
        const date = new Date(json.t[i] * 1000);
        const timeStr = date.toISOString().split('T')[0];

        data.push({
            time: timeStr,
            open: json.o[i] * 1000,   // VPS trả giá theo đơn vị nghìn, nhân 1000 ra đồng
            high: json.h[i] * 1000,
            low: json.l[i] * 1000,
            close: json.c[i] * 1000,
            volume: json.v[i],
        });
    }
    return data;
}

export async function fetchStockData(ticker, countBack = 250) {
    const now = Math.floor(Date.now() / 1000);
    const from = now - countBack * 24 * 60 * 60 * 1.5; // lấy dư để bù ngày nghỉ
    const url = `https://histdatafeed.vps.com.vn/tradingview/history?symbol=${ticker}&resolution=D&from=${Math.floor(from)}&to=${now}`;

    try {
        const response = await fetch(url);
        const json = await response.json();
        return parseVPSData(json);
    } catch (error) {
        console.error(`Lỗi khi lấy dữ liệu ${ticker}:`, error);
        return [];
    }
}

export async function fetchAllStocks(onProgress) {
    const results = {};
    const BATCH_SIZE = 20;
    let done = 0;

    for (let i = 0; i < TICKERS.length; i += BATCH_SIZE) {
        const batch = TICKERS.slice(i, i + BATCH_SIZE);
        const promises = batch.map(async (ticker) => {
            const data = await fetchStockData(ticker);
            if (data.length > 0) {
                results[ticker] = data;
            }
            done++;
            if (onProgress) onProgress(done, TICKERS.length);
        });
        await Promise.all(promises);
        // Delay nhỏ giữa các batch để tránh bị chặn
        if (i + BATCH_SIZE < TICKERS.length) {
            await new Promise(r => setTimeout(r, 200));
        }
    }
    return results;
}

export { TICKERS };
