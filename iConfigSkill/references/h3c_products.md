# H3C Product Reference

Use this reference to identify device types when adding products to quotations.

## Device Type Mapping

| Product Series | Device Type | Config Mode |
|----------------|-------------|-------------|
| S10500, S7500, S5800, S5500, S5130, S5120, S3100 | Switch (交换机) | Standard |
| MSR2600, MSR3600, MSR5600, UR7500, ER2200 | Router (路由器) | Standard |
| NX600 | Firewall (防火墙) | Standard |
| R4900 G7 (UniServer rack server; see `r4900_g7.md`) | Server (服务器) | Standard |
| LSQM1WCMX20, LSUM1WCMX20RT, LSQM1WCMX40, LSUM1WCMX40RT, LSQM1WBCZ720X, LSUM1WBCZ720XRT, WBC580-G2-BASE, MSG360 (wireless AC models) | Wireless AC | Standard |
| WA6520-E, WA6520H-E, WA6530-E, WA6520X-E, WA7600, WA7200, WA6500A, WA6300A | Wireless AP | Parts |
| SFP-GE-SX-MM850-D, SFP+, QSFP-40G-SR4-MM850, QSFP-40G-CSR4-MM850, QSFP-40G-LR4-PSM1310, QSFP-40G-BIDI-SR-MM850, QSFP-40G-LR4-WDM1300 | Optical Module (光模块) | Parts |

## Quick Lookup

### Switches (Standard config)
- **Core/Aggregation**: S10500, S7500
- **Enterprise**: S5800, S5500
- **Access**: S5130, S5120, S3100

### Routers (Standard config)
- **Enterprise Multi-service**: MSR2600, MSR3600, MSR5600
- **SMB**: UR7500, ER2200

### Firewalls (Standard config)
- **Next-gen Firewall**: NX600

### Wireless AC (Standard config)
- **Card-type AC**: LSQM1WCMX20, LSQM1WCMX40, LSQM1WBCZ720X
- **Module-type AC**: LSUM1WCMX20RT, LSUM1WCMX40RT, LSUM1WBCZ720XRT
- **Box AC**: WBC580-G2-BASE, MSG360

### Wireless AP (Parts config)
- **Wi-Fi 6 Enterprise**: WA6520-E, WA6520H-E, WA6530-E, WA6520X-E
- **Universal**: WA7600, WA7200, WA6500A, WA6300A

### Optical Modules (Parts config)
- **SFP (1G)**: 
  - SFP-GE-SX-MM850-D(Multi-Mode)
  - SFP-GE-LX-SM1310-D(Single-Mode)
- **SFP+ (10G)**: 
  - SFP-XG-SX-MM850-D(Multi-Mode)
  - SFP-XG-LX-SM1310-D(Single-Mode)
- **SFP+ (25G)**: 
  - SFP-25G-SR-MM850(Multi-Mode)
  - SFP-25G-LR-SM1310(Single-Mode)
- **QSFP+ (40G)**: 
  - QSFP-40G-SR4-MM850(Multi-Mode)
  - QSFP-40G-LR4L-WDM1300(Single-Mode,2km)
  - QSFP-40G-LR4-WDM1300(Single-Mode,10km)
- **QSFP+ (100G)**: 
  - QSFP-100G-SR4-MM850(Multi-Mode,100m)
  - QSFP-100G-LR4-WDM1300(Single-Mode,10km)
  - QSFP-100G-PSM4-SM1310(Single-Mode,500m)
  - QSFP-100G-LR4L-WDM1300(Single-Mode,2km)
  - QSFP-100G-eSR4-MM850(Multi-Mode,300m)
  - QSFP-100G-BIDI-MM850(Multi-Mode,100m,BiDi)
  - QSFP-100G-ER4L-WDM1300(Single-Mode,40km)
  - QSFP-100G-ZR4-WDM1300(Single-Mode,80km)
  - QSFP-100G-DR1-WDM1300(Single-Mode,500m)
  - QSFP-100G-BIDI-MM850-G2(Multi-Mode,100m,BiDi)
- **QSFP56 (200G)**: 
  - QSFP56-200G-SR4-MM850(Multi-Mode,100m)
  - QSFP56-200G-SR4-MM850-APC(Multi-Mode,100m,APC)
  - QSFP56-200G-FR4-WDM1300(Single-Mode,2km)
- **QSFP112 (400G)**:
  - QSFP112-400G-VR4-MM850(Multi-Mode,50m)
  - QSFP112-400G-SR8-MM850(Multi-Mode,100m)
  - QSFP112-400G-DR4-WDM1300(Single-Mode,500m)
  - QSFP112-400G-FR4-WDM1300(Single-Mode,2km)
- **QSFP-DD (400G)**:
  - QSFPDD-400G-ZR-A(Single-Mode,120km)
  - QSFPDD-400G-LR8-WDM1300(Single-Mode,10km)
  - QSFPDD-400G-LR4-WDM1300-DC(Single-Mode,10km, Data Center Only)
  - QSFPDD-400G-DR4-SM1310(Single-Mode,500m)
  - QSFPDD-400G-SR4-MM850(Multi-Mode,50m,1-to-2 split supported)
  - QSFPDD-400G-FR4-WDM1300(Single-Mode,2km)
  - QSFPDD-400G-SR8-MM850(Single-Mode,100m)
- **OSFP (400G)**:
  - UN-OSFP-RHS-400G-VR4-MM850(Multi-Mode)
  - UN-OSFP-RHS-400G-DR4-SM1310(Single-Mode,500m)
- **OSFP (800G)**:
  - OSFP-RHS-800G-2VR4-MM850-DMPO(Multi-Mode)
  - OSFP-RHS-800G-2DR4-SM1310-DMPO(Single-Mode,500m)

### Base-T SFP Modules (Parts config)
- **SFP-GE-T-D** SFP GE Copper Interface Transceiver Module (100m,RJ45)
- **SFP-10GE-T** SFP+ 10GE Copper Interface Transceiver Module(Cat6a/Cat7,30m,RJ45)

### Cables (Parts config)
- **SFP+ (10G)**: 
  - LSWM1STK:	SFP+ Cable 0.65m  
  - LSWM2STK:	SFP+ Cable 1.2m  
  - LSWM3STK:	SFP+ Cable 3m 
  - LSTM1STK:	SFP+ Cable 5m 
  - LSTM2STK:	SFP+ Cable 7m 
- **QSFP+ (40G)**:
  - LSWM1QSTK0:	40G QSFP+ Cable 1m 
  - LSWM1QSTK1:	40G QSFP+ Cable 3m 
  - LSWM1QSTK2:	40G QSFP+ Cable 5m 
  - LSWM1QSTK3:	40G QSFP+ to 4x10G SFP+ Cable 1m 
  - LSWM1QSTK4:	40G QSFP+ to 4x10G SFP+ Cable 3m 
  - LSWM1QSTK5:	40G QSFP+ to 4x10G SFP+ Cable 5m 
- **QSFP+ (100G)**:
  - QSFP-100G-D-CAB-1M:	100G QSFP28 to 100G QSFP28 1m Passive Cable 
  - QSFP-100G-D-CAB-3M:	100G QSFP28 to 100G QSFP28 3m Passive Cable 
  - QSFP-100G-D-AOC-7M:	100G QSFP28 to 100G QSFP28 7m Active Optical Cable 
  - QSFP-100G-D-AOC-10M: 100G QSFP28 to 100G QSFP28 10m Active Optical Cable 
  - QSFP-100G-D-AOC-20M: 100G QSFP28 to 100G QSFP28 20m Active Optical Cable 
  - QSFP-100G-D-CAB-5M:	100G QSFP28 to 100G QSFP28 5m Passive Cable 
  - QSFP-100G-4SFP-25G-CAB-1M: 100G QSFP28 to 4x25G SFP28 1m Passive Cable
  - QSFP-100G-4SFP-25G-CAB-3M: 100G QSFP28 to 4x25G SFP28 3m Passive Cable
  - QSFP-100G-4SFP-25G-CAB-5M: 100G QSFP28 to 4x25G SFP28 5m Passive Cable
- **QSFP56 (200G)**:
  - QSFP56-200G-D-AOC-5M:	200G QSFP56 to 200G QSFP56 5m Active Optical Cable 
  - QSFP56-200G-D-AOC-10M:	200G QSFP56 to 200G QSFP56 10m Active Optical Cable 
  - QSFP56-200G-D-DAC-1M:	200G QSFP56 1m Direct Attach Cable 
  - QSFP56-200G-D-DAC-2M:	200G QSFP56 2m Direct Attach Cable 
  - QSFP56-200G-D-DAC-3M:	200G QSFP56 3m Direct Attach Cable 
  - QSFP56-200G-D-AOC-5M: 200G QSFP56 to 200G QSFP56 5m Active Optical Cable 
  - QSFP56-200G-D-AOC-7M: 200G QSFP56 to 200G QSFP56 7m Active Optical Cable 
  - QSFP56-200G-D-AOC-10M:  200G QSFP56 to 200G QSFP56 10m Active Optical Cable 
  - QSFP56-200G-D-AOC-20M:  200G QSFP56 to 200G QSFP56 20m Active Optical Cable 
- **QSFP112 (400G)**:
  - QSFP112-400G-D-DAC-2m:	400G QSFP112 to 400G QSFP112 2m Direct Attach Cable     
  - QSFP112-400G-D-AOC-10m:	400G QSFP112 to 400G QSFP112 10m Single-Mode Active Optical Fiber Cable     
  - QSFP112-400G-D-AOC-20m:	400G QSFP112 to 400G QSFP112 20m Single-Mode Active Optical Fiber Cable   
  - QSFP112-400G-D-AOC-30m:	400G QSFP112 to 400G QSFP112 30m Single-Mode Active Optical Fiber Cable  
  - QSFP112-400G-D-AOC-50m:	400G QSFP112 to 400G QSFP112 50m Single-Mode Active Optical Fiber Cable
- **QSFPDD (400G)**:
  - QSFPDD-400G-2QSFP56-200G-AOC-10m:  400G QSFPDD to 2x200G QSFP56 10m Active Optical Cable
  - QSFPDD-400G-2QSFP56-200G-AOC-20m:  400G QSFPDD to 2x200G QSFP56 20m Active Optical Cable
  - QSFPDD-400G-2QSFP56-200G-AOC-30m:  400G QSFPDD to 2x200G QSFP56 30m Active Optical Cable
  - QSFPDD-400G-2QSFP56-200G-AOC-50m:  400G QSFPDD to 2x200G QSFP56 50m Active Optical Cable
  - QSFPDD-400G-2QSFP56-200G-AOC-5m: 400G QSFPDD to 2x200G QSFP56 5m Active Optical Cable
  - QSFPDD-400G-2QSFP56-200G-AOC-7m: 400G QSFPDD to 2x200G QSFP56 7m Active Optical Cable
  - QSFPDD-400G-4QSFP56-100G-AOC-10m:  400G QSFPDD to 4x100G QSFP56 10m Active Optical Cable 
  - QSFPDD-400G-4QSFP56-100G-AOC-5m: 400G QSFPDD to 4x100G QSFP56 5m Active Optical Cable
  - QSFPDD-400G-D-AOC-10m: 400G QSFPDD to 400G QSFPDD 10m Multimode Active Optical Cable
  - QSFPDD-400G-D-AOC-20m: 400G QSFPDD to 400G QSFPDD 20m Multimode Active Optical Cable
  - QSFPDD-400G-D-AOC-30m: 400G QSFPDD to 400G QSFPDD 30m Multimode Active Optical Cable
  - QSFPDD-400G-D-AOC-50m: 400G QSFPDD to 400G QSFPDD 50m Multimode Active Optical Cable
  - QSFPDD-400G-D-AOC-5m:  400G QSFPDD to 400G QSFPDD 5m Multimode Active Optical Cable
  - QSFPDD-400G-D-AOC-7m:  400G QSFPDD to 400G QSFPDD 7m Multimode Active Optical Cable
  - QSFPDD-400G-D-CAB-2M:  400G QSFPDD to 400G QSFPDD 2m Passive Cable
  - QSFPDD-400G-DR4-SM1310:  400G QSFPDD Single-Mode Optical Transceiver Module(1310nm,500m,DR4,MPO12/APC,1-to-4 Breakout Supported)
  - QSFPDD-400G-FR4-WDM1300: 400G QSFPDD Single-Mode Optical Transceiver Module(1300nm,2km,FR4,LC)
  - QSFPDD-400G-LR4-WDM1300-DC:  400G QSFP-DD Single-Mode Optical Transceiver Module(for Data Center Only)(1300nm,10km,LR4,LC)
  - QSFPDD-400G-LR8-WDM1300: 400G QSFP-DD Single-Mode Optical Transceiver Module (1300nm,10km,LR8,LC)
  - QSFPDD-400G-SR4-MM850: 400G QSFPDD Optical Transceiver Module (850nm, 50m OM4, SR4, MPO12/APC, 1-to-2 Breakout Supported)
  - QSFPDD-400G-SR8-MM850: 400G QSFPDD Multimode Optical Transceiver Module(850nm,100m OM4,70m OM3,SR8,MPO16/APC,1-to-2 Breakout Supported)
  - QSFPDD-400G-ZR-A:  400G QSFP-DD Single-Mode Coherent Optical Transceiver Module (120km,Tunable,ZR,LC)

### Fibers (Parts config)
- OP-SC/PC-SC/PC-5-S:  Fiber Connector-SC/PC-SC/PC-3mm-5m, Single Mode
- OP-SC/PC-SC/PC-15-S: Fiber Connector-SC/PC-SC/PC-3mm-15m, Single Mode
- OP-SC/PC-SC/PC-15-M: Fiber Connector-SC/PC-SC/PC-3mm-15m, Multi-Mode
- OP-SC/PC-SC/PC-5-M:  Fiber Connector-SC/PC-SC/PC-3mm-5m, Multi-Mode
- OP-LC/PC-LC/PC-5-S:  Fiber Connector-LC/PC-LC/PC-2mm-5m, Single Mode
- OP-LC/PC-LC/PC-10-S: Fiber Connector-LC/PC-LC/PC-2mm-10m, Single Mode
- OP-LC/PC-LC/PC-10-M: Fiber Connector-LC/PC-LC/PC-2mm-10m, Multi-Mode
- OP-LC/PC-LC/PC-3-S:  Fiber Connector-LC/PC-LC/PC-2mm-3m, Single Mode
- OP-LC/PC-LC/PC-5-M:  Fiber Connector-LC/PC-LC/PC-2mm-5m, Multi-Mode
- OP-LC/PC-LC/PC-3-M:  Fiber Connector-LC/PC-LC/PC-2mm-3m, Multi-Mode
- OP-LC/PC-LC/PC-1-M:  Fiber Connector,LC/PC,LC/PC,Multi-mode,2mm,1m
- OP-MPO8-MPO8-10-M: Fiber connector,MPO(8 core)/PC,MPO(8 core)/PC,Multimode(OM3),3.0mm,10.0m
- OP-MPO8-8LC-10-M:  Fiber Connector,MPO(8 core)/PC,8LC/PC(0.5m),Multimode(OM3),3.0mm,10.0m
- OP-MPO8-MPO8-50-M: Fiber connector,MPO(8 core)/PC,MPO(8 core)/PC,Multimode(OM3),3.0mm,50.0m
- OP-MPO8-MPO8-100-M:  Fiber connector,MPO(8 core)/PC,MPO(8 core)/PC,Multimode(OM3),3.0mm,100.0m
- OP-MPO8-MPO8-300-M:  Fiber connector,MPO(8 core),MPO(8 core),Multimode(OM3),3.0mm,300.0m
- OP-MPO8-MPO8-200-M:  Fiber connector,MPO(8 core)/PC,MPO(8 core)/PC,Multimode(OM3),3.0mm,200.0m
- OP-MPO8A-8LC-10-S: Fiber Connector,MPO(8 core)/APC,LC*8(0.5m),Singlemode,3.0mm,10.0m
- OP-LC/PC-LC/PC-20-S: Fiber Connector,LC/PC,LC/PC,Single Mode,2mm,20m
- OP-LC/PC-LC/PC-50-S: Fiber Connector,LC/PC,LC/PC,Single Mode,2mm,20m
- OP-LC/PC-SC/PC-10-S: Fiber Connector,LC/PC,SC/PC,Single Mode,2mm,10m
- OP-LC/PC-SC/PC-20-S-1: Fiber Connector,LC/PC,SC/PC,Single Mode,2mm,20m
- OP-LC/PC-SC/PC-30-M-3: Fiber Connector,LC/PC,SC/PC,Multi Mode(OM3),2mm,30m
- OP-LC/PC-SC/PC-5-M-3:  Fiber Connector,LC/PC,SC/PC,Multi Mode(OM3),2mm,5m
- OP-MPO8-MPO8-5-M:  Fiber connector,MPO(8 core)/PC,MPO(8 core)/PC,Multimode(OM3),3.0mm,5.0m
- OP-MPO8-MPO8-30-M: Fiber connector,MPO(8 core)/PC,MPO(8 core)/PC,Multimode(OM3),3.0mm,30.0m
- OP-MPO8-MPO8-20-M: Fiber connector,MPO(8 core)/PC,MPO(8 core)/PC,Multimode(OM3),3.0mm,20.0m
- OP-MPO8-MPO8-15-M: Fiber connector,MPO(8 core)/PC,MPO(8 core)/PC,Multimode(OM3),3.0mm,15.0m
- OP-LC/PC-LC/PC-15-M: Fiber Connector,LC/PC,LC/PC,Multi Mode(OM3),2mm,15m
- OP-LC/PC-LC/PC-100-M:  Fiber Connector,LC/PC,LC/PC,Multi Mode(OM3),2mm,100m
- OP-LC/PC-LC/PC-30-M: Fiber Connector,LC/PC,LC/PC,Multi Mode(OM3),2mm,30m
- OP-LC/PC-LC/PC-50-M: Fiber Connector,LC/PC,LC/PC,Multi Mode(OM3),2mm,50m
- OP-MPO16/APC-MPO16/APC-20-M: Fiber Connector,MPO16/APC,MPO16/APC,Multimode(OM4),20m
- OP-MPO16/APC-2MPO12/UPC-30-M:  Fiber Connector,MPO16/APC,2xMPO12/UPC,Multimode(OM4),30m
- OP-MPO16/APC-2MPO12/UPC-50-M:  Fiber Connector,MPO16/APC,2xMPO12/UPC,Multimode(OM4),50m
- OP-MPO16/APC-2MPO12/UPC-20-M:  Fiber Connector,MPO16/APC,2xMPO12/UPC,Multimode(OM4),20m
- OP-MPO16/APC-2MPO12/UPC-10-M:  Fiber Connector,MPO16/APC,2xMPO12/UPC,Multimode(OM4),10m
- OP-MPO16/APC-MPO16/APC-10-M: Fiber Connector,MPO16/APC,MPO16/APC,Multimode(OM4),10m
- OP-MPO16/APC-MPO16/APC-50-M: Fiber Connector,MPO16/APC,MPO16/APC,Multimode(OM4),50m
- OP-MPO16/APC-MPO16/APC-30-M: Fiber Connector,MPO16/APC,MPO16/APC,Multimode(OM4),30m
- OP-MPO12/APC-MPO12/APC-50-M: Fiber Connector,MPO12/APC,MPO12/APC,Multimode(OM4),3.0mm,50m
- OP-MPO12/APC-MPO12/APC-20-M: Fiber Connector,MPO12/APC,MPO12/APC,Multimode(OM4),3.0mm,20m
- OP-MPO12/APC-MPO12/APC-10-M: Fiber Connector,MPO12/APC,MPO12/APC,Multimode(OM4),3.0mm,10m
- OP-MPO12/APC-MPO12/APC-20-S: Fiber Connector,MPO12/APC,MPO12/APC,Singlemode,3.0mm,20m
- OP-MPO12/APC-MPO12/APC-30-S: Fiber Connector,MPO12/APC,MPO12/APC,Singlemode,3.0mm,30m
- OP-MPO12/APC-MPO12/APC-50-S: Fiber Connector,MPO12/APC,MPO12/APC,Singlemode,3.0mm,50m
- OP-MPO12/APC-2MPO12/APC-50-M:  Fiber Connector,MPO12/APC,2xMPO12/APC,Multimode(OM4),3.0mm,50m
- OP-MPO12/APC-2MPO12/APC-10-M:  Fiber Connector,MPO12/APC,2xMPO12/APC,Multimode(OM4),3.0mm,10m
- OP-MPO12/APC-MPO12/APC-30-M: Fiber Connector,MPO12/APC,MPO12/APC,Multimode(OM4),3.0mm,30m
- OP-MPO12/APC-2MPO12/APC-20-M:  Fiber Connector,MPO12/APC,2xMPO12/APC,Multimode(OM4),3.0mm,20m
- OP-MPO12/APC-2MPO12/APC-30-M:  Fiber Connector,MPO12/APC,2xMPO12/APC,Multimode(OM4),3.0mm,30m
- OP-MPO12/APC-MPO12/APC-10-S: Fiber Connector,MPO12/APC,MPO12/APC,Singlemode,3.0mm,10m
- OP-MPO12/APC-MPO12/APC-70-S: Fiber Connector,MPO12/APC,MPO12/APC,Singlemode,3.0mm,70m
- OP-MPO12/APC-MPO12/APC-85-S: Fiber Connector,MPO12/APC,MPO12/APC,Singlemode,3.0mm,85m
- OP-MPO12/APC-MPO12/APC-100-S:  Fiber Connector,MPO12/APC,MPO12/APC,Singlemode,3.0mm,100m
- OP-MPO16/APC-MPO16/APC-70-M: Fiber Connector,MPO16/APC,MPO16/APC,Multimode(OM4),70m
- OP-MPO16/APC-2MPO12/UPC-100-M: Fiber Connector,MPO16/APC,2xMPO12/UPC,Multimode(OM4),100m
- OP-MPO16/APC-2MPO12/UPC-70-M:  Fiber Connector,MPO16/APC,2xMPO12/UPC,Multimode(OM4),70m
- OP-MPO16/APC-2MPO12/UPC-85-M:  Fiber Connector,MPO16/APC,2xMPO12/UPC,Multimode(OM4),85m
- OP-MPO16/APC-MPO16/APC-85-M: Fiber Connector,MPO16/APC,MPO16/APC,Multimode(OM4),85m
- OP-MPO16/APC-MPO16/APC-100-M: Fiber Connector,MPO16/APC,MPO16/APC,Multimode(OM4),100m
- OP-MPO12/UPC-2MPO12/UPC-10-M: Fiber Connector,MPO12/UPC,2xMPO12/UPC,Multimode(OM3),10m
- OP-MPO12/UPC-2MPO12/UPC-70-M: Fiber Connector,MPO12/UPC,2xMPO12/UPC,Multimode(OM4),70m
- OP-MPO12/UPC-2MPO12/UPC-20-M: Fiber Connector,MPO12/UPC,2xMPO12/UPC,Multimode(OM3),20m
- OP-MPO12/UPC-2MPO12/UPC-50-M: Fiber Connector,MPO12/UPC,2xMPO12/UPC,Multimode(OM3),50m
- OP-MPO12/UPC-2MPO12/UPC-30-M: Fiber Connector,MPO12/UPC,2xMPO12/UPC,Multimode(OM3),30m
- OP-MPO12/UPC-2MPO12/UPC-100-M: Fiber Connector,MPO12/UPC,2xMPO12/UPC,Multimode(OM4),100m
- OP-MPO12/UPC-2MPO12/UPC-85-M: Fiber Connector,MPO12/UPC,2xMPO12/UPC,Multimode(OM4),85m
- ST-OP-DLC/PC-DLC/PC-30-M: Fiber Connector,DLC/PC,DLC/PC,Multi-mode (OM4),2.0mm,30m,Purple
- ST-OP-DLC/PC-DLC/PC-5-M: Fiber Connector,DLC/PC,DLC/PC,Multi-mode (OM4),2.0mm,5m,Purple
- ST-OP-DLC/PC-DLC/PC-15-M: Fiber Connector,DLC/PC,DLC/PC,Multi-mode (OM4),2.0mm,15m,Purple