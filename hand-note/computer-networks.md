# Computer Networks — Hand Note

Source: `written-answers/computer-networks.md` and `mcq-answers/computer-networks.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Subnetting, CIDR & VLSM (22, 83)](#subnetting-cidr--vlsm-22-83)
2. [Networking Devices (Hub, Switch, Router, Bridge, Gateway, Modem) (30, 18)](#networking-devices-hub-switch-router-bridge-gateway-modem-30-18)
3. [IPv4 Addressing (Classes, Private/Public, Loopback) (16, 31)](#ipv4-addressing-classes-privatepublic-loopback-16-31)
4. [OSI Model (8, 31)](#osi-model-8-31)
5. [Bandwidth, Data Rate, Delay & Noise (Nyquist, Shannon) (13, 26)](#bandwidth-data-rate-delay--noise-nyquist-shannon-13-26)
6. [Routing & Routing Protocols (12, 18)](#routing--routing-protocols-12-18)
7. [Transmission Media & Cabling (14, 15)](#transmission-media--cabling-14-15)
8. [Networking Basics, Internet & Protocols (11, 16)](#networking-basics-internet--protocols-11-16)
9. [Email Protocols (SMTP, POP3, IMAP) (16, 11)](#email-protocols-smtp-pop3-imap-16-11)
10. [TCP & UDP (Transport Layer) (7, 19)](#tcp--udp-transport-layer-7-19)
11. [IPv6 Addressing (13, 13)](#ipv6-addressing-13-13)
12. [DHCP & APIPA (10, 13)](#dhcp--apipa-10-13)
13. [Multiplexing (FDM, TDM, WDM) (5, 17)](#multiplexing-fdm-tdm-wdm-5-17)
14. [Wi-Fi, Bluetooth & WiMAX (14, 7)](#wi-fi-bluetooth--wimax-14-7)
15. [DNS (Domain Name System) (6, 14)](#dns-domain-name-system-6-14)
16. [Data Communication Basics & Transmission Modes (4, 16)](#data-communication-basics--transmission-modes-4-16)
17. [Optical Fiber Communication (6, 14)](#optical-fiber-communication-6-14)
18. [Signals & Modulation (AM, FM, ASK, FSK, PSK, QAM) (6, 13)](#signals--modulation-am-fm-ask-fsk-psk-qam-6-13)
19. [Port Numbers & Sockets (9, 9)](#port-numbers--sockets-9-9)
20. [Network Types (PAN, LAN, MAN, WAN, Intranet, Extranet) (8, 10)](#network-types-pan-lan-man-wan-intranet-extranet-8-10)
21. [Data Link Layer, Flow Control & Congestion Control (6, 12)](#data-link-layer-flow-control--congestion-control-6-12)
22. [Cellular Networks (GSM, GPRS, LTE, 4G, 5G) (8, 9)](#cellular-networks-gsm-gprs-lte-4g-5g-8-9)
23. [MAC Address, ARP, RARP & ICMP (5, 11)](#mac-address-arp-rarp--icmp-5-11)
24. [TCP/IP Model (3, 13)](#tcpip-model-3-13)
25. [Network Topologies (2, 14)](#network-topologies-2-14)
26. [Web & File Transfer Protocols (HTTP, HTTPS, FTP, Telnet, SSH) (13, 2)](#web--file-transfer-protocols-http-https-ftp-telnet-ssh-13-2)
27. [NAT & PAT (0, 15)](#nat--pat-0-15)
28. [WAN, Telephony & VoIP (SONET, ATM, PSTN, IPTV) (9, 5)](#wan-telephony--voip-sonet-atm-pstn-iptv-9-5)
29. [PCM & Sampling (4, 7)](#pcm--sampling-4-7)
30. [Network Troubleshooting Commands (7, 2)](#network-troubleshooting-commands-7-2)
31. [Error Detection (Parity, Checksum, CRC) (3, 6)](#error-detection-parity-checksum-crc-3-6)
32. [OSI vs TCP/IP Comparison (0, 8)](#osi-vs-tcpip-comparison-0-8)
33. [Switching (Circuit vs Packet) (3, 5)](#switching-circuit-vs-packet-3-5)
34. [IP Packet Fragmentation & Tunneling (2, 4)](#ip-packet-fragmentation--tunneling-2-4)
35. [Satellite Communication (2, 4)](#satellite-communication-2-4)
36. [Client-Server, Peer-to-Peer & RPC (5, 0)](#client-server-peer-to-peer--rpc-5-0)
37. [SNMP & Network Management (4, 0)](#snmp--network-management-4-0)
38. [IoT & mmWave (0, 3)](#iot--mmwave-0-3)
39. [Spread Spectrum & CDMA (0, 3)](#spread-spectrum--cdma-0-3)
40. [Line Coding & Digital Encoding (1, 2)](#line-coding--digital-encoding-1-2)
41. [VLAN (1, 2)](#vlan-1-2)
42. [Firewall & Network Security (1, 1)](#firewall--network-security-1-1)
43. [Software Defined Networking (SDN) (0, 1)](#software-defined-networking-sdn-0-1)
44. [First-Hop Redundancy (VRRP & HSRP) (0, 1)](#first-hop-redundancy-vrrp--hsrp-0-1)

# TOPIC which may come in future exam

1. [IPv4 to IPv6 Transition Mechanisms](#ipv4-to-ipv6-transition-mechanisms-0-0)
2. [Network Virtualization & Cloud Networking](#network-virtualization--cloud-networking-0-0)
3. [VPN & IPsec](#vpn--ipsec-0-0)
4. [Wireless Security (WEP, WPA2, WPA3)](#wireless-security-wep-wpa2-wpa3-0-0)
5. [Spanning Tree Protocol (STP)](#spanning-tree-protocol-stp-0-0)
6. [Quality of Service (QoS) & Traffic Shaping](#quality-of-service-qos--traffic-shaping-0-0)
7. [5G Architecture, Network Slicing & Edge Computing](#5g-architecture-network-slicing--edge-computing-0-0)
8. [MPLS (Multiprotocol Label Switching)](#mpls-multiprotocol-label-switching-0-0)
9. [Load Balancing, Proxy & CDN](#load-balancing-proxy--cdn-0-0)
10. [Link Aggregation (LACP) & Switch Port Security](#link-aggregation-lacp--switch-port-security-0-0)
11. [IoT Protocols (MQTT, CoAP, Zigbee, LoRa)](#iot-protocols-mqtt-coap-zigbee-lora-0-0)
12. [Wireshark & Packet Analysis](#wireshark--packet-analysis-0-0)

---

## Subnetting, CIDR & VLSM (22, 83)

**What is it?** Think of a big building split into flats. A big network is split into smaller networks called *subnets*. Each subnet is easier to manage, faster, and safer.

**Key ideas**
- An IPv4 address has 32 bits. Some bits name the **network**, the rest name the **host**.
- The **subnet mask** shows which bits are network bits. `/26` means the first 26 bits are network bits (mask `255.255.255.192`).
- **CIDR** (Classless Inter-Domain Routing) writes the mask as a slash number, like `192.168.1.0/24`. It ignores the old A/B/C classes.
- **VLSM** (Variable Length Subnet Mask) lets each subnet have a different size, so no addresses are wasted.

**The 5-step method (works for every question)**
1. Find host bits: `host bits = 32 − prefix`.
2. Total addresses = `2^host bits`. Usable hosts = `2^host bits − 2`.
3. Block size = `256 − (the interesting octet of the mask)`.
4. Network address = the multiple of the block size at or below the given IP.
5. Broadcast = next network address − 1. Usable range = network + 1 … broadcast − 1.

**Example:** `192.168.1.50/28`. Host bits = 4, block size = 16. Networks go 0, 16, 32, 48… so the network is `192.168.1.48`, broadcast `192.168.1.63`, usable `.49 – .62` (14 hosts).

**Quick table**

| Prefix | Mask (last octet) | Block size | Usable hosts |
|---|---|---|---|
| /24 | 0 | 256 | 254 |
| /25 | 128 | 128 | 126 |
| /26 | 192 | 64 | 62 |
| /27 | 224 | 32 | 30 |
| /28 | 240 | 16 | 14 |
| /29 | 248 | 8 | 6 |
| /30 | 252 | 4 | 2 |

**VLSM rule:** sort departments from largest to smallest. Give the largest subnet first, then the next one starting right after it.

**GfG extras:** subnets created = `2^n` (n = borrowed bits); hosts per subnet = `2^m − 2` (m = host bits left). Example table from GfG: Sales 20 devices → `/27`, HR 10 → `/28`, IT 50 → `/26`. Downsides of subnetting: two addresses lost per subnet (network ID + broadcast), more planning work, more equipment cost. VLSM's downsides: complex planning and risk of configuration mistakes.

```mermaid
flowchart LR
  A["192.168.1.0/24 (256 addresses)"] --> B["Subnet A /25 (126 hosts)"]
  A --> C["Subnet B /26 (62 hosts)"]
  A --> D["Free space /26 (for future)"]
```
The big block is cut into pieces of different sizes. The largest need is served first, and what is left stays free.

*GfG pages consulted: https://www.geeksforgeeks.org/introduction-to-subnetting/; https://www.geeksforgeeks.org/computer-networks/introduction-of-variable-length-subnet-mask-vlsm/*

**Previous MCQ questions:**
- **You are given the IP address 192.168.10.100/26. Answer the following question.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 378]]*
- **Given, IP address: 102.168.1.50 and Subnet Mask: 255.255.255.240** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 397]]*
- **An IP address is given 192.168.3.0, need to 254 useable host. What is the CIDR value and subnet mask?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*
- **What is IP class and number of sub-networks if the subnet mask is 255.224.0.0?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **What is the maximum number of IP addresses that can be assigned to be the host on a local subnet that uses the 255.255.255.224 subnet mask?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **How many address is there 200.10.10.10/20** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*
- **Which is suitable subnet mask for 200 host?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **What is the network address for the IP address 178.112.13.10/8?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **On a class B network, how many hosts are available at each site with subnet mask of 248?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **Suppose you need to assign IPv4 address to two computers of your company so that the both computers belong to the subnet. 255.255.255.240. Which of the following is a valid assignment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*
- **Network 10.20.30.0 was assigned to the ITGod company to connect its ISP. The administrator of ITGod would like to configure one router with commands to access the internet. Which commands could be configured on the Gateway Router to allow internet access to the center network?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET:…
- **Classless Inter Domain Routing (CIDR) receives a packet with address 131.23.151.76. The routers routing table has the following entries** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*
- **Suppose, a Class C network address is 192.168.10.0 and subnet mask is 255.255.255.192. How many valid hosts per subnet can be obtainable?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask used should be:** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **To divide a class C network into a maximum of 14 subnets- each capable of having up to 14 hosts. The subnet mask used should be ____** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask use should be-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*
- **What is the maximum number of IP addresses that can be assigned to hosts on a local subnet that uses the 255.255.255.224 subnet mask?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*
- **You need to subnet a network that has 5 subnets, each with at least 16 hosts. Which classful subnet mask you use?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **The network address of 172.16.0.0/19 provides how many subnets and hosts?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **What is the subnetwork number of a host with an IP address of 172.16.66.0/21?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **Which of the following subnet masks identifies 192.168.7.1 and 192.168.8.1 as being on the same subnet?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*

**Previous Written questions:**
- **An organization is granted the IPv4 network block 14.24.74.0/24 and needs to segment it into two subnets: Subnet A (requires 120 addresses) and Subnet B (requires 60 addresses). Allocating sequentially from the requirement first to maximize remaining address space, state only the Network Address (with its CIDR mask) and the Broadcast Address for both su…
- **An organization has been assigned the IPv4 network address 192.168.1.0/24. As part of the network deployment, the network administrator is required to divide the address space into four equal-sized subnets to support different departments. Determine the Network Address, Subnet Mask (both CIDR and dotted-decimal notation).** *[Officer (IT) 31 Jul 2026 bs…
- **Subnetting logic requires precise binary calculation. A network engineer is tasked with dividing the internal network 192.168.10.0/24 into exactly 4 equal subnets for four different bank branches. Show the mathematical calculation to determine how many bits must be borrowed to create 4 subnets, and state the new Subnet Mask in both CIDR notation and dec…
- **Network Address, Broadcast Address, Subnet Mask and Usable Host IP Range of: 10.0.0.0/30, 192.168.0.0/23, 172.16.1.0/24.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **A bank has the network block 192.168.10.0/24. The IT manager wants to divide this into 4 equal subnets.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **What is subnetting? For the network 192.168.1.0/22, how many usable host addresses does it have?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Given IP address 10.0.0.100 and Subnet mask 255.255.240.0 which is network address?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **Given IP address 10.10.0.0/16, you have divide the network into eight equal subnets. Find the subnet mask in dotted decimal and CIDR notation. Also find the first and last usable IP addresses of third subnet.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1362 (ET: BUET)], [DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*
- **Subnet mask & Total host calculation.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Given the network 245.248.128.0/20, divide the address space among three departments as follows:**
- **Find out the network address and Broadcast address of the address: 192.168.0.0/28** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1360 (ET: BUET)]*
- **(a) An organization wants to divide its LAN IP address 192.168.0.0/24 into 4 subnets according to buildings. The buildings IP address creiteria are given below.**
- **(a) A network has been assigned the IP address 200.1.2.0/24. It has 3 subnets. Determine the following for each subnet:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **The IP address of a device in a network is 172.16.128.123/22. Answer the following questions:** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*
- **Find the network address, subnet mask, broadcast address, and usable host IP range for the following IP address: 192.9.205.31/16.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*
- **What is the CIDR Prefixes exactly represents the range of IP addresses 10.12.2.0 to 10.12.3.255?** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*
- **Given IP address 192.168.0.0/28, determine Network address, Broadcast address, First usable IP, Last usable IP.** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **Given an IP address 192.168.111.169/28. Then Determine the (i) Network address (ii) Broadcast address (iii) First usable Host (iv) Last usable Host.** *[BBA Assistant Maintenance Engineer 12.07.2025 compact it 1431 (ET: BUET)]*
- **What is the maximum number of valid hosts in a network?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Given IP address 10.2.3.20/22 find the Total valid Host address in this IP?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Given IP address 192.168.1.50, Subnet Mask: 255.255.255.240. Find the valid IP range. Also find Network address and Broadcast address.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 292 (ET: BUET)], [BTCL Assistant Manager (Technical) 2023 compact it 594 (ET: BUET)], [BPDB Assistant Engineer (CSE) 10.05.2024 compact it 389 (ET: BUET)], [BIWTA…
- **Given IP Address: 192.168.5.154/27, Calculate a) Network Address b) First valid host c) Last valid host d) Broadcast address e) Subnet mask** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 383 (ET: N/A)]*
- **Given IP address 192.168. 2.0/ 24; Determine to network address and broadcast address.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **Given a (slash) /26 based network address. Find Subnet mask, broadcast address, number of host, Number of valid host and number of subnet.** *[BKSP Assistant Programmer 13.07.2024 compact it 1459 (ET: N/A)]*
- **(a) Given 4 Network interface in a table and find which of the following network is on which network.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*
- **6.10 An organization is granted the IPv4 network block 14.24.74.0/24 and needs to segment it into two subnets: Subnet A (requires 120 addresses) and Subnet B (requires 60 addresses). Allocating sequentially from the requirement first to maximize remaining address space, state only the Network Address (with its CIDR mask) and the Broadcast Address for bo…
- **An IP address subnet mask is 255.255.255.224 which is the subnet address in this block?** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*
- **What do you mean by Subnet and Subnet Mask? The network address of 172.16.0.0/19 provides how many subnets and hosts? What is the function of OSPF?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 536 (ET: MIST)]*
- **In HR department have 12 IP enable devices are available in our office and have a big IP block 172.16.5.0/24. To consider your HR department find a suitable IP block than also answer the following question.**
- **(b) Find out the default mask, network address and broadcast address of the classful IPv4 address: 172.16.99.45** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 480 (ET: N/A)]*
- **Identify the class, network IP address, direct broadcast address and limited broadcast address of the following IP address: (i) 1.2.3.4 (ii) 130.1.2.3 (iii) 220.15.1.10 (iv) 200.1.10.100** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **What is the subnet mask in 10.2.1.3/22 network?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **Given IP Address: 192.168.5.154/26, Calculate network address and subnet mask.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*
- **Which subnet mask would be appropriate for address range to submit for up to LANs, with each LAN contains 5 to 26 hosts?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **Given IP Address: 192.168.19.24/29, find out the following IP Class & type, Number of Host, Network address, Broadcast address, Wildcard, and Subnet mask.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **Find network address, subnet mask, broadcast address and IP host range of 192.168.100.128/26** *[GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)]*
- **What is subnet mask? Given IP address 192.168.0.0/29 find 10^{\text{th}} and 22^{\text{th}} subnet first host address and last host address.** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 701 (ET: BUET)]*
- **Given IP: 168.20.96.63, Subnet mask: 255.255.192.0 Find network address, broadcast address and number of host.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 712 (ET: BUET)]*
- **An IP address is: 172.162.100.25/27, Find out the following: (a) Network Address (b) IP class (c) Subnet mask (d) Broadcast address (e) Hosts per subnet** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*
- **A network IP address is 172.16.236.92/27. Find out the: (a) Subnet mask (b) Network Address (c) Broadcast Address** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 731 (ET: N/A)]*
- **Given IP address 172.3.16.156/23 and find out the following answer: (i) Network address (ii) Subnet mask (iii) Number of host** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)]*
- **Answer the following: (i) 192.168.10.0/23, How many usable address? (ii) 192.168.10.0/23, Find subnet mask. (iii) 192.168.10.0/23, Find Broadcast Address. (iv) 192.168.10.0/23, What is last usable host?** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*
- **(ii) CIDR কী? 192.168.100.9/26 IP address থেকে (a) Total subnets (b) Block size (c) Valid Hosts (d) Total hosts বের করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 788 (ET: N/A)]*
- **(a) What is the usable number of host IP addresses available on a network that has a /26 mask? Write down the subset mask of this network. Write down the first and the last IP address that can be assigned to host PCs if the network address is 192.168.30.128/26. What address should be used for broadcast purpose in this Network?** *[BPSC Sub-Assistant Eng…
- **Answer the following: (i) 192.168.10.2/28, Find subnet mask. (ii) 192.168.10.2/28, Find Network Address. (iii) 192.168.10.2/28, Find IP Address of the first host? (iv) 192.168.10.2/28, Find IP Address of the last host? (v) 192.168.10.2/28, Find Broadcast Address.** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **A network address is given 172.18.10.0/23, divide this network address into 4 subnets and find every subnet address, start address, subnet mask, broadcast address etc.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843-844 (ET: N/A)]*
- **A network address is given 172.168.0.0/28, divide this network address into 4 subnets and find every subnet address, start address, subnet mask, broadcast address etc.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*
- **In a “Class A” network total 20 subnets are needed with maximum 260 hosts per subnets. Can 255.255.255.0 subnet mask be used in this?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 862 (ET: BUET)]*
- **Find Network address, Valid Host, Subnet mask and Broadcast address from 172.16.128.120/25.** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 867 (ET: BUET)]*
- **What is the range of class C IPv4 address? Suppose, Class C network has four subnets. How many usable PC needed each subnet?** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875-876 (ET: BUET)]*
- **(a) What is the subnet mask of 10.2.1.3/26 and What is the usable number of IP address on network that has a 26 mask?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886 (ET: N/A)]*
- **172.168.128.0/20 এর Broadcast Address বের কর এবং কতগুলো Computer (Host) Connect করা যাবে?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*
- **Suppose a network with IP address 192.16.0.0 is divided into 2 subnets, find number of hosts per subnet. Also for the first subnet, find- (i) First Subnet address (ii) First host address (iii) Last host address (iv) Broadcast address** *[BAUST Assistant Programmer 2021 compact it 919 (ET: N/A)]*
- **Find the Subnet mask from the following IP: 192.168.3.0/22** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*
- **VLSM Subnetting. Given an IP address, 192.168.0.0/20 For creating 4 subnets department of A, B, C, D with 2000, 1000, 6000 and 8000 hosts, find out every department first and last IP address. Also write the subnet mask of q.x.y.z/notation.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 927 (ET: CTI)]*
- **You are given a IP address 172.16.20.0/25 have four subnets. For each department find the following information. (CSE, EEE, IPE, PME)** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*
- **Using the IP address 192.168.10.0/23 find out- (i) Subnet/First address (ii) Last Address (iii) Subnet mask** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*
- **Consider the IP address 10.20.30.0/25 now answer the below question: (i) What is the subnet mask of the above IP address? (ii) How many host per subnet have? (iii) What is the Broadcast address of this 10.20.30.0/3 IP address?** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **২. 192.168.10.0/28 এর জন্য সাবনেট মাস্ক হবে কোনটি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **A IP Address is: 172.16.128.120/25 now answers the following questions: (i) What is the network address of this IP? (ii) What is the subnet mask? (iii) What is the broadcast address? (iv) How many connection is possible in this network?** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*
- **(a) A IP address is 172.20.0.0/27. How many subnets and hosts per subnet?** *[National University Assistant Programmer 2020 compact it 977 (ET: DU)]*
- **Given IP address 172.16.128.120/25 what is the subnet mask, network address, broadcast address and total usable host in this network?** *[NACTAR Assistant Instructor (ICT) 2020 compact it 991 (ET: N/A)]*
- **Given IP address is 172.168.10.0/24, administrator wants to create 32 subnets, then find out sub netmask, number of address of each subnet, first and last address of subnet 1, first and last address of subnet 32.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1012 (ET: DU)]*
- **Given IP Address 180.79.35.5/24, Find the (i) Network address (ii) Broadcast address (iii) Subnet mask (iv) Total valid host (v) IP address class** *[PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1043 (ET: BUET)]*
- **(b) Find subnet of 172.16.2.1/22 which will be applicable for your office room having 50 and 23 PCs. Also find the first and last usable ip addresses along with board cast address.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1141 (ET: N/A)]*
- **Find the subnet and host number of 255.255.240.0** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Find subnet mask and number of host on each subnet mask at a class B IP address is 172.16.2.1/23.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1168 (ET: N/A)]*
- **Find Network Address, Broadcast Address, Net mask, valid host of the IP address is: 192.16.13.0/30** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1176-1177 (ET: N/A)]*
- **Given an IP address is 240.133.10.20/8 Find out network address, number of host and subnet mask.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1192 (ET: N/A)]*
- **Calculate subnet mask and network address from the given IP address 192.168.5.44/26.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
- **How many subnets and hosts per subnet can you get from the network 172.20.0.0/27?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1226 (ET: N/A)]*
- **A block address is granted to a small organization. If one of the addresses is 205.16.37.39/28, what is the first and last address of the block?** *[Multiple Ministry Assistant Programmer 2017 compact it 1230 (ET: N/A)]*
- **Given an IP address 10.2.3.20/22, Find out the number of host and subnet mask.** *[BTCL Assistant Manager (Technical) 2017 compact it 1254 (ET: N/A)]*
- **(a) A network has been assigned to the IP address 200.1.2.0/24 It has 3 subnets. Determine the following for each subnet:** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 71]]*
- **Given IP address 10.10.0.0/16, you have divided the network into eight equal subnets. Find the subnet mask in dotted decimal and CIDR notation. Also find the first and last usable IP address of the third subnet.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 83]]*
- **Calculate the Network address, Broadcast address, Minimum host address, and Maximum host address of the following IP: 192.168.111.165/28** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 239]]*
- **A device in a network has an IP Address 172.16.128.120/25. Based on this information answer the following: [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 335]]*
- **Given a Sub net mask 255.255.255.240 and IP address 192.168.1.50. Then find the network address, usable host range and broadcast address.** *[North-West Power Generation Company Limited Assistant Manager (ICT); Date: 24 Feburary, 2024 Exam taker: BUET; GK:60, Written:40 [bitbox it book 372]]*
- **Given the IP address 192.2.1.0/24** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 386-387]]*
- **Given an IP address: 212.15.180.0/24 and wants to divide into 16 subnet.** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 401]]*
- **(b) What is a subnet? What benefits will you get using subnets for this office?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 324 (ET: BIBM)]*
- **What is subnet mask? Why it is used?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*
- **Explain why subnet mask is used?** *[Multiple Ministry Assistant Programmer 2017 compact it 1232-1233 (ET: N/A)]*

## Networking Devices (Hub, Switch, Router, Bridge, Gateway, Modem) (30, 18)

**What is it?** Network devices are the boxes that connect computers and pass data between them.

| Device | Layer | What it does |
|---|---|---|
| Repeater | 1 (Physical) | Cleans and boosts a weak signal to reach farther |
| Hub | 1 | Sends incoming data to **all** ports. Dumb, one collision domain |
| Bridge | 2 (Data Link) | Joins two LAN segments and filters by MAC address. Few ports |
| Switch | 2 | A smart multi-port bridge. Learns MAC addresses, sends data only to the right port |
| Router | 3 (Network) | Connects different networks and picks the best path by IP address |
| Gateway | 4–7 | Connects networks that use *different protocols* (a translator) |
| Modem | 1 | Converts digital data ↔ analog signal for phone/cable lines |
| NIC | 1–2 | The card that gives a computer its network port and MAC address |
| Access Point | 2 | Lets wireless devices join a wired LAN |

**Two important domains**
- **Collision domain:** a group of devices whose messages can crash into each other. A hub has **one** collision domain for all ports. A switch gives **each port** its own. So a 12-port switch makes 12 collision domains.
- **Broadcast domain:** the group that hears a broadcast message. Switches and hubs keep one broadcast domain. **Routers (and VLANs) break it.**

**Hub vs Switch vs Router (exam favourite)**
- Hub: shares bandwidth, sends to everyone, no intelligence.
- Switch: uses a MAC table, sends only to the target, full-duplex, faster.
- Router: uses IP addresses and routing tables, links different networks, blocks broadcasts.

**Router vs Gateway:** a router forwards packets between similar networks. A gateway converts protocols between different types of networks. In home use, the "default gateway" is just the router's LAN address.

**Proxy server:** sits between users and the Internet. It hides user IPs, caches pages and can filter websites.

**GfG extras:** a **brouter** works at Layer 2 and 3: it routes known protocols like TCP/IP and bridges the rest (rarely used now). A **firewall** watches traffic by security rules and can be hardware, software or both. A repeater is used, for example, to stretch Ethernet beyond 100 m. An access point does not route or hand out IPs. Hubs are obsolete and switches replaced them.

```mermaid
flowchart LR
  PC1["PC 1"] --> SW["Switch"]
  PC2["PC 2"] --> SW
  SW --> R["Router"]
  R --> M["Modem"]
  M --> I["Internet"]
```
PCs in the same LAN talk through the switch. Anything going outside passes through the router and then the modem to the Internet.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/network-devices-hub-repeater-bridge-switch-router-gateways/*

**Previous MCQ questions:**
- **What is the primary function of a Repeater in a computer network?** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 217]]*
- **Which command loads a new version of the Cisco IOS into a router** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Which device converts digital to analog signal?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*
- **নিচের কোনটি নেটওয়ার্ক ডিভাইস নয়? **Ans: Wi-Fi**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*
- **NIC Stands for–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **Which of the following is a device that is used to connect a number of LANs?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **A proxy server is used as the computer–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **A single switch port is considered as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **Which of the following statements is FALSE regarding a bridge?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Which of the following devices takes data sent from one network device and forward it to the destination node based on MAC address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Which layer 1 devices can be used to enlarge the area covered by a single LAN segment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
- **Using Loopbacks (plug) which task can be done from the given list?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*
- **Which information is wrong for Switch?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Which of the following statements about connecting device between LANs is accurate?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*
- **A system connects a server, two clients and a printer via LAN as shown in the figure below. This system provides access to the data stored in the server from the printer based on the commands issued by a client. If the availability of the server, each of the client and the printer is a, b and c, respectively, what is the availability of the system?** *[…
- **How many pairs of stations can simultaneously communicate on Ethernet LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **Device which converts digital signals into sound and sound from telephone handset into digital signals is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **Any hardware or software which is used to connect two devices by enabling them to communicate is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **What device separates a single network into two segments but lets the two segments appear as one to higher protocols?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **কোন device টি Broadcast traffic আটকাতে পারে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **Bridge is a ________ device.** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **Server machine is connected to—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*
- **Which of the following devices can be used to break-up a broadcast domain?** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*
- **A media converter is also known as a-** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*
- **A new LAN switch is installed with on fiber ports. Which of the following would a technician need on the new switch to allow compatibility to the existing fiber network?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*
- **The task of replacing hubs with switches reduces retransmissions by increasing which of the following?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*
- **Which of the following devices will segment a network and help cut down on network congestion?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*
- **Which of the following devices is used to extend the signal strength on network segment?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*
- **Which of following statements is connected with managed switch?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)]*
- **In a comparatively small organization if you want data forwarding among departments based on IP address which one of the following will be a better bet for networking?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*

**Previous Written questions:**
- **Describe the functions of a Switch and a Router and explain two key differences between these networking devices.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **Briefly describe the following network devices: Repeater, Hub, Bridge, Switch and Router.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 325 (ET: BIBM)]*
- **How many collision domians are created when you segment a network with a 12-port switch?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **Difference among Switch, Bridge and Router.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 524 (ET: MIST)]*
- **Differentiate between Collision Domain and Broadcast Domain in computer network. What is the function of DNS and DHCP?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 535 (ET: MIST)]*
- **What is gateway? Is router and gateway have any difference?** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **অথবা, (ক) ডেটা ট্রান্সমিশনে Router ও Gateway এর মধ্যে কোনটি অধিকতর সুবিধাজনক-মতামত ব্যক্ত করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 615 (ET: N/A)]*
- **Write the Difference among Network Switch, Hub and Router.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)], [DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)], [BMA Signal Assistant Engineer (Computer) 2021 compact it 933 (ET: BUET)]*
- **(iii) Router and Gateway এর ফাংশন লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 789 (ET: N/A)]*
- **Write down the difference between Hub and Switch.** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*
- **Wi-Fi access point বলতে কী বুঝানো হয়? Router and Switch -এর মধ্যে পার্থক্য লিখুন।** *[41th BCS 2021 compact it 883 (ET: N/A)]*
- **হাব, সুইচ ও রাউটার এর মধ্যে পার্থক্য লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*
- **(c) Briefly describe three devices using which different LANs can be connected.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*
- **(ক) Hub এবং Switch কী? কোনটির ব্যবহার সুবিধাজনক সপক্ষে যুক্তি দিন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1098 (ET: N/A)]*
- **Difference among HUB, Switch and Router.** *[DESCO Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **(a) What are the difference among Hub, Switch and Routers?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1144 (ET: N/A)]*
- **Difference between Router and Switch.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1151 (ET: KUET)]*
- **Describe about Hub, Switch and Router.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1214 (ET: N/A)]*

## IPv4 Addressing (Classes, Private/Public, Loopback) (16, 31)

**What is it?** An IP address is the "home address" of a device on a network. IPv4 uses 32 bits, written as four numbers (0–255) separated by dots, like `192.168.1.10`. In total there are about 4.3 billion addresses.

**Classes (old system)**

| Class | First octet | Default mask | Private range |
|---|---|---|---|
| A | 1 – 126 | 255.0.0.0 (/8) | 10.0.0.0 – 10.255.255.255 |
| B | 128 – 191 | 255.255.0.0 (/16) | 172.16.0.0 – 172.31.255.255 |
| C | 192 – 223 | 255.255.255.0 (/24) | 192.168.0.0 – 192.168.255.255 |
| D | 224 – 239 | — | Multicast |
| E | 240 – 255 | — | Research / reserved |

- Class A: 127 network numbers on GfG's table (0 and 127 are reserved, so 126 are normally used), 16,777,214 hosts each. Class B: 16,384 networks, 65,534 hosts each. Class C: about 2 million networks, 254 hosts each.
- Trick to remember the start bits: A = `0`, B = `10`, C = `110`, D = `1110`.

**Public vs private**
- **Public** IPs work on the Internet and are unique in the world.
- **Private** IPs (ranges above) work only inside a home or office. Routers use NAT to let them reach the Internet.

**Special addresses**
- `127.0.0.1` — **loopback** (also called *localhost*). A computer talks to itself. `ping 127.0.0.1` tests the TCP/IP software. The whole `127.0.0.0/8` block is reserved.
- `0.0.0.0` — "this host / unknown" address.
- `255.255.255.255` — **limited broadcast** (only the local network).
- Host part all `1`s — **directed broadcast**. Host part all `0`s — **network address**.
- `169.254.x.x` — **APIPA**, self-assigned when DHCP fails.

**Classful vs classless:** classful means the mask is fixed by the class. Classless (CIDR) lets you pick any mask, which wastes fewer addresses.

**Static vs dynamic IP:** a static IP is typed in by hand and never changes (good for servers). A dynamic IP is given by DHCP and can change.

**GfG extras:** classful addressing was used from 1981 to 1993 and then replaced by CIDR because fixed classes wasted addresses. The whole loopback block is `127.0.0.0 – 127.255.255.255`; `127.0.0.1` and `127.15.90.69` answer a ping, but `127.0.0.0` and `127.255.255.255` do not. The IPv6 loopback is `::1`. Link-local is `169.254.0.0/16`.

```mermaid
flowchart TD
  IP["IPv4 address, 32 bits"] --> N["Network part"]
  IP --> H["Host part"]
  N --> C["Class A / B / C decides the split"]
  H --> S["All 0s = network, all 1s = broadcast"]
```
The address has two parts. The class (or CIDR mask) decides where the line between them falls.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/introduction-of-classful-ip-addressing/; https://www.geeksforgeeks.org/computer-networks/what-is-a-loopback-address/; https://www.geeksforgeeks.org/computer-networks/private-ip-addresses-in-networking/*

**Previous MCQ questions:**
- **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **From the given table of IP addresses, identify which address is a Loopback address. Explain the reason behind your answer and mention the standard range of loopback addresses.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 382]]*
- **Which of the following TCP/IP address constitute the loopback address?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*
- **Which of the following TCP/IP address constitute the loopback address?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*
- **Which of the following cannot be used as a public IP address?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)], [Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*
- **Which one is Private IP address?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*
- **Which of the following is a private IP address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **Which one is the loopback address?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which of the following is not a valid IP address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **How many IP addresses can be assigned using IPv4 techniques?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **Class C IP address is for ________ bit network.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **উল্লেখিত কোনটি Private IP address?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **Which of the following TCP/IP addresses constitute the loopback address?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **192.168.1.100 এই IP address টি কোন class এর অন্তর্ভুক্ত?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*
- **Which class of IP address provides a maximum of only 254 host address per network ID?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Which of the following classes is the address 208.177.23.1?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*

**Previous Written questions:**
- **Check the valid IP address from the following table.** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)]*
- **Write down the private IP address rang for class B?** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*
- **Write range of private IP address Class A, B and C.** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **What are the private IP Ranges for the following IP classes? Class A, Class B and Class C** *[BBA Assistant Maintenance Engineer 12.07.2025 compact it 1431 (ET: BUET)]*
- **Which is Class C Default Subnet Mask?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is the primary motivation for classful IP address to classless IP addressing?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 316 (ET: N/A)]*
- **Write down the Public and Private IPv4 address for Class A, Class B and Class C.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*
- **Write Class A private IP range.** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **(খ) Classful এবং Classless IP address এর পার্থক্য কী? নিচের IP গুলোর Class নির্ণয় করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Write down the basic differences of the following:**
- **Convert the decimal IP address 192.168.101.5 into binary IP address. Fill-up the following in tabular form:** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 539 (ET: MIST)]*
- **What is IP address? Explain the necessity of IP address in network?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 564 (ET: N/A)]*
- **What is private IP range class A, B and C with maximum host of each class?** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*
- **In IPv4 show the network address and host address range of class A, B and C.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 656 (ET: N/A)]*
- **Mention the maximum number of networks and hosts used in Class A, B and C networks.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **What is the range of IPv4 address class A, B and C?** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **What is default subnet mask?** *[BARC Data Entry Officer 10.09.2022 compact it 702 (ET: N/A)]*
- **What is Public and Private IP?** *[IDRA Assistant Network Administrator 2022 compact it 728 (ET: N/A)]*
- **৯. ক্লাস C এর ডিফল্ট সাবনেট মাস্ক কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **What is private IP? List the class B private IP.** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*
- **Identify the IP address: (i) 192.168.1.1 (ii) 1.1.191.168** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **Write 3 private IP address range.** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Write down the Private IP address ranges of Class A, Class B, and Class C.** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 240]]*
- **Mention the public and private address ranges of IPv4 for class A, class B and class C.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 378]]*
- **Local loopback address কি? কোন কমান্ড ব্যবহার করে কানেক্টিভিটি টেস্ট করা হয়?** *[BTCL - JAM ( Technical) 05.04.2024 compact it 383 (ET: BUET)]*
- **How many bits need to identify an IP address in IPv4?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **Select the correct answer: (i) Which cannot IP address 172.16.28.0/16- (a) .0 (b) .1 (c) .255 (d) All (ii) Which at the follow Dynamically Assign Protocol? (a) DHCP (b) ARP (c) ICMP (d) TCP (iii) Which one is Private IP address? (a) 10.10.10.10 (b) 172.172.172.172 (c) 192.192.192.192 (d) All (iv) SSH Protocol port number is _____. (v) Which is the name…
- **Define IP 127.0.0.1, what is localhost?** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*
- **What is static IP Address and dynamic IP Address?** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*
- **১১. নিচের কোনটি লুপ ব্যাক আইপি এড্রেস?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **(c) What is loopback address of a computer?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*

## OSI Model (8, 31)

**What is it?** OSI (Open Systems Interconnection) is a 7-layer plan that explains how data travels from one computer to another. It was made by ISO. Each layer does one job and talks only to the layer above and below it.

**Memory trick (top to bottom):** *All People Seem To Need Data Processing.*
Application, Presentation, Session, Transport, Network, Data Link, Physical.

| # | Layer | Job | PDU (data unit) | Examples |
|---|---|---|---|---|
| 7 | Application | Gives network services to the user | Data | HTTP, FTP, SMTP, DNS |
| 6 | Presentation | Translates, compresses, encrypts | Data | SSL/TLS, JPEG, ASCII |
| 5 | Session | Starts, keeps and ends a conversation | Data | NetBIOS, RPC |
| 4 | Transport | End-to-end delivery, error and flow control | Segment (TCP) / Datagram (UDP) | TCP, UDP |
| 3 | Network | Logical (IP) addressing and routing | Packet | IP, ICMP, Router |
| 2 | Data Link | Physical (MAC) addressing, framing, error detection | Frame | Ethernet, Switch, Bridge |
| 1 | Physical | Sends raw bits on the wire | Bit | Cables, Hub, Repeater |

**Points examiners like**
- Layers 1–3 are the *network support* layers; layers 5–7 are *user support* layers; layer 4 links them.
- Sending: data goes *down* the stack and each layer adds a header (**encapsulation**). Receiving: it goes *up* and headers are removed (**decapsulation**).
- Router = Layer 3. Switch = Layer 2. Hub = Layer 1. Firewall (packet filter) = Layer 3/4.
- Flow control works at Layers 2 and 4. End-to-end encryption is done at Presentation/Transport layers.

**GfG extras:** protocol examples per layer — Physical: USB, SONET/SDH, hubs, repeaters, modems. Data Link: Ethernet, PPP, switches, bridges. Network: IP, ICMP, IGMP, OSPF, routers. Transport: TCP, UDP, SCTP. Session: RPC. Presentation: TLS/SSL, MIME. Application: FTP, SMTP, DNS, DHCP, HTTP/HTTPS.

```mermaid
flowchart TD
  L7["7 Application"] --> L6["6 Presentation"]
  L6 --> L5["5 Session"]
  L5 --> L4["4 Transport"]
  L4 --> L3["3 Network"]
  L3 --> L2["2 Data Link"]
  L2 --> L1["1 Physical"]
```
Data starts at the top on the sender's side and goes down to the wire. On the receiver's side, it climbs back up.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/open-systems-interconnection-model-osi/*

**Previous MCQ questions:**
- **How many layers are there in the software part of networking framework?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **Which of the followings is the Protocol Data Unit (PDU) for the application layer in the Internet stack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*
- **Major function of a transport layer in the OSI model is to perform** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Open System Interconnection (OSI) model has ________ layer.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*
- **Which layer of OSI determines the interface of the system with the user?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **The end-to-end delivery of the entire message is the responsibility of the ________ layer.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*
- **Which of the following BEST explains the functions of OSI layer 4?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*
- **Which of the following OSI layers handles the routing of data across segments?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- **Mention the layers of the OSI Model and the function of each layer.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **OSI মডেলের ৭টি স্তরের কাজ কি? এই সমগ্র স্তরগুলোর ভূমিকা কি?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **What is the OSI model? Explain the functions of each layer with examples.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **(b) Name the OSI layers and give one example of a cyber threat at any tree of those layers.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Write bottom to top OSI reference Model.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **How many Layers of OSI?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*
- **রাউটার OSI এর কোন লেয়ারে থাকে?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*
- **Write the name of OSI layers.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*
- **Write the name of OSI layers protocol for every layers.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*
- **Write down the OSI model.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*
- **What is OSI Model? Write all layer name sequence should be top to bottom or bottom to top.** *[DESCO Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*
- **(a) List down the layers of OSI model in top-down manner.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 480 (ET: N/A)]*
- **Which layer is used to link the network support layers and user support layers?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **What is the number for the Network layer and the support layer?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **(c) Write the all layers of OSI model.** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*
- **In order to prevent that the company decided to add end to end encryption techniques which layer of the OSI model is suitable to work in considering parameters like development time, software maintainability and development cost, Give reasons for your concepts.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 438 (ET: BIBM)]*
- **(a) What is OSI model? Explain how two computers can exchange information using the OSI model.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*
- **What is OSI model? Write different layers of OSI model.** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **(খ) Computer network এর OSI 7-Layer গুলো উদাহরণসহ লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*
- **Computer Network এ OSI Model এর Layer কয়টি?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **OSI Model এর কাজ কী? এর লেয়ারসমূহ কী কী?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 811 (ET: IBA)]*
- **What is OSI model? Write down the name of OSI model layer.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837 (ET: N/A)]*
- **Write down the functionality of OSI model.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1007-1008 (ET: DU)]*
- **OSI Model এর Layer গুলো বর্ণনা করুন।** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
- **(ক) OSI Model (Layer) এর সাতটি Layer কী কী? প্রথম দুটি সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1097-1098 (ET: N/A)]*
- **Describe the OSI layers. Draw a diagram to show the hierarchy when the data is transmitted or received.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1114 (ET: DU)]*
- **OSI model এর layer গুলোর নাম লিখ।** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
- **What is OSI model? Which layers are important for data transfer and user interaction?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*
- **Name OSI layer that transmitted bit stream to frames.** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213-1214 (ET: N/A)]*
- **Fill up the following protocol table by work at which layer?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 452 (ET: BUET)]*
- **What is PDU?** *[BARC Data Entry Officer 10.09.2022 compact it 702 (ET: N/A)]*

## Bandwidth, Data Rate, Delay & Noise (Nyquist, Shannon) (13, 26)

**What is it?** These ideas tell us *how fast* and *how much* data a link can carry and *how long* it takes.

**Basic terms**
- **Bandwidth:** the width of the frequency range (Hz) or the maximum bits per second (bps) of a link.
- **Throughput:** the *actual* data rate you get. It is always less than or equal to bandwidth.
- **Latency (delay)** = propagation + transmission + queuing + processing.
  - Propagation time = distance ÷ speed of signal.
  - Transmission time = message size ÷ bandwidth.
- **Bit rate** = bits per second. **Baud rate** = signal changes per second. `Bit rate = baud rate × bits per symbol`.
- **Signal-to-noise ratio (SNR)** = signal power ÷ noise power. In decibels: `SNR(dB) = 10 log10(SNR)`.

**Two famous formulas**

| Law | Channel | Formula |
|---|---|---|
| Nyquist | Noiseless | `C = 2 × B × log2(L)` (B = bandwidth, L = signal levels) |
| Shannon | Noisy | `C = B × log2(1 + SNR)` |

- Nyquist example: B = 3000 Hz, 2 levels → C = 2×3000×1 = 6000 bps.
- Shannon example: B = 1 MHz, SNR = 63 → C = 1,000,000 × log2(64) = 6 Mbps.
- Use Nyquist to find how many *levels* you need. Use Shannon to find the *upper limit* however many levels you use.

**Noise and distortion:** noise is unwanted signal (thermal, crosstalk, impulse). Attenuation is loss of strength. Distortion changes the shape of the signal.

**Useful conversions:** 1 Kbps = 1000 bps, 1 Mbps = 10⁶ bps, 1 Gbps = 10⁹ bps. 1 byte = 8 bits.

**GfG worked examples:** Nyquist: 3000 Hz, 2 levels → 6000 bps. To send 265 kbps over 20 kHz you need `log2(L) = 6.625`, so about 98.7 levels (round up to 128). Shannon: 3000 Hz with SNR 3162 → about 34,860 bps. Shannon: SNR 36 dB (= 3981) over 2 MHz → about 24 Mbps. Always convert dB to a plain ratio first: `SNR = 10^(dB/10)`.

```mermaid
flowchart LR
  S["Sender"] -->|"Transmission time"| L["Link"]
  L -->|"Propagation time"| R["Receiver"]
```
Transmission time is how long it takes to push all bits onto the link. Propagation time is how long one bit takes to travel across it.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/maximum-data-rate-channel-capacity-for-noiseless-and-noisy-channels/*

**Previous MCQ questions:**
- **In a network, the response and transit time is used to assess-** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **The abbreviation of bps stands for-** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **In a network, the response and transit time is used to assess—[ নেটওয়ার্কে রেসপন্স এবং ট্রানজিট টাইম কী মূল্যায়নের জন্য ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*
- **If the frequency spectrum of a signal has a bandwidth of 500Hz with the highest frequency is 600Hz. What should be the sampling rate according to the Nyquist theorem?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Assume we need to download text documents at the rate of 100 pages per second. A page is an average of 24 lines with 80 characters in each line and one character requires 8 bits. What is the required bit rate of the channel?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **What is the propagation time for a 2.5-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4 \times 10^8\text{ m/s}.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **What is the maximum data rate of a channel with a bandwidth of 200 KHz if we use four levels of digital signaling?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **Suppose we want to download text documents at the rate of 100 pages per second. Assume that a page consists of an average of 24 lines with 80 characters in each line. What is the required bit rate of the channel?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Consider a 50 Mbps satellite channel with a 500 milliseconds round top propagation delay. If the sender wants to transmit 1000 bit frames, how much time will it take for the receiver to receive the frame?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*
- **Assume we need to download text documents at the rate of 100 pages per sec. Each page contains an average of 24 lines with 80 characters in each line. If we assume that one character requires 8 bit, what is the required bit rate of the channel?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **Consider an extremely noisy channel in which the value of the signal-to-noise ratio is almost zero. For this channel, is the bandwidth is B then what is the channel capacity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **The bandwidth of a channel is 1MHz. The SNR for this channel is 63. What is the bit rate?** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **Maximum speed of voice band is ---** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*

**Previous Written questions:**
- **(ক) সংজ্ঞা লিখুন: (i) Propagation delay, (ii) Transmission delay.** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(b) List the factors that affect the performance of a network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1027 (ET: N/A)]*
- **ব্যান্ডউইথ (Bandwidth) বলতে কী বুঝায়?** *[সাধারণ জ্ঞান: বিজ্ঞান ও প্রযুক্তি, বিষয় কোড: ১০৪, মান: ৪০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **What are the propagation time and the transmission time for a 2.5-Kbyte message and if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4*10^8 m/s.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50…
- **Briefly mention the main रणनीति impairments in telecommunication channel. Considering these impairments explain which communication is better between analog and digital communication systems?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 674 (ET: N/A)]*
- **Nyquist math: See in Data Communication & Networking Chapter** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*
- **Suppose that a digitized TV picture is to be transmitted from a source that uses a matrix of 480 × 500 picture elements (pixels), where each pixel can take on one of 32 intensity values. Assume that 30 pictures are sent per second. (This digital source is roughly equivalent to broadcast TV standards that have been adopted). Find the source rate R (bps).…
- **One of the drawbacks of a small packet size is that a large function of link bandwidth is consumed by overhead bytes. To this end, supposed that the packet consists of P bytes and 5 bytes of header. Consider sending a digitally encoded voice source directly. Suppose the source is encoded a constant rate of 128 kbps. Assume each packet is entirely filled…
- **(ক) Bandwidth এবং Through put এর মধ্যে পার্থক্য কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*
- **The power of signal is 10\text{mW} and the power of the noise is 1\mu\text{W}; What are the values of \text{SNR} and \text{SNR}_{\text{dB}}?** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*
- **We need to send 265\text{ kbps} over a noiseless channel with a bandwidth of 20\text{kHz}. How many signal levels do we need?** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 652 (ET: BUET)]*
- **A telephone line normally has a bandwidth of 3000\text{ Hz} (300\text{ to } 3300\text{ Hz}) assigned foe data communications. The signal-to-noise ratio is usually 3162. Calculate the capacity for this channel?** *[RPGCL Assistant Manager (ICT) 2022 compact it 656 (ET: BUET)]*
- **Consider that a signal is transmitted over a channel of bandwidth 200kHz and the total path loss in the channel is found to be 60dB. The noise power per hertz at the receiver is- 100 dBm. Determine the required transmit power to achieve data rate of 40kb/s.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (E…
- **(গ) নিম্নে উল্লিখিত ডাটা ট্রান্সফার রেট গুলিকে bit/sec এর পরিণত করুন 50Mb/S; 10KB/S; 20MB/S; 10Kb/S.** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **What is the channel capacity for a teleprinter channel with a 300 Hz bandwidth and a signal-to-noise ratio of 3 dB?** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 719 (ET: N/A)]*
- **Using the Nyquist theorem, we can sample 12 million times/sec. Four–level signals provide 2 bits per sample, for a total data rate of 24 Mbps.** *[NESCO Assistant Manager (ICT) 2021 compact it 908 (ET: BUET)]*
- **In serial communication employing 8 data bits, a parity bit and 2 stop bits. What is the minimum band rate requested to sustain a transfer rate of 300 characters per second?** *[BAUST Assistant Programmer 2021 compact it 918 (ET: N/A)]*
- **Find signal bit per second bound rate 1000 and 16-QAM signal.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*
- **Channel capacity related math. (প্রশ্ন সংগ্রহ করা সম্ভব হয়নি)** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1038 (ET: BUET)]*
- **Consider a noiseless channel with a bandwidth of 3 KHz transmitting a signal with two signal levels. What is the maximum bit rate?** *[Multiple Ministry Assistant Programmer 2017 compact it 1232 (ET: N/A)]*
- **Data communication mathematical problems.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*
- **Question on data communication transmission and signal related math.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1441 (ET: BUET)]*
- **10Mbps bandwidth, average packet length 1500 bytes what is maximum packet arrival rate support without causing congestion.** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1430 (ET: BUET)]*
- **What is Total Latency for a 3-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 300\text{ km} and that light travels at 2 \times 10^8\text{ m/s}. Round Trip Time 50ms Queuing Time 5ms?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1320 (ET: DU)]*
- **Two math from data communication.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **(গ) Data communication-এর সাপেক্ষে bandwidth এবং troughput এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

## Routing & Routing Protocols (12, 18)

**What is it?** Routing is choosing the best path for a packet to travel from source to destination. A **router** does this job at Layer 3. It keeps a **routing table** with network, next hop and cost.

**Static vs dynamic**
- **Static routing:** the admin types the routes by hand. Simple, secure, no CPU use. But it does not adjust when a link fails. Good for small networks.
- **Dynamic routing:** routers learn routes automatically using a routing protocol and react to failures. Good for big networks.

**Two families**
- **IGP (Interior Gateway Protocol):** works *inside* one Autonomous System (AS). Examples: RIP, OSPF, EIGRP.
- **EGP (Exterior Gateway Protocol):** works *between* Autonomous Systems. Example: **BGP**.

An **Autonomous System (AS)** is a group of networks under one administration, like one ISP.

**Distance vector vs link state**

| Point | Distance Vector | Link State |
|---|---|---|
| Idea | "Routing by rumour": shares its table with neighbours | Every router learns the full map |
| Algorithm | Bellman-Ford | Dijkstra (SPF) |
| Examples | RIP, EIGRP (advanced) | OSPF, IS-IS |
| Problem | Count-to-infinity, slow to converge | Needs more CPU and memory |

**Key protocols**
- **RIP:** metric = hop count, max 15 hops (16 = unreachable), updates every 30 s.
- **OSPF:** metric = cost (based on bandwidth), uses areas, converges fast, runs on IP protocol 89.
- **EIGRP:** Cisco's protocol. Metric uses bandwidth and delay (and optionally load, reliability).
- **BGP:** path-vector protocol of the Internet. Uses TCP port 179 and the **AS-path** to choose routes.

**Routing vs forwarding:** routing *builds* the table (control plane). Forwarding *uses* the table to move each packet (data plane).

**GfG extras:** protocols are grouped as **distance vector** (RIP, counts hops, simple but slow to converge), **link state** (OSPF, keeps a neighbor table, topology table and routing table, converges fast but uses more resources) and **hybrid** (EIGRP, mixes both). RIP suits small networks; OSPF suits large ones. BGP is the only exterior gateway protocol in use.

```mermaid
flowchart LR
  PC["PC 1"] --> R1["Router R1"]
  R1 -->|"Best path"| R2["Router R2"]
  R1 -.->|"Backup path"| R3["Router R3"]
  R2 --> S["Server"]
  R3 -.-> S
```
R1 checks its routing table and sends the packet along the cheapest path. If R2 fails, a dynamic protocol switches to the backup via R3.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/classes-of-routing-protocols/; https://www.geeksforgeeks.org/computer-networks/what-is-routing/*

**Previous MCQ questions:**
- **An Ethernet LAN using the OSPF protocol with five attached routers can be called a _______ network.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Which of the following pairs is an example of intra-domain routing protocols?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Count-to-infinity problem occurs in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **Which of the following pairs is an example of routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*
- **Which of the following pairs is an example of intra-domain routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **Distance vector routing algorithm is a dynamic routing algorithm. The routing tables in distance vector routing algorithm are updated ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **কোন Routing Protocol এ Dijkstra Algorithm ব্যবহার করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Routing is clearly the major issue for:** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **Which of the following is the metric used for OSPF?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **Which of the following describes a routing table that needs to be maintained manually?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*
- **How the router makes decisions for SQL server database logs?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*
- **Which of the following routing protocols uses As-path as one of the methods to build the routing table?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*

**Previous Written questions:**
- **A BGP router receives multiple routes to the same destination network from different neighboring autonomous systems. The available routes are given in the following table, containing Path, LOCAL_PREF, AS_PATH, ORIGIN, and MED values. Using the standard BGP best-path selection rules, analyze the attributes in the given order and determine which path will…
- **Static route Configuration: Configure R0 to reach PC1 you can assume any Vendor, Cisco, Huawei, juniper** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*
- **What is OSPF? Briefly Explain.** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1358 (ET: BUET)]*
- **Which of the following is a pair of routing protocol?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **BGP is __________ protocol.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **BGP stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **Which routing protocol use Dijkstra Algorithm?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is Routing? Explain different types of Routing? Why using benefit of an Adhoce routing? Which routing algorithm is used in shortest path algorithm?** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 525 (ET: MIST)]*
- **(b) Distinguish between routing and forwarding. What are the advantages of net specific routing over host specific routing?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **Consider the following routing table at an IP router:** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 461 (ET: BUET)]*
- **Define distance Vector and Link state routing protocols.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*
- **What are static and dynamic routing? Given their relative advantages.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*
- **What is Routing? Write down the difference between static routing and dynamic routing.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837-838 (ET: N/A)]*
- **Name of the Algorithm RIP, OSPF and EIGRP routing protocol.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 838 (ET: N/A)]*
- **What is Autonomous system? What is the difference between Link state routing protocol and Distance vector routing protocol?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 838-839 (ET: N/A)]*
- **Cost calculation of EIGRP formula.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839 (ET: N/A)]*
- **Given a totology of distance vector routing. Find the table of each node for the 1^{\text{st}} route.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859-860 (ET: N/A)]*
- **What is difference between link state routing and distance vector routing?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

## Transmission Media & Cabling (14, 15)

**What is it?** Transmission media is the path that carries signals from sender to receiver.

**Two big groups**
- **Guided (wired):** signal follows a cable. Twisted pair, coaxial, optical fiber.
- **Unguided (wireless):** signal travels through air or space. Radio, microwave, infrared, satellite.

| Medium | Speed / distance | Notes |
|---|---|---|
| UTP (Cat5e) | 100 Mbps–1 Gbps, 100 m | Cheap, common LAN cable, RJ-45 connector |
| STP | Same, less noise | Has a metal shield, costs more |
| Coaxial | Up to 10 Mbps (LAN), 185–500 m | BNC connector, used in cable TV, old Ethernet |
| Fiber | Gbps to Tbps, km | Light pulses, no interference |

**Why are wires twisted?** Twisting cancels electromagnetic noise (crosstalk) between the pair.

**Cat cables:** Cat5 = 100 Mbps, Cat5e/Cat6 = 1 Gbps (Cat6 up to 10 Gbps for short runs), Cat6a = 10 Gbps.

**Ethernet naming (older standards)**
- `10Base5` = 10 Mbps, baseband, 500 m (thick coax).
- `10Base2` = 10 Mbps, baseband, 185 m (thin coax, BNC).
- `10BaseT` = 10 Mbps, twisted pair, 100 m.
- `10BaseF` = 10 Mbps over fiber.
- **IEEE 802.3** is the Ethernet standard.

**Cable types by use**
- **Straight-through:** connects *different* devices (PC ↔ switch).
- **Crossover:** connects *similar* devices (PC ↔ PC, switch ↔ switch).
- **Rollover/console:** connects a PC's COM port to a router's console port.

**Baseband vs broadband:** baseband uses the whole cable for one digital signal. Broadband splits the cable into channels and can carry many signals at once.

**Line of sight:** microwave and satellite links need a clear straight path between antennas.

**GfG extras:** UTP is the cheapest guided medium but attenuates over distance; STP has a metal shield, costs more and is bulkier. Coaxial cable supports both baseband and broadband, and is used for cable TV and CCTV. Wireless bands: radio 3 kHz–300 GHz (omnidirectional, passes through walls), microwave 1–300 GHz (line of sight, hurt by weather), infrared 300 GHz–400 THz (short range, cannot pass obstacles).

```mermaid
flowchart TD
  M["Transmission Media"] --> G["Guided"]
  M --> U["Unguided"]
  G --> TP["Twisted pair"]
  G --> CX["Coaxial"]
  G --> FB["Optical fiber"]
  U --> RD["Radio / Microwave / Satellite"]
```
Wired media guide the signal along a cable. Wireless media send it through open space.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/types-transmission-media/*

**Previous MCQ questions:**
- **A path for carrying signals between a source and a destination is known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*
- **Which of the following medium is used for broadband local networks?** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **Which one transfers data at the highest speed?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **Which of the following medium is used for broadband local networks?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **Typical data transfer rates in LAN are of the order of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **(b) Which transmission medium is usually used in a LAN? What is its maximum length and bit rate? Write the name of data at different layers of the TCP/IP model.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 236]]*
- **The BNC connector is a miniature quick connect/disconnect connector that is used for ________ cable.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which of the following cables is used to connect multiple layer 2 switches?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*
- **Which of the following devices uses the IEEE 1394 standard?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*
- **Which of the following communication medium requires ‘line-of-sight’?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*
- **Which one of the following have higher bandwidth?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*
- **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*
- **Which of the following wiring standards would most likely be used to connect a single network node to a switch?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*

**Previous Written questions:**
- **Straight through connection vs Crossover connection.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*
- **Which transmission medium is used in LAN? Write their maximum length and capacity (bps).** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1452 (ET: N/A)]*
- **IEEE __________ Standard used Ethernet LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is the connector name copper cable in LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **What are the different types of transmission media used for data communication? Explain their advantages and disadvantages.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 326 (ET: BIBM)]*
- **Difference between Guided and Unguided media. Difference between STP and UTP. Why using benefit UTP instead of STP?** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 523 (ET: MIST)]*
- **What is the main benefit of broadband transmission system compared to baseband? What is the attenuation of transmission media? Distinguish between twisted pair, co-axial cable and fiber optics in tabular form.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*
- **Why we used straight-through and cross cable with example?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*
- **(খ) Fiber optic cable, Twisted pair cable এবং Co-axial cable এর সুবিধাগুলো বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 629 (ET: N/A)]*
- **What happens when you use cables longer than the prescribed length in a network?** *[BOF Assistant Programmer 2022 compact it 732 (ET: MIST)]*
- **(ii) ব্যাখ্যা করুন: (a) 10Base5 (b) 10BaseF** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 789 (ET: N/A)]*
- **Explain 10baseT.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839 (ET: N/A)]*
- **Which media transfer data with higher bandwidth? Advantages of this media.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843 (ET: N/A)]*
- **(a) What are the problems that transmission lines suffer from? Briefly describe any one of them.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026-1027 (ET: N/A)]*
- **Explain 10Base2, 10Base5, 10BaseT and Ethernet.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1276-1277 (ET: N/A)]*

## Networking Basics, Internet & Protocols (11, 16)

**What is it?** A **computer network** is a group of computers and devices linked together to share data, files, printers and Internet access.

**Key terms**
- **Node:** any device on a network (PC, printer, router).
- **Link:** the connection between two nodes.
- **Protocol:** a set of rules for communication, like a common language. Examples: TCP, IP, HTTP.
- **Bandwidth:** how much data a link can carry per second.
- **Latency:** the delay for data to arrive.
- **Backbone:** the high-speed main cable/link that joins smaller networks.
- **Internetworking:** joining many networks. The **Internet** is the biggest one.
- **ISP:** the company that gives you Internet access.
- **WWW:** the system of web pages linked with hyperlinks. It is not the same as the Internet.
- **URL:** the address of a web page, e.g. `https://example.com/page`.
- **Web server:** a computer that stores websites and sends pages when asked.

**Why use a network?** Share resources, save cost, fast communication, central backup. **Demerits:** security risks, setup cost, one failure can affect many.

**Types of transmission**
- **Unicast:** one to one. **Broadcast:** one to all. **Multicast:** one to a chosen group.

**Short history:** ARPANET (1969) was the first packet-switched network and the parent of the Internet. TCP/IP was adopted on 1 January 1983.

**Network performance depends on:** bandwidth, latency, traffic load, number of hops, hardware quality, errors and protocol overhead.

**Full forms often asked:** DHCP = Dynamic Host Configuration Protocol; ARP = Address Resolution Protocol; DNS = Domain Name System; NAT = Network Address Translation; MAC = Media Access Control; HTTPS = Hypertext Transfer Protocol Secure; SSL = Secure Sockets Layer; bps = bits per second; NIC = Network Interface Card.

```mermaid
flowchart LR
  A["Computer A"] -->|"Protocol rules"| M["Medium (cable or air)"]
  M -->|"Protocol rules"| B["Computer B"]
```
Both sides follow the same protocol so they understand each other, whatever the medium is.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/basics-computer-networking/; https://www.geeksforgeeks.org/computer-networks/introduction-to-basic-networking-terminology/*

**Previous MCQ questions:**
- **Set of rules is called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **ARPANET stands for-** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **কম্পিউটারকে নিম্নলিখিতভাবে Internet এর সাথে সংযুক্ত করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **কোনটি প্রথম Network?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses is Bangladesh”- In which case is the above true?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*
- **Which one acts as the backbone of global village?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses in Bangladesh,”- In which case is the above true?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*
- **Rules used to establish & maintain communication is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*
- **Which of the following does not require a computer for transmission?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*
- **Short Questions: 5\*2=10** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 240]]*
- **a) Write full form: DHCP and ARP** *[Financial Reporting Council Bangladesh Post: Junior IT Manager; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 402]]*

**Previous Written questions:**
- **Give answer of the following question:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1161 (ET: BUET)]*
- **Write short note: Network, Protocol, link, gateway, Node.** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*
- **(b) Define following terms: (i) Bandwidth (ii) Latency (iii) MAC Address (iv) IP address** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 491 (ET: N/A)]*
- **Write short note: (i) web server (ii) ISP (iii) Router (iv) Search Engine** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*
- **What is Interface protocol?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **(ক) সংজ্ঞা লিখুন: WWW, URL, HTTP, IP Address, Router.** *[Software Assistant Programmer 13.10.2022 compact it 708 (ET: N/A)]*
- **What is computer network?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **How to works networks?** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*
- **Short Question: a) What are the protocol for connectionless and connection oriented? b) Why UTP cable are twisted? c) What are the main requirement of optical fiber splicing? d) Why use subnet mask? e) What the major difference between multicast and broadcast?** *[BPDB Assistant Engineer (CSE) 2021 compact it 816 (ET: BUET)]*
- **Name of the Following figure:** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*
- **(a) Write a brief history of the internet. How to access to the internet?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1028-1029 (ET: N/A)]*
- **(b) Define computer network. Sate some merits and demerits of a computer network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1029 (ET: N/A)]*
- **Write short note: Node, Backbone, Router and Gateway.** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1049 (ET: BUET)]*
- **Explain the terms Domains, Bandwidth, Broadcast and Multicast.** *[Multiple Ministry Assistant Programmer 2017 compact it 1232 (ET: N/A)]*
- **a) Briefly discuss what a computer network means.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*
- **Write the full form of the protocols: NAT, DHCP, MAC, TCP-IP, HTTPS** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

## Email Protocols (SMTP, POP3, IMAP) (16, 11)

**What is it?** Email is a message sent over the Internet from one mailbox to another. Different protocols handle *sending* and *receiving*.

**Email address:** `username@domain`. The `@` symbol is a must. In `abc@xxx.bd`, `xxx.bd` is the domain (the mail server's name).

| Protocol | Job | Port |
|---|---|---|
| **SMTP** (Simple Mail Transfer Protocol) | *Sends* mail (client → server, server → server) | 25 (587 for secure submission) |
| **POP3** (Post Office Protocol v3) | *Receives* mail. Downloads it and usually deletes it from the server | 110 (995 secure) |
| **IMAP** (Internet Message Access Protocol) | *Receives* mail. Keeps it on the server and syncs many devices | 143 (993 secure) |

**Easy memory:** SMTP = **S**end. POP3/IMAP = **P**ick up.

**POP3 vs IMAP**
- POP3: download-and-delete, works offline, one device.
- IMAP: mail stays on server, folders sync everywhere, good for phone + laptop.

**CC and BCC**
- **TO:** main receiver. **CC (Carbon Copy):** others get a copy and everyone can see them. **BCC (Blind Carbon Copy):** receiver gets a copy but the name is hidden from all others.

**MIME:** SMTP only sends plain text. MIME (Multipurpose Internet Mail Extensions) lets email carry pictures, songs and files by encoding them as text.

**Layer:** email protocols work at the **Application** layer. SMTP uses TCP.

**GfG extras:** SMTP commands include `HELO`, `MAIL FROM`, `RCPT TO` and `DATA`, and it reports delivery errors. POP3 commands: `LOGIN`, `STAT`, `LIST`, `RETR`, `DELE`, `QUIT`; it offers no server-side search. IMAP can search mail and keep many mailboxes, and several clients can use it at once.

```mermaid
sequenceDiagram
  participant S as Sender client
  participant SM as Sender mail server
  participant RM as Receiver mail server
  participant R as Receiver client
  S->>SM: SMTP send
  SM->>RM: SMTP relay
  R->>RM: POP3 or IMAP fetch
```
The sender pushes mail out with SMTP. The receiver pulls mail in with POP3 or IMAP.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/email-protocols/; https://www.geeksforgeeks.org/computer-networks/imap-vs-pop3-vs-smtp/*

**Previous MCQ questions:**
- **An email address has a user name, the @ symbol and the ________ computer's Name** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **Which protocol is used to send emails? [ ইমেইল পাঠানোর জন্য কোন প্রোটোকল ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*
- **Which of the following protocols is used for receiving e-mails?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **In an email address "abc@xxx.bd", the portion 'xxx' indicate** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*
- **An email contains a textual birthday greeting, a picture of a cake, and a song. The order is not important. What is the Content-type?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **Which symbol must remain in e-mail address?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*
- **What is the full form of SMTP?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **Consider the activities A1, A2 and A3 related to email:** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **নিচের কোনটি E-mail protocol?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **E-mail service এর সাথে সম্পর্কযুক্ত কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **POP3 is a protocol for-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **Email service এর সাথে কোনটি সম্পৃক্ত?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Email is a protocol of following layer-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **Email is a protocol of the following layer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*
- **POP3(Post Office Protocol V3) is a protocol for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **What is SMTP?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **What is ICMP, SMTP, POP server, Boot loader and Clustering?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **Sinthia wants to send an email to her friend (Afsana). He sends the email through application and transport layer.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1323 (ET: DU)]*
- **Difference between: (i) SMTP and SNMP (ii) HTTP and HTTPs** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*
- **Which protocol is used for email received?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **(a) Distinguish the purpose of SMTP and IMAP in email communication.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 688 (ET: N/A)]*
- **Email এর ক্ষেত্রে CC এবং BCC এর অর্থ কি বুঝায়?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*
- **Which of the following is correct email formate? (a) compact@webmail.com (b) compact@webmail@com (c) compact.webmail.com (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **E-mail পাঠানো এবং রিসিভ করার জন্য একটি করে প্রোটোকলের নাম লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*
- **Which protocol provides e-mail facility amount different hosts?** *[BSEC Assistant Director (MIS) 2021 compact it 937 (ET: IBA)]*
- **ই-মেইল করার ক্ষেত্রে TO, CC ও BCC কোন ব্যবহার করা হয়?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 945 (ET: N/A)]*
- **(a) What is SMTP? How SMTP works?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*

## TCP & UDP (Transport Layer) (7, 19)

**What is it?** The Transport layer moves data between *programs* on two computers. Two main protocols do this: TCP and UDP. They use **port numbers** to find the right program.

| Point | TCP | UDP |
|---|---|---|
| Full form | Transmission Control Protocol | User Datagram Protocol |
| Connection | Connection-oriented (handshake first) | Connectionless |
| Reliability | Reliable: acknowledgements, retransmission | Not reliable, no guarantee |
| Order | Delivers in order | May arrive out of order |
| Speed | Slower (more overhead) | Faster (8-byte header) |
| Flow/congestion control | Yes | No |
| Used for | Web, email, file transfer | Video/voice streaming, DNS, DHCP, games |

**Rule of thumb:** need every byte correct → TCP. Need speed and can lose a bit → UDP. A live video stream uses UDP.

**TCP 3-way handshake (to open a connection)**
1. **SYN** — client says "I want to talk, my sequence number is x".
2. **SYN-ACK** — server says "OK, I got it, here is my number y".
3. **ACK** — client confirms. Now data can flow.

**Closing:** four steps using FIN and ACK.

**Other TCP features**
- **Segmentation:** big data is cut into segments, each with a sequence number.
- **Flow control:** the *sliding window* stops a fast sender from flooding a slow receiver.
- **Congestion control:** slow start and congestion avoidance reduce speed when the network is crowded.
- **Multiplexing:** many apps share one IP using different ports.

**Both** work at layer 4. TCP data unit = *segment*. UDP data unit = *datagram*.

**GfG extras:** TCP header is 20–60 bytes (variable); UDP header is a fixed 8 bytes. TCP treats data as a continuous byte stream; UDP treats each message on its own. Handshake numbers, as GfG shows: client SYN `seq=1000` → server SYN-ACK `seq=5000, ack=1001` → client ACK `seq=1001, ack=5001`. Each side adds 1 to the other's sequence number.

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  C->>S: SYN (seq = x)
  S->>C: SYN-ACK (seq = y, ack = x+1)
  C->>S: ACK (ack = y+1)
  Note over C,S: Connection established
```
Three messages set up a reliable channel before any real data is sent.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/differences-between-tcp-and-udp/; https://www.geeksforgeeks.org/tcp-3-way-handshake-process/*

**Previous MCQ questions:**
- **Handshaking procedure takes place in ________.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*
- **A receiving host has failed to receive all of the segments that is should acknowledge what can the host do the improve the reliability of this communication session?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*
- **কোনটি UDP protocol use করে?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*
- **TCP দিয়ে কোনটি বোঝানো হয়?** *[BCIC Assistant Programmer 2022 compact it 61 (ET: BUET)]*
- **________ Provides a connection oriented reliable service for sending message.** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **Which of the following transport protocols should be used to avoid retransmitting lost packets?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*

**Previous Written questions:**
- **A client needs to send 4000\text{ bytes} of data to a database server. The client divides the data into packets of 500\text{ bytes} each. The sequence number of the first packet is 3001. After 2500\text{ bytes} have been successfully sent, 2 packets are lost/failed. Assuming TCP cumulative ACK, complete the following table:** [BSCCPL AME 21-08-2026 (BUET)]
- **(b) Distinguish between TCP and UDP protocols.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886 (ET: N/A)], [Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)], [BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*
- **Show the pictorial representation of TCP 3-way handshaking protocol for establishing a connection between a server and a client.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*
- **What is the deference between TCP and UDP?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **3-way handshake protocol for TCP connection using diagram.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 403 (ET: N/A)], [BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 876-877 (ET: BUET)]*
- **Write a TCP/UDP used service name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **Difference between TCP and UDP. Distinguish between Cat5 and Cat6. Difference among exFAT, FAT32 and NTFS.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 523 (ET: MIST)]*
- **Show a 3-way handshake protocol in TCP connection established using a diagram.** *[BICIC Assistant Programmer 2022 compact it 630 (ET: BUET)]*
- **Differecne between TCP and UDP.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 658 (ET: N/A)]*
- **What is UDP protocol? UDP is reliable or not? Explain why or why not?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 754 (ET: N/A)]*
- **The primary function of the Transmission Control Protocol (TCP). TCP performs six basic functions. What are the basic function performing by TCP?** *[BTRC Assistant Director (Technical) 2021 compact it 807-808 (ET: IBA)]*
- **(c) What is purpose of routers? How congestion control works in the TCP?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886-887 (ET: N/A)]*
- **What is a TCP Three-way handshaking step?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*
- **The primary function of the Transmission Control Protocol (TCP) is to turn an unreliable network into a reliable network that is free from lost and duplicate packets. What are the functions performed by TCP to make a network more reliable?** *[Sonali & Janata Bank Officer (IT) 2020 compact it 990 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N…
- **a) A live video stream will be transmitted. Which Transport layer protocol will you use and why?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*
- **(c) What is TCP protocol? How does it work?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1125-1127 (ET: N/A)]*
- **Write down difference between TCP and UDP with write down some TCP and UDP protocols.** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Write the difference between TCP and UDP.** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 241]]*
- **a) Explain Three-Way Handshaking in TCP Protocol.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

## IPv6 Addressing (13, 13)

**What is it?** IPv6 is the newer Internet address system. IPv4 has only about 4.3 billion addresses, and they ran out. IPv6 has 128-bit addresses, which gives about 3.4 × 10³⁸ addresses.

**Format:** eight groups of four hex digits separated by colons.
`2001:0db8:0000:0000:0000:ff00:0042:8329`

**Shortening rules**
1. Remove leading zeros in each group: `0db8` → `db8`.
2. Replace *one* run of all-zero groups with `::`.
Result: `2001:db8::ff00:42:8329`.

**IPv4 vs IPv6**

| Point | IPv4 | IPv6 |
|---|---|---|
| Size | 32 bits | 128 bits |
| Written as | Decimal, dots | Hex, colons |
| Header | Variable (20–60 bytes) | Fixed 40 bytes |
| NAT | Needed | Not needed (plenty of addresses) |
| Security | Optional IPsec | IPsec built in |
| Broadcast | Yes | No (uses multicast) |
| Configuration | Manual or DHCP | SLAAC or DHCPv6 |

**Address types**
- **Unicast:** one device. **Multicast:** a group (`ff00::/8`). **Anycast:** the nearest of several devices. IPv6 has **no broadcast**.
- **Link-local:** starts with `fe80::/10`. Works only on the local link. Every IPv6 interface has one.
- **Global unicast:** starts with `2000::/3`. Public Internet addresses.
- **Loopback:** `::1`.

**Auto-configuration**
- **SLAAC (stateless):** the host builds its own address from the router's prefix plus its interface ID (often based on the MAC address, EUI-64).
- **Stateless DHCPv6:** gives only extra info like DNS. **Stateful DHCPv6:** gives the full address too.

**Transition:** *tunneling* wraps an IPv6 packet inside IPv4. *Dual stack* runs both together.

**GfG extras:** about 340 undecillion addresses. The first 64 bits are the network part (48-bit global routing prefix + 16-bit subnet ID). The last 64 bits are the interface ID. The IPv6 header has no checksum. Multicast addresses are used only as destinations.

```mermaid
flowchart LR
  H["Host"] -->|"Router advertisement (prefix)"| R["Router"]
  R --> H
  H --> A["Builds own IPv6 address (SLAAC)"]
```
The router announces the network prefix. The host adds its own interface ID and gets a full address without a server.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/what-is-ipv6/; https://www.geeksforgeeks.org/computer-networks/ipv6-addressing-format-and-conventions/*

**Previous MCQ questions:**
- **How long is an IPv6 address?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **IPv6 does not support which of the following addressing modes?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **The IPv4 is encapsulated to IPv6 which is known as ______.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **How many bits of IPv6 address?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*
- **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*
- **How long is an IPv6 address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*
- **How many bits in IPv6?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **An IPv6 basic header is fixed as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **How many bit addresses of IPv6 version?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **একটি IPv6 address এর দৈর্ঘ্য কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **What is not the advantage of IPv6 over IPv4?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*
- **How long is an IPv6 address?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Which of the following is the number of bits used for IPv6?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- 4B:30:10:21:2A:1B, 4C:20:1B:2E:08:E7 Identify which of the given IPv6 addresses represent Unicast and Multicast communication, and determine whether any of them represents a Broadcast address. Explain your answer based on the IPv6 addressing rules. [BSCCPL AME 21-08-2026 (BUET)]
- A host is connected to an IPv6 network and needs to configure its own IPv6 address automatically using Stateless Address Autoconfiguration (SLAAC). Arrange the steps in the correct order and explain the purpose of each step. [BSCCPL AME 21-08-2026 (BUET)]
- **(a) What are the differences between IPv4 and IPv6, and why is IPv6 considered more secure?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **How many bits in IPv4 and IPv6 address? Why NAT is not required in IPv6?** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 398 (ET: BUET)]*
- **(ক) IP Address কী? IPv4 এবং IPv6 এর মধ্যে চারটি প্রধান পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*
- **(a) Differentiate between IPV4 and IPV6.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)], [BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)], [WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)], [BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET:…
- **IPv4 and IPv6 how many bits and Why is NAT not needed in IPv6?** *[RPGCL Assistant Manager (ICT) 2022 compact it 652 (ET: BUET)]*
- **IPv6 address কত বিটের?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **What is the difference between stateful DHCPv6 and stateless DHCPv6?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840-841 (ET: N/A)]*
- **What is DHCPv6?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*
- **Explain IPv6 link local address and multicast address.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843 (ET: N/A)]*
- **Write down the difference between IPv4 and IPv6.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1122-1123 (ET: BREB)]*
- **How many bits for IPv6? Write an example IPv6?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1150 (ET: KUET)]*

## DHCP & APIPA (10, 13)

**What is it?** **DHCP** (Dynamic Host Configuration Protocol) hands out network settings to devices automatically. Without it, someone would have to type an IP address on every device by hand.

**What it gives:** IP address, subnet mask, default gateway, DNS server address and a *lease time* (how long the address is yours).

**Why use it?** No manual typing, no duplicate IPs, easy to manage. The downside of manual (static) IPs: mistakes, conflicts and much work.

**The DORA process**
1. **Discover** — the new device shouts "Is there a DHCP server?" (broadcast).
2. **Offer** — the server replies "You can use this IP".
3. **Request** — the device says "I will take that one" (still broadcast).
4. **Acknowledge** — the server confirms. The lease starts.

**Facts to remember**
- Uses **UDP**. Server port **67**, client port **68**.
- The Discover message is a **broadcast**.
- A **DHCP scope** is the pool of addresses the server can give. Some addresses are **reserved/excluded** for servers and printers.
- A **DHCP relay** forwards requests when the server is on another network.
- DHCP works at the Application layer.

**APIPA (Automatic Private IP Addressing)**
If no DHCP server answers, Windows gives itself an address in `169.254.0.0/16`. Such a device can talk only to others on the same local network, not to the Internet. Seeing `169.254.x.x` usually means "DHCP is not working".

**Two networks with the same DHCP range:** when two offices using `192.168.0.0/24` are joined, IP conflicts happen. Fix by using different ranges or subnets.

```mermaid
sequenceDiagram
  participant C as Client
  participant S as DHCP Server
  C->>S: DISCOVER (broadcast)
  S->>C: OFFER (IP and lease)
  C->>S: REQUEST
  S->>C: ACK
```
The four messages spell DORA. After the ACK, the device can use the IP until the lease ends.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/dynamic-host-configuration-protocol-dhcp/*

**Previous MCQ questions:**
- **Which protocol assigns IP address to the client connected in the internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **DHCP is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **_______ is a client-server program that provides and IP address, subnet mask, IP address of a router, and IP address of a name server to a computer.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 175 (ET: N/A)]*
- **DHCP means?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which server can you use to dynamically assign IP addresses to the PCs in a LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*
- **What can greatly reduce TCP/IP configuration problem?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **DHCP discover message টি কোন ধরনের?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **A reserved set of IP addresses in a DHCP scope is commonly assigned to which of the following network devices?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*
- **Two networks in different offices have been using DHCP set up for 192.168.00/24. After consolidating the offices networks, they have run out of IP Addresses. Which of the following is the MOST cost effect solution?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*

**Previous Written questions:**
- **What is DHCP?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **Which server can be used to dinamically assign IP address to the PCs is a LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **Explain how do DHCP work?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 565 (ET: N/A)], [BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)]*
- **Write short notes on DHCP and SMTP.** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1227 (ET: N/A)]*
- **What is the DHCP in computer networking?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **Which two services are required to enable a computer to receive dynamic IP address and access internet using domain names?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 634 (ET: N/A)]*
- **What is DHCP Server and why it is needed in a computer network.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 670 (ET: N/A)]*
- **(b) Explain the message flow between a DHCP server and client. Show necessary timing diagram.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*
- **What is APIPA?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840 (ET: N/A)]*
- **What do you mean by DHCP server? Explain the benefits of using dedicated DHCP server. Briefly describe the main benefits of using IPv6 protocol.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 914 (ET: N/A)]*
- **১৬. DHCP uses UDP port _____ for sending data to the server.** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*
- **DHCP কি? DHCP কিভাবে কাজ করে লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1043 (ET: DPI)]*
- **Write the disadvantage of manual IP. Name the protocol of dynamic IP assigning. DHCP how works?** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*

## Multiplexing (FDM, TDM, WDM) (5, 17)

**What is it?** Multiplexing lets many signals share one link at the same time. A **MUX** joins the signals at the sender and a **DEMUX** splits them at the receiver. It saves cable cost.

**Types**
- **FDM (Frequency Division Multiplexing):** each signal gets its own *frequency band*. All send at the same time. Used in radio and TV. Needs **guard bands** between channels.
  - Example: 5 channels of 100 kHz + 4 guard bands of 10 kHz → `500 + 40 = 540 kHz`.
- **TDM (Time Division Multiplexing):** each signal gets its own *time slot*, one after another. Used for digital signals.
  - **Synchronous TDM:** fixed slots even if a user has nothing to send.
  - **Statistical TDM:** slots are given only to active users, so it wastes less.
- **WDM (Wavelength Division Multiplexing):** FDM for light. Different colours (wavelengths) share one fiber. **DWDM** packs many colours very closely.
- **CDM/CDMA:** every signal uses a unique code and all share the same time and frequency.

**TDM math (very common)**
- Frame = one slot from every input. Frame rate = number of frames per second.
- `Output bit rate = slots per frame × bits per slot × frames per second`.
- Example: 4000 frames/s, 8 bits/slot → 32 kbps for one channel.
- **T-1 carrier:** 24 voice channels × 8 bits + 1 framing bit = 193 bits per frame. 8000 frames per second → `193 × 8000 = 1.544 Mbps`.

**TDM vs TDMA:** TDM is done at one place (a multiplexer). TDMA is a multiple-access method where different *users* in different places share a channel by time slots (used in GSM).

**FDM vs TDM:** FDM = analog signals, shared frequency, parallel. TDM = digital signals, shared time, one after another.

**GfG extras:** Synchronous TDM adds sync bits to every frame; statistical TDM adds an address for each piece of data. **DWDM** carries up to about 80 channels with 0.8 nm spacing; **CWDM** carries up to about 18 channels with 20 nm spacing. WDM gives higher data rates and needs less equipment than TDM.

```mermaid
flowchart LR
  A["Input 1"] --> M["MUX"]
  B["Input 2"] --> M
  C["Input 3"] --> M
  M -->|"One shared link"| D["DEMUX"]
  D --> X["Output 1"]
  D --> Y["Output 2"]
  D --> Z["Output 3"]
```
Three inputs travel over one shared link and are separated again at the far end.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/types-of-multiplexing-in-data-communications/*

**Previous MCQ questions:**
- **A device that allows one of several analog or digital input signals which are to be selected and transmits input that is selected into a single medium is called-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **If link transmits 4000 frames per second and each slot has 8 bits, the transmission rate of circuit of this TDM is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*
- **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 5 kHz between the channels to prevent interference?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **A number of signal can be carried simultaneously if each signal is modulated that a different carried frequency called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*
- **Which multiplexing technique transmits digital signals?** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*

**Previous Written questions:**
- **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 10 kHz between the channels to prevent interference?** [SO IT 25-07-2026]
- **6.9 Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 10 kHz between the channels to prevent interference?** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Differentiate among TDM, FDM and WDM. How does working process in TDM?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 511 (ET: MIST)]*
- **Describe the different types of Multiplexing.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 554 (ET: BIBM)]*
- **What technique allows simultaneous transmission of multiple signals across a single data link?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **(খ) FDM এবং TDM এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 615 (ET: N/A)]*
- **Show that the data rate of T-1 carrier is 1.544 Mbps.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Suppose you are appointed as an Assistant Engineer in a Government organization. The number of telephone connections required for the organization is 1000. The per year increment of telephone connection is 100. Considering the life time of telephone equipment is to be 15 years, design a T-carrier based TDM system for the organization.** *[BPSC (Ministry…
- **Compare between TDM and TDMA techniques.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 676 (ET: N/A)]*
- **Assume a TDMA based communication system having 8 transmission receiver pairs. Each source is sampled at 8KHz. That generates 16bits per sample if two synchronization bits are added to each frame calculate the data rate of TDMA line.** *[BDCCL Assistant Engineer (Network) 2022 compact it 742 (ET: N/A)], [Water Supply and Sewerage Authority (WASA); Assis…
- **Two channels, one with a bit rate of 190kbps and another with a bit rate 180 kbps are to be multiplexed using pulse stuffing TDM with no synchronization bits. Answer the following questions: (a) What is the size of a frame in bits? (b) What is the frame rate? (c) What is the duration of a frame? (d) What is the date rate?** *[RAKUB Maintenance Engineer…
- **What is Multiplexing? Write about Time division Multiplexing.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 870 (ET: N/A)]*
- **(a) Distinguish between Frequency Division Multiplexing (FDM) and Time Division Multiplexing (TDM).** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 888 (ET: N/A)]*
- **TDM math: rate= 1.536 Mbps, message size= 960000, Slot=32, end to end circuit Switch time=800ms, calculate transfer time.** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*
- **A want to send 2 files the size of each file is 500000 bit's data to B through TDM channel which has slot 16 channel bit rate 1.5 Mbps and 30 millisecond delay time, if no propagation delay; find out time to send the data.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 925 (ET: CTI)]*
- **We have four sources, each creating 250 characters per second. If the interleaved unit is a character and 1 synchronizing bit is added to each frame. Now find- (a) the data rate of each source. (b) the duration of each character in each source.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*
- **Figure shows synchronous TOM with a data stream for each input and one data stream for the output. The unit of data is 1bit. Find (a) the input bit duration (b) the output bit duration (c) the output bit rate and (d) the output frame rate.** *[Janata Bank Ltd SO ( Assistant Network Engineer) 2020 compact it 1009 (ET: N/A)]*

## Wi-Fi, Bluetooth & WiMAX (14, 7)

**What is it?** These are the wireless technologies for short and medium distances.

| Technology | Standard | Range | Speed | Used for |
|---|---|---|---|---|
| **Bluetooth** | IEEE 802.15.1 | ~10 m (WPAN) | 1–3 Mbps (v2), more in newer | Headsets, mouse, phone-to-phone |
| **Wi-Fi** | IEEE 802.11 | ~30–100 m (WLAN) | 11 Mbps (b) up to Gbps (ax) | Home and office wireless LAN |
| **WiMAX** | IEEE 802.16 | Up to ~50 km (WMAN) | Up to 75 Mbps | Wireless broadband for towns |
| Cellular | 3GPP | Kilometres | Mbps–Gbps | Mobile phones |

**Order by range (short → long):** Bluetooth → Wi-Fi → WiMAX → Cellular.

**Wi-Fi standards (know the speeds)**

| Standard | Band | Max speed |
|---|---|---|
| 802.11 (1997, legacy) | 2.4 GHz | 2 Mbps |
| 802.11b | 2.4 GHz | 11 Mbps |
| 802.11a | 5 GHz | 54 Mbps |
| 802.11g | 2.4 GHz | 54 Mbps |
| 802.11n | 2.4 / 5 GHz | 600 Mbps |
| 802.11ac | 5 GHz | up to 6.9 Gbps |
| 802.11ax (Wi-Fi 6) | 2.4 / 5 GHz | ~9.6 Gbps |

- Wi-Fi is a *brand name* of the Wi-Fi Alliance for wireless LAN products (sometimes read as "Wireless Fidelity").
- **Access Point (AP):** connects wireless devices to the wired network. It works at Layer 2. A **hotspot** is a place where an AP gives Internet access.
- **Infrastructure mode:** devices talk through an AP. **Ad hoc mode:** devices talk directly to each other with no AP.
- **CSMA/CA** (Collision *Avoidance*) is used in Wi-Fi. Wireless devices cannot listen while sending, so they avoid collisions instead of detecting them. Wired Ethernet uses CSMA/CD.
- **MU-MIMO / beamforming** helps keep Wi-Fi fast for many users.

**GfG extras:** 2.4 GHz has longer range but more interference (microwave ovens, Bluetooth). 5 GHz is faster but reaches less far. WiMAX is meant for fixed or nomadic use, not fast-moving mobile use, and its MAC layer uses point-to-multipoint communication. Bluetooth is based on IEEE 802.15.1.

```mermaid
flowchart LR
  L["Laptop"] -.->|"Radio"| AP["Access Point"]
  P["Phone"] -.->|"Radio"| AP
  AP --> SW["Wired LAN / Router"]
  SW --> I["Internet"]
```
Wireless devices reach the Access Point by radio. The AP then joins them to the wired network and the Internet.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/wi-fi-standards-explained/; https://www.geeksforgeeks.org/computer-networks/wimax-in-computer-network/; https://www.geeksforgeeks.org/difference-between-bluetooth-and-wi-fi/*

**Previous MCQ questions:**
- **Wi-Fi stands for the Wireless ________** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **The full form of “Wi-Fi” is-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*
- **Bluetooth is a type of radio wave information transmission system that is good for about-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **নিচের networking technology গুলোর মধ্যে কোনটি সাধারণত সবচেয়ে কম দূরত্বে (বা সবচেয়ে কাছাকাছি) তথ্য প্রেরণের জন্য ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 61 (ET: BUET)]*
- **What is the maximum data rate in IEEE 802.11n?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **An Access point operates in which layer of OSI model?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **কোনটা ওয়্যারলেস নেটওয়ার্ক হটস্পট?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Bluetooth কোন ধরনের device?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Wi-fi কোন ধরনের নেটওয়ার্ক?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Wi-Fi for?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **What is the current popular technology for Maintaining smooth Wi-Fi performance and throughput for gaming, video streaming, and smart home devices?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **What is hotpot?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **Which of the following wireless networks is configured without an access point?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*
- **A small office home office (SOHO) wireless user reports their new laptop is 802.11h and 802.11g capable but with not wirelessly connect faster than 11mbps. Which of the following is the cause of the problem?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*

**Previous Written questions:**
- **Describe Wi-Fi, Bluetooth, and WiMAX.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **How to work WiMax technology?** *[Mongla Port Authority Assistant Programmer 2023 compact it 571 (ET: N/A)]*
- **(ক) Wi-Fi Network সম্পর্কে সংক্ষিপ্ত বিবরণ দিন। Wi-Fi Sensor Network এবং Ad Hoc Network এর মধ্যে পার্থক্য লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 769 (ET: N/A)]*
- **Wi-Fi, Bluetooth, Wi-Max, Cellure network এইগুলোকে দূরত্বের ক্রমানুসারে ছোট থেকে বড় এর দিক অনুসারে লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 867 (ET: BUET)]*
- **(c) Difference between broadband Wi-Fi and Wi-Max communication technology.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)]*
- **What is wireless network system? Why CSMA/CA used instead of CSMA/CD?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922-923 (ET: N/A)]*
- **Explain Bluetooth, Wi-Fi and Cellular Network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)]*

## DNS (Domain Name System) (6, 14)

**What is it?** DNS is the Internet's phone book. People remember names like `google.com`. Computers need IP addresses like `142.250.x.x`. DNS converts the name into the IP address. This is called **name resolution**.

**Structure:** DNS names form a tree. Read a name from right to left.
`www.example.com.` → root (`.`) → top-level domain (`com`) → second-level domain (`example`) → host (`www`).
ICANN controls the domain system of the world.

**Main parts**
- **DNS client / resolver:** the program on your device that asks the question.
- **Recursive resolver:** a server (often your ISP's) that does the hard work of finding the answer.
- **Root server:** knows who runs each top-level domain.
- **TLD server:** knows who runs each domain under `.com`, `.bd`, etc.
- **Authoritative server:** holds the real record for the domain.
- **DNS cache:** stores earlier answers so the next lookup is quick. An answer from cache is an **unauthoritative** answer.

**Common record types**

| Record | Meaning |
|---|---|
| A | Name → IPv4 address |
| AAAA | Name → IPv6 address |
| CNAME | One name is an alias for another |
| MX | Mail server for the domain |
| NS | Name server of the domain |
| PTR | IP address → name (reverse lookup) |

**Forward vs reverse lookup:** forward = name → IP. Reverse = IP → name.

**Transport and port:** DNS uses **port 53**. It uses **UDP** for normal small queries because it is fast and needs no handshake. It uses **TCP** for big answers and zone transfers. So DNS uses both.

**Useful commands:** `nslookup example.com` or `dig example.com`.

**Iterative resolution steps:** browser cache → OS cache → resolver → root → TLD → authoritative → answer comes back and is cached.

**GfG extras:** DNS has five levels: root (`.`), top-level domain, second-level domain, subdomain (`www`, `mail`) and host. Query types: **recursive** (resolver does all the work), **iterative** (server gives a referral) and **non-recursive** (answered straight from cache). Records also include **TXT** (verification data). Reverse lookup uses `in-addr.arpa` (IPv4) and `ip6.arpa` (IPv6). Each record has a **TTL** that says how long it may stay cached.

```mermaid
sequenceDiagram
  participant B as Browser
  participant R as Resolver
  participant Root as Root server
  participant T as TLD server
  participant A as Authoritative server
  B->>R: IP of www.example.com?
  R->>Root: Who handles .com?
  Root->>R: Ask the TLD server
  R->>T: Who handles example.com?
  T->>R: Ask the authoritative server
  R->>A: IP of www.example.com?
  A->>R: 93.184.x.x
  R->>B: 93.184.x.x
```
The resolver walks down the tree, asking one level at a time, and gives the final IP to the browser.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/domain-name-system-dns-in-application-layer/*

**Previous MCQ questions:**
- **Who is controlling "Domain" in the world?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **A DNS client is called a ____________** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **A DNS response is classified as ____ if the information comes from a cache memory.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **Domain name to IP address mapping is done by-** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*
- **What does DNS database contain?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*

**Previous Written questions:**
- **Define the states of the DNS (Domain Name System). How does DNS resolve a domain name into an IP address?** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 224-225]]*
- **** [http://BSCPL.bd.gov](http://BSCPL.bd.gov) is connected to multiple international ISPs, and users can successfully access other websites, but they are unable to access the [http://BSCPL.bd.gov](http://BSCPL.bd.gov) website. The network uses essential services such as DNS, DHCP, and HTTPS, each performing different functions in the communication proce…
- **Write down the DNS function.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **Why does the Domain Name System (DNS) primarily use UDP as its transport layer protocol instead of TCP? Describe the sequence of events that take place during the DNS name resolution process when a user enters www.companybd.com into a web browser and presses Enter.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1421 (ET: E-Zone)]*
- **SMTP, DNS, DHCP, NAT এর কাজ কি লিখ?** *[BTCL Junior Assistant Manager 2022 compact it 639 (ET: BUET)]*
- **What is DNS? What is forward and reverse lookup DNS?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 658 (ET: N/A)]*
- **Write a command how to find DNS www.egcb.gov.bd and which protocol uses?** *[EGCB Assistant Engineer (CSE) 2022 compact it 716 (ET: BUET)]*
- **(a) How does a browser retrieve IP address from URL?** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*
- **(d) What is DNS? “TCP/IP is used in DNS”- justify the statement.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*
- **(b) How is Hierarchical DNS resolution done in Domain Naming System? Give an example resolution for xyz.uv.gov.bd domain name.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 802 (ET: N/A)]*
- **What is DNS Resolver?** *[Sonali Bank Ltd. Officer IT 2021 compact it 908-909 (ET: N/A)]*
- **DNS server এবং DHCP server এর কাজ কী?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911 (ET: BUET)]*
- **(a) Differentiate between DNS server and caches.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1142 (ET: N/A)]*
- **What is the difference between DNS server and caches? What is the importance of DNS cache in World Wide Web?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*

## Data Communication Basics & Transmission Modes (4, 16)

**What is it?** Data communication is the exchange of data between two devices over a medium.

**Five components**
1. **Message:** the data (text, image, video).
2. **Sender:** the device that sends it.
3. **Receiver:** the device that gets it.
4. **Transmission medium:** the path (cable, air).
5. **Protocol:** the rules both sides follow.
(The three major parts of a system are sometimes given as *source, transmission system, destination*.)

**Direction of transmission (modes)**

| Mode | Direction | Example |
|---|---|---|
| **Simplex** | One way only | Keyboard → computer, radio, TV |
| **Half-duplex** | Both ways, but *one at a time* | Walkie-talkie |
| **Full-duplex** | Both ways *at the same time* | Telephone, modern Ethernet |

**Parallel vs serial**
- **Parallel:** many bits move together on many wires. Fast but only for short distances (computer ↔ printer, inside the PC).
- **Serial:** bits move one after another on one wire. Used for long distances (USB, Ethernet). Serial can be **synchronous** or **asynchronous**.

**Asynchronous vs synchronous**
- **Asynchronous:** sends one byte at a time with a *start bit* and *stop bit(s)*. No shared clock. Cheap, but adds overhead. Example: keyboard.
  - Overhead example: 8 data bits + 1 start + 1 parity + 2 stop = 12 bits per byte, so 8/12 = 66.7 % efficiency.
  - Problems: extra bits, slow, gaps between bytes, timing errors if clocks drift.
- **Synchronous:** sends a big block of bytes with a shared clock and no gaps. Faster and more efficient. Example: computer-to-computer links.

**Analog vs digital signals:** analog is a smooth wave. Digital is on/off pulses (0 and 1).

**Communication impairments:** attenuation (loss of strength), distortion (shape changes), noise (unwanted signal).

**GfG extras:** simplex has no error feedback and cannot confirm delivery. Half-duplex is cheap but slows down under heavy traffic because devices take turns. Full-duplex is faster but needs separate channels, more hardware and more bandwidth.

```mermaid
flowchart LR
  S["Sender"] -->|"Message over medium"| R["Receiver"]
  R -->|"Reply (full duplex)"| S
```
In full-duplex both arrows work together. In half-duplex only one works at a time. In simplex only the top arrow exists.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/transmission-modes-computer-networks/*

**Previous MCQ questions:**
- **Communication between a computer and a keyboard involves ______ transmission.** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*
- **Five components that make up a data communications system are message, sender, receiver, medium and-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*
- **Which one of the following is the source of data communication?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **A The three major components of a communication system are ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- What is a communication system? Describe the different types of transmission modes with examples. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **How many types of modes are used in data transferring through networks? Briefly explain those modes. Differentiate between TCP vs UDP.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 338 (ET: BIBM)]*
- **(b) Name and define five components of Data communication system with necessary diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 487 (ET: N/A)]*
- **(a) Differentiate between half-duplex and full duplex transmission.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 489 (ET: N/A)]*
- **(গ) উদাহরণসহ Simplex, half-duplex এবং duplex কমিউনিকেশন সিস্টেমের পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*
- **What is the difference between Synchronous and Asynchronous transmission?** *[CAAB Assistant Maintenance Engineer (AME) 2022 compact it 723 (ET: N/A)], [RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*
- **Describe the data communication system with necessary diagram.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*
- **Write down the Data Communication elements.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **(ক) Data Communication System এর পাঁচটি প্রধান Component এর চিত্রসহকারে বর্ণনা দিন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **(খ) Data Communication কত প্রকার? উদাহরণসহ সংক্ষিপ্ত বর্ণনা দিন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **Define full duplex with an example.** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **Which communication mode use serial communication? (a) Duplex (b) Half Duplex (c) Simplex (d) All** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **(c) Illustrate a communication model in simplified form.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1027-1028 (ET: N/A)]*
- **(a) Draw a general model of communication system. Discuss different modes of communications.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1141-1142 (ET: N/A)]*
- **Write down the problem of asynchronous data transmission? How to solve this Problem using synchronous data transmission?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*
- **What is data communication? Define Simplex, half duplex and full duplex.** *[ICT Ministry Assistant Programmer 2017 compact it 1239 (ET: N/A)]*

## Optical Fiber Communication (6, 14)

**What is it?** An optical fiber is a hair-thin glass (or plastic) strand that carries data as **pulses of light**. It gives the highest speed and the longest distance of all cables.

**Structure (inside out)**
1. **Core** — the glass centre where light travels.
2. **Cladding** — glass around the core with a *lower* refractive index.
3. **Buffer/coating and jacket** — plastic layers for protection.

**Working principle: Total Internal Reflection.** Light going from the denser core toward the less dense cladding at a shallow angle bounces back into the core instead of leaking out. It zig-zags down the fiber.

**Types**

| Point | Single-mode | Multimode |
|---|---|---|
| Core size | ~9 µm (very thin) | 50 or 62.5 µm |
| Light source | Laser | LED |
| Distance | Very long (tens of km) | Short (up to ~2 km) |
| Cost | Higher | Lower |
| Best for | Long-distance, submarine links | LAN, campus |

**Advantages:** huge bandwidth, low loss, immune to electrical noise, thin and light, secure (hard to tap).
**Disadvantages:** costly, fragile, needs skilled installation (splicing), one-way light sources need converters.

**Problems in fiber**
- **Attenuation:** the signal weakens with distance (measured in dB/km).
- **Dispersion:** the pulse spreads out and overlaps with the next one.
- Fix: use *repeaters* or *optical amplifiers* (EDFA), better fiber, and the right wavelength.
- Best low-loss windows: **850 nm, 1310 nm, 1550 nm**.

**Link power budget (common calculation)**
`Received power = Transmit power − (fiber loss × length) − connector losses − splice losses`
Example: 0 dBm − (0.2 dB/km × 50 km) − 2 dB = −12 dBm.
**3 dB** means the power is cut to half (or doubled if +3 dB).

**Submarine cables:** used between countries instead of satellites because fiber gives much more bandwidth, less delay and lower cost per bit. Damage comes from ship anchors, fishing, earthquakes and sharks.

**GfG extras:** single-mode fiber usually runs at 1310 nm and 1550 nm, multimode at 850 nm and 1300 nm. Single-mode bandwidth can reach 100,000 GHz, but its transceivers cost 1.5–5 times more. Multimode is the choice for LANs and security systems; single-mode for telecom and cable TV. Multimode cores are 50 µm or larger; single-mode about 9 µm.

```mermaid
flowchart LR
  T["Transmitter (laser or LED)"] --> F["Fiber: core + cladding"]
  F --> RX["Receiver (photodiode)"]
```
Electrical data becomes light at the transmitter. The fiber guides the light. The receiver turns it back into electrical data.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/single-mode-vs-multimode-fiber-cable/; https://www.geeksforgeeks.org/computer-networks/optical-fibre-cable/*

**Previous MCQ questions:**
- **অপটিক্যাল ফাইবারে আলোর কোন ঘটনাটি ঘটে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **An optical fiber has a signal solid dielectric cylinder knowns as the core which is surrounded by a solid dielectric ______ is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **অপটিক্যাল ফাইবার আলোর কোন নীতিতে কাজ করে?** *[BPSC Instructor 31.10.2022 compact it 68 (ET: N/A)]*
- **Submarine ক্যাবল কয়টি?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 73 (ET: N/A)]*
- **Which is the disadvantage of Optical Fiber?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Fiber optical cable is used for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*

**Previous Written questions:**
- **A fiber optic network is designed using single-mode fiber with an attenuation of 0.35 dB/km. The network includes a splitter with a 14 dB loss as specified in the datasheet. Additionally, there are two mechanical splices (each with 0.1 dB loss) and two connectors (each with 0.75 dB loss). Given the following parameters:**
- **(a) Why fiber optic cable is used in submarine instead of satellite?** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 431 (ET: BUET)]*
- **(b) Why the submarine cable is damaged under water?** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 432 (ET: BUET)]*
- **(ক) ফাইবার অপটিক ক্যাবলের গঠন ও বৈশিষ্ট্য ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*
- **Write down the Working principle of Optical Fibre.** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 649 (ET: BUET)]*
- **Define the attenuation and dispersion in an optical fiber. Draw the block diagram of a long-haul optical fiber communication system.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Define the principle of data transmission through the fiber optic cable.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **How can you do fix the signal attenuation problems?** *[BOF Assistant Programmer 2022 compact it 734 (ET: MIST)]*
- **Where are the low loss transmission windows of silicon based optical fiber and Which window is the most popular in communication and wave. Draw diagram of a long haul WDM Transmission system.** *[BTCL Assistant Manager (Technical) 2021 compact it 765 (ET: BUET)]*
- **A 1550nm fiber optic transmission Link if of 50km length without repeating with a signal mode fiber having loss of 0.2dB/km. The fiber is joined ever 2km with conductor each with 0.5dB loss. Determine the minimum average power which should be lunched in to the fiver in order to Tarantion an average optical power level of 10 micro-watts at the receiver.*…
- **কোন মাধ্যমে আলোর Pulse ব্যবহৃত হয়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **What is 3dB?** *[BTRC Assistant Director (Technical) 2019 compact it 1145-1146 (ET: N/A)]*
- **From single mode fiber and multimode fiber which one is suitable for LAN?** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1153 (ET: RUET)]*
- A single-mode optical fiber communication link connects two locations 250\text{ km} apart using WDM technology with 50 channels, where each channel provides a bit rate of 10\text{ Gbps}. The refractive index of the fiber is 1.5, and data is transmitted using the Stop-and-Wait protocol. A 1\text{ GB} file is divided into suitable data frames, and after suc…

## Signals & Modulation (AM, FM, ASK, FSK, PSK, QAM) (6, 13)

**What is it?** Modulation means changing a carrier wave to carry information. The signal that holds the information is the *message*. The steady wave that carries it is the *carrier*. Decoding it back is called **demodulation**.

**Why modulate?** To use small antennas, send over long distance, allow many users (multiplexing), and cut noise.

**Analog modulation (analog message)**
- **AM (Amplitude Modulation):** changes the carrier's *height*. Simple, but noisy. Used in AM radio.
- **FM (Frequency Modulation):** changes the carrier's *frequency*. Less noise and better quality. Used in FM radio. AM is often preferred for long distance; FM for quality.
- **PM (Phase Modulation):** changes the phase.

**Digital modulation (digital message)**

| Type | What changes | Note |
|---|---|---|
| **ASK** | Amplitude | Simple, weak against noise |
| **FSK** | Frequency | Better against noise |
| **PSK** | Phase | Efficient. BPSK = 2 phases (1 bit/symbol). QPSK = 4 phases (2 bits/symbol) |
| **QAM** | Amplitude + phase | 16-QAM = 4 bits/symbol. 64-QAM = 6 bits/symbol |

**Bits per symbol:** `bits per symbol = log2(number of states)`. So 16-QAM has 4 bits per symbol.
**Baud vs bit rate:** bit rate = baud × bits per symbol. If baud rate = 1000 with 16-QAM, bit rate = 4000 bps.
**Bandwidth of QPSK:** for a 12 Mbps signal with QPSK (2 bits per symbol), symbol rate = 6 Mbaud, so bandwidth ≈ 6 MHz.

**Constellation diagram:** a graph that shows each symbol as a dot. More dots = more bits per symbol but easier to get errors in noise.

**Baseband vs passband:** baseband signals start near 0 Hz (low-pass channel). Passband signals sit around a carrier frequency (band-pass channel).

**Coherent detection:** PSK needs the receiver to know the carrier's exact phase, so the receiver makes a copy of the carrier.
**Homodyne / heterodyne:** homodyne mixes with a carrier of the *same* frequency. Heterodyne shifts to an *intermediate* frequency first.
**Phase example:** an offset of 1/6 cycle = 60°.

**GfG extras:** M-ary versions send `log2(M)` bits per symbol (16-ary ASK = 4 bits). ASK is simple but weak against amplitude distortion. FSK resists amplitude noise but needs wider bandwidth. PSK uses bandwidth well but needs a harder receiver. QAM = ASK + PSK together; it gives high data rate but needs coherent detection.

```mermaid
flowchart LR
  M["Message signal"] --> MOD["Modulator"]
  C["Carrier wave"] --> MOD
  MOD --> CH["Channel"]
  CH --> DEM["Demodulator"]
  DEM --> O["Recovered message"]
```
The modulator mixes message and carrier. The demodulator at the far end pulls the original message out again.

*GfG pages consulted: https://www.geeksforgeeks.org/electronics-engineering/digital-modulation-techniques/; https://www.geeksforgeeks.org/quadrature-amplitude-modulation/*

**Previous MCQ questions:**
- **Which of the following modulation is used in data communication?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **A sine wave is offset \frac{1}{6} cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which one is the bandwidth for a signal transmitting at 12 Mbps for QPSK (d=0)?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which one is not the purpose of modulation in a communication system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **The action of decoding a modulated signal is known as -** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*
- **Which of the following is a digital modulation technique?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **Draw Bit Error Rate vs Signal to Noise Ratio curve of QPSK and BPSK.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 293 (ET: BUET)]*
- **What is baseband and passband frequency?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*
- **অথবা, (ক) Low-pass Channel এবং Band-pass Channel এর মধ্যে উদাহরণসহ পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*
- **What is modulation? Why is it necessary?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **Amplitude Modulation related problem. (Approximate)** *[NPCBL Executive Trainee (IT) 2022 compact it 644 (ET: BUET)]*
- **Compare between (i) AM and ASK and (ii) FM and FSK considering modulation scheme, bandwith requirement, noise tolerance and circuit complexity.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **What are the advantages of PSK and explain why coherent detection is necessary for demodulating the PSK signal?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Draw the constellation diagram of QPSK, 8-PSK and 32-QAM. Why these multilevel signals prefereed and what are the challenges for multilevel modulation?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **a) What is QAM? Explain it.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*
- **b) Draw diagram for 16 QAM having? (i) 3 amplitudes, 12 phases (ii) 4 amplitudes, 8 phases** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030-1031 (ET: N/A)]*
- **With appropriate figures, distinguish between homodyne and heterodyne detection processes. Draw the block diagram of a super heterodyne AM receiver.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Difference between AM and FM. (a) Which is prefer for long distance communication? (b) Which has low distortion? (c) Which has low interference?** *[EGCB Assistant Engineer (CSE) 2022 compact it 716 (ET: BUET)]*
- **A sinusoidal modulating waveform of amplitude 5V and frequency of 2 kHz is applied to FM generator, which has a frequency sensitivity of 40Hz/volt. Calculate the frequency deviation, modulation index and bandwidth.** *[BOF Assistant Programmer 2022 compact it 734 (ET: MIST)]*

## Port Numbers & Sockets (9, 9)

**What is it?** An IP address finds the *computer*. A **port number** finds the *program* on that computer. It is a 16-bit number (0–65535). Think of the IP as the building address and the port as the flat number.

**Socket** = IP address + port number, e.g. `192.168.1.5:80`. A programming interface for network apps is also called a socket (Winsock on Windows).

**Port ranges**
- **Well-known:** 0 – 1023 (system services).
- **Registered:** 1024 – 49151 (vendor apps, e.g. Oracle DB).
- **Dynamic/private:** 49152 – 65535 (temporary client ports).

**Well-known ports (must memorise)**

| Port | Service | Transport |
|---|---|---|
| 20, 21 | FTP (data, control) | TCP |
| 22 | SSH | TCP |
| 23 | Telnet | TCP |
| 25 | SMTP | TCP |
| 53 | DNS | UDP and TCP |
| 67, 68 | DHCP (server, client) | UDP |
| 69 | TFTP | UDP |
| 80 | HTTP | TCP |
| 110 | POP3 | TCP |
| 123 | NTP | UDP |
| 143 | IMAP | TCP |
| 161, 162 | SNMP | UDP |
| 179 | BGP | TCP |
| 443 | HTTPS | TCP |
| 1521 | Oracle DB | TCP |
| 3306 | MySQL | TCP |
| 3389 | RDP | TCP |

**Services that use both TCP and UDP:** DNS (53) is the classic answer. VoIP signalling (SIP, 5060) also uses both.

**Why have two protocols on one port number?** TCP and UDP keep separate port tables, so `TCP 53` and `UDP 53` are different doors to the same service.

**Client and server ports:** a server listens on a fixed port (e.g. 80). The client picks a random high port (e.g. 51234). A server on port 1223 would be a *registered* port.

**GfG extras:** registered-port examples: MySQL `3306`, SQL Server `1433`. Also `636` = LDAP over SSL and `69` = TFTP (UDP). GfG's table lists FTP data 20, FTP control 21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, HTTPS 443.

```mermaid
flowchart LR
  C["Client 10.0.0.5 : 51234"] -->|"TCP"| S["Server 203.0.113.9 : 443"]
```
The client's random port plus IP and the server's fixed port plus IP together make one unique connection.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/50-common-ports-you-should-know/; https://www.geeksforgeeks.org/computer-networks/what-is-ports-in-networking/*

**Previous MCQ questions:**
- **The combination of an IP address and a port number is known as ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*
- **The combination of an IP address and a port number is known as ____.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*
- **Sockets and Winsock কোন ধরনের সফটওয়্যারের উদাহরণ?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **Answer the following short questions: 5*2=10 \*\*(Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025) \*\*** *[bitbox it book 242]*
- **What is the port address of Oracle Database?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **DNS port number is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*
- **Which of the following services uses both TCP and UDP ports?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **Which of the following protocol used TCP and UDP ports?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*
- **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*

**Previous Written questions:**
- **Which layer data packet receive port from sender to destination? (a) Data link layer (b) Network layer (c) Transport layer (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **For the following description of various IP networking protocols write down the protocol name and its full form in the following table:** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*
- **a. What is SQL, b. What is API c. What is recursion d. DNS port number?** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 91-92]]*
- Full Form and Port Number – SSH, FTP, SMTP, DNS, IMAP. *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **What is the port number used by DNS?** *[BBA Assistant Programmer 12.07.2025 compact it 1432 (ET: BUET)], [BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)], [BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **HTTPS এর পোর্ট নাম্বার কত?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Write the port address of the following applications of data communications. (i) HTTP; (ii) HTTPS; (iii) FTP; (iv) SMTP; (v) POP** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 671 (ET: N/A)]*
- **Describe TCP/IP protocols and its ports.** *[BDCCL Assistant Engineer (Network) 2022 compact it 742 (ET: N/A)]*
- **A server has port number 1223. A user is requesting the server (www.example.com) but it is showing server is not reached. How can you solve this?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*

## Network Types (PAN, LAN, MAN, WAN, Intranet, Extranet) (8, 10)

**What is it?** Networks are grouped by the *area* they cover.

| Type | Area | Example | Speed |
|---|---|---|---|
| **PAN** (Personal Area Network) | Under 10 m, one person | Phone + earbuds via Bluetooth | Low |
| **LAN** (Local Area Network) | Up to ~2 km: a room, building or campus | Office, school lab | High (100–1000 Mbps today) |
| **CAN** (Campus Area Network) | Several nearby buildings | University | High |
| **MAN** (Metropolitan Area Network) | 5–50 km: a city | Cable TV network, two branches in one city | Medium |
| **WAN** (Wide Area Network) | Above 50 km: country or world | The Internet, bank branches across the country | Lower, uses leased lines |

**Which one to use?** Two branches of a company in the *same city* → **MAN**. Branches in *different cities* → **WAN**. One office → **LAN**.

**MAN standard:** **DQDB** (Distributed Queue Dual Bus, IEEE 802.6) is a MAN standard.

**Internet, Intranet, Extranet**
- **Internet:** the public network of networks. Open to all.
- **Intranet:** a *private* network of an organisation using Internet technology. Only staff can use it.
- **Extranet:** an intranet that a company *shares* with chosen outsiders such as suppliers or partners.
- **VPN (Virtual Private Network):** a private network built over the public Internet using encryption. "A private network based on a public network."

**Public vs private network:** a public network is open to everyone (Internet). A private network is limited to an owner (company LAN).

**Access network:** the last-mile connection between the user and the ISP. Examples: DSL (phone line), cable, fiber-to-the-home, Wi-Fi, mobile data.

**Choosing a network for a small office:** a wired/wireless LAN with a switch and router is enough. For Internet access from the office, add a router and modem.

**Hybrid network:** a mix of different topologies or models joined together.

**GfG extras:** PAN suits phones, tablets and PCs over Bluetooth; it is cheap and wireless but has small coverage. LAN gives fast transfer, easy setup and shared peripherals, but covers a small area. MAN costs more to set up and has limited fault tolerance. WAN gives global reach but costs more and is slower.

```mermaid
flowchart TD
  PAN["PAN (metres)"] --> LAN["LAN (building)"]
  LAN --> MAN["MAN (city)"]
  MAN --> WAN["WAN (country/world)"]
```
Each step is bigger in area than the one before it. The Internet is the largest WAN.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/types-of-area-networks-lan-man-and-wan/; https://www.geeksforgeeks.org/difference-between-internet-intranet-and-extranet/*

**Previous MCQ questions:**
- **What type of network provides access to the regional service providers and typically span distances greater than 100 miles?** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **Which one is an example of hybrid network?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **Which one of the following is a private network based on public network?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **Extranet allows-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **Distributed Queue Dual Bus is a standard for------** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*
- **Distributed Queue Dual Bus is a standard for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **A network that requires human intervention of route signals is called a-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **A communication network which is used by large organizations over regional, national or global area is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*

**Previous Written questions:**
- **Define Computer Network. Describe different types of Computer Networks.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Define networking and Internetworking. What are the different types of network? Explain in details.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)]*
- **If you have a company of two branch in the same city and they are connected. Which connection is used between then? (a) LAN (b) MAN (c) WAN (d) NONE** *[BCC Assistant Programmer 12.02.2021 compact it 811 (ET: BUET)]*
- **(i) Computer network কী? বিভিন্ন প্রকার Computer network সম্পর্কে আলোচনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 955-956 (ET: N/A)]*
- **(খ) Public and Private Network-এর মধ্যে পার্থক্য লিখুন? IP address কী?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1073 (ET: N/A)]*
- **(a) To setup a network among the computers of your office which type of network and network features will you prefer? Justify your choice?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1140-1141 (ET: N/A)]*
- **(b) Suppose, your office needs to setup a network which can uses for internet purpose only? What will be your steps to setup that network in terms of:** *[BPSC Assistant Programmer (ICT) 2019 compact it 1144 (ET: N/A)]*
- **What is an access network? Briefly describe the available access network.** *[BTRC Assistant Director (Technical) 2019 compact it 1147 (ET: N/A)]*
- **Differentiate between Intranet and Extranet.** *[Bangladesh Bank Assistant Maintenance Engineer 2016 compact it 1264 (ET: N/A)]*
- **What is Personal Area Network? What is needed component and explain?** *[Mongla Port Authority Assistant Programmer 2023 compact it 572 (ET: N/A)]*

## Data Link Layer, Flow Control & Congestion Control (6, 12)

**What is it?** The Data Link layer (Layer 2) moves data between two devices on the *same* network. Its jobs: **framing**, **physical (MAC) addressing**, **error detection**, **flow control** and **media access control**.

**Frame:** the Data Link PDU. It has a *header* (addresses), the *data* and a *trailer* (error check like CRC/FCS). The trailer is at the end because the check value can only be computed after all data is known.

**Ethernet (IEEE 802.3) frame:** Preamble (7 bytes) · SFD (1) · Destination MAC (6) · Source MAC (6) · Type/Length (2) · Data (46–1500) · FCS (4).

**Flow control:** stops a fast sender from flooding a slow receiver. Works at Layer 2 and Layer 4.
- **Stop-and-Wait:** send one frame, wait for ACK, then send the next. Simple but slow.
  - Efficiency = `1 / (1 + 2a)` where `a = propagation time ÷ transmission time`.
- **Sliding Window:** send many frames before waiting for an ACK. Types: Go-Back-N and Selective Repeat.
- **Piggybacking:** the receiver attaches its ACK to its own data frame going back, so it needs fewer separate ACK frames.

**Flow control vs congestion control**
- Flow control: between *one sender and one receiver* (stops overflow at the receiver).
- Congestion control: for the *whole network* (stops overload in routers). TCP does it at Layer 4 using slow start, congestion avoidance and fast retransmit. Solutions: traffic shaping, leaky/token bucket, choke packets, load shedding.

**Media access (MAC sublayer)**
- **CSMA/CD:** used in wired Ethernet. Listen, send, and if a collision is detected, stop and retry after a random wait.
- **CSMA/CA:** used in Wi-Fi. Avoids collisions using waiting and acknowledgements.

**Sync protocols:** BSC, HDLC and SDLC are synchronous data-link protocols. PPP is used for dial-up and point-to-point links.

**STP note:** Spanning Tree Protocol stops loops in switched networks (see the Future section).

```mermaid
sequenceDiagram
  participant S as Sender
  participant R as Receiver
  S->>R: Frame 0
  R->>S: ACK 1
  S->>R: Frame 1
  R->>S: ACK 0
```
In Stop-and-Wait, every frame waits for its acknowledgement before the next one leaves.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/flow-control-in-data-link-layer/; https://www.geeksforgeeks.org/computer-networks/stop-and-wait-arq/*

**Previous MCQ questions:**
- **Which of the following is not standard synchronous communication protocol?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **Which of the following is not a standard synchronous communication protocol?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*
- **Which of the following is not a standard synchronous communication protocol?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **ইন্টারনেটে নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Congestion Control কোন layer-এ করা হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Which is not work of Data link layer?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*

**Previous Written questions:**
- **Differentiate the following terms in tabular form:** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 300 (ET: BIBM)]*
- **Using an explanation of the difference between flow-control and congestion control, discuss the impact of a stable end-to-end latency.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 424 (ET: BIBM)]*
- **(খ) Congestion কী? Network-এ কীভাবে Congestion নিয়ন্ত্রণ করা যায়? আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*
- **Unit of data link layer?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **(ক) নেটওয়ার্কে ডাটা প্যাকেটে trailer কোথায় এবং কেন ব্যবহার করা হয়? উদাহরণ দিন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 775 (ET: N/A)]*
- **How STP works? Explain congestion control algorithm.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 842-843 (ET: N/A)]*
- **Host A is sending data to Host B over a full duplex link. A and B are using the sliding window protocol for flow control. The send and receive window size are 5 packets each. Data packets (sent only from A to B) are all 1000 bytes long and transmission time for such a packet is 50\mu\text{s}. Acknowledgement packets (sent only from B to A) are very smal…
- **What is the piggybacking and MAC Address?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 921 (ET: N/A)]*
- **(i) Congestion Control কী? কী কী ভাবে Congestion Control করা যায়?** *[BPSC Assistant Network Engineer 2020 compact it 950 (ET: N/A)]*
- **Two OSI layers which known as “flow Control” which are those? Write them and explain.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1156 (ET: DU)]*
- **What is piggybacking in Networking? Difference among Hub, Switch and Router.** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*
- **Explain IEEE 802.3 frame format.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233 (ET: N/A)]*

## Cellular Networks (GSM, GPRS, LTE, 4G, 5G) (8, 9)

**What is it?** A cellular network splits an area into hexagon-shaped **cells**. Each cell has a **base station** with an antenna. Nearby cells use different frequencies, and far cells can *reuse* the same ones. This lets millions of phones share limited radio space.

**Main parts**
- **Mobile Station (MS):** your phone.
- **Base Transceiver Station (BTS / eNodeB in LTE):** the tower.
- **Base Station Controller (BSC):** manages many BTSs.
- **Mobile Switching Centre (MSC):** connects calls, like a telephone exchange.
- **Core network:** in LTE it has MME, S-GW, P-GW. In GPRS, **SGSN** serves the mobile and **GGSN** connects to the outside Internet.

**Generations**

| Gen | Key tech | Main feature |
|---|---|---|
| 1G | AMPS | Analog voice |
| 2G | GSM, CDMA | Digital voice, SMS |
| 2.5G | GPRS (General Packet Radio Service) | Packet data |
| 3G | UMTS, HSPA | Mobile Internet, video call |
| 4G | LTE (Long Term Evolution), **LTE-Advanced** | All-IP, high speed (100 Mbps – 1 Gbps) |
| 5G | NR (New Radio) | Very fast (Gbps), very low delay, many devices |

**Handoff (handover):** moving an ongoing call from one cell to the next without dropping it.
- **Hard handoff:** break the old link first, then make the new one.
- **Soft handoff:** connect to two base stations at once, then drop the old one (used in CDMA).

**Call drop:** a call cut off in the middle. Causes: weak signal, congestion, failed handoff, interference, poor coverage.

**Call Setup Success Rate:** the ratio of successful calls to all call attempts.

**5G downsides:** higher cost, more towers needed (short range mmWave), battery drain and limited coverage at first. 5G first launched commercially in South Korea and the USA in 2019.

**Group SMS** is a one-to-many message. **Mobile phones use radio waves** (microwaves) as the medium.

**GfG extras on handoff:** *Hard* = break before make (cheap, used in TDM/FDM systems). *Soft* = make before break (better quality and lower latency, but only in CDMA-type networks, not GSM or LTE). *Delayed* = no base station is free, so the call may drop. *Mobile-assisted* = the phone helps the network find a better cell (GSM). The MSC watches signal strength and moves the call. 5G core is software-based and cloud-built, with functions such as UDM, AUSF, PCF, NRF and NSSF (slice manager).

```mermaid
flowchart LR
  P["Mobile phone"] -.-> B["Base station (tower)"]
  B --> C["Controller / MSC"]
  C --> PS["Phone network / Internet"]
```
The phone talks by radio to the nearest tower. The core network then connects the call or data to the wider world.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/handoff-in-cellular-telecommunications/; https://www.geeksforgeeks.org/computer-networks/5g-network-architecture/; https://www.geeksforgeeks.org/cellular-networks/*

**Previous MCQ questions:**
- **The ration of number of successful calls to the number of all call attempts is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **LTE এর পূর্ণ নাম কি?** *[BTRC Assistant Director (Technical) 2022 compact it 64 (ET: MIST)]*
- **Which one of the following is false with respect to 4G and 5G cellular network?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **GPRS এর পূর্ণরূপ কি?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Group sms is ________** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **When an ongoing call or data session can communicate with two base stations at the same time, the phenomenon is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*
- **LTE means -** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **What medium is used to communicate by mobile phones?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **Briefly describe the basis structure at a mobile cellular system with a proper figure.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 676 (ET: N/A)]*
- **(a) Write down the features of 4G wireless networks.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*
- **5G প্রথম কত সালে ও কোথায় চালু হয়?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **Call Drop কী? এর কারণ গুলো উল্লেখ করুন।** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 810 (ET: IBA)]*
- **LTE কী? এর এডভান্সড প্রযুক্তির নাম লিখুন।** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 811 (ET: IBA)]*
- **Write about 5G disadvantages: (a) Increased High Costs (b) Draining Battery of devices. (c) Increased infrastructure development cost** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 928 (ET: CTI)]*
- **Make a list of LTE Network elements.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 988 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **(b) How cellular networks handoff works?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1142 (ET: N/A)]*
- **Write the basic function of GGSN and SGSN. Describe LTE radio technology.** *[BTRC Assistant Director (Technical) 2019 compact it 1145 (ET: N/A)]*

## MAC Address, ARP, RARP & ICMP (5, 11)

**What is it?** Each device has two addresses. The **MAC address** is the *hardware* address burned into the network card. The **IP address** is the *logical* address given by the network.

| Point | MAC address | IP address |
|---|---|---|
| Size | 48 bits (6 bytes), hex | 32 bits (IPv4) or 128 bits (IPv6) |
| Example | `00:1A:2B:3C:4D:5E` | `192.168.1.10` |
| Layer | Data Link (2) | Network (3) |
| Set by | Manufacturer | Admin or DHCP |
| Changes? | Fixed (usually) | Changes when you change network |
| Works | Inside one LAN | Across networks |

- First 24 bits = **OUI** (manufacturer). Last 24 bits = device number.
- MAC types: **unicast**, **multicast**, **broadcast** (`FF:FF:FF:FF:FF:FF`). The lowest bit of the first byte is `1` for multicast.
- When a packet crosses a router, the **IP stays the same** but the **MAC changes** at each hop. That is why a router's next-hop address is a MAC.
- Two IPs can map to the same MAC (for example on one NIC). Both would receive frames sent to that MAC.

**ARP (Address Resolution Protocol):** finds the **MAC address when you know the IP**.
1. Host broadcasts: "Who has 192.168.1.5? Tell me."
2. The owner replies (unicast) with its MAC.
3. The result is saved in the **ARP cache** (`arp -a` shows it).

**RARP (Reverse ARP):** finds the **IP when you know the MAC**. It is old and replaced by BOOTP and DHCP.

**ICMP (Internet Control Message Protocol):** a Layer 3 helper that sends *error and status messages*. Examples: "Destination unreachable" (network unknown), "Time exceeded" (TTL = 0), "Echo request/reply" (used by `ping`).

**Command tools:** `ping` uses ICMP. `tracert` uses ICMP/TTL. `arp -a` shows the ARP table.

**GfG extras:** ARP packet fields: hardware type (`1` = Ethernet), protocol type (`0x0800` = IPv4), address sizes (6 and 4 bytes), operation (`1` = request, `2` = reply), plus sender and target MAC/IP. Cache entries expire after a timeout. Variants: **proxy ARP** (router answers for a remote host), **gratuitous ARP** (a device announces itself and catches duplicate IPs), **inverse ARP**, and **RARP** (obsolete, replaced by BOOTP and DHCP).

```mermaid
sequenceDiagram
  participant A as Host A
  participant All as All hosts
  participant B as Host B
  A->>All: ARP request (broadcast): who has IP B?
  B->>A: ARP reply (unicast): my MAC is xx
```
Only the owner of the asked IP answers. Host A then saves that MAC and sends frames directly.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/arp-protocol/; https://www.geeksforgeeks.org/computer-networks/network-layer-protocols/*

**Previous MCQ questions:**
- **When a host on network A sends a message to a host on network B, which address does the router look at?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Mapping of a known IP address to a MAC layer address is done by which of the following protocols?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **The address resolution protocol (ARP) is used for-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*
- **IP address থেকে MAC address আনার protocol কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **Which protocol is used to send a destination network unknown message back to the originating host?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*

**Previous Written questions:**
- **(a) IP address এবং MAC/MU এর পার্থক্য লেখ।**
- **Mapping between MAC to IP address?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **How many bits are in a MAC address?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **(ক) IP address এবং MAC Address- এর মাঝে তুলনা করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(খ) Address গুলির সংক্ষিপ্ত বর্ণনা দিন। (i) Port Number (ii) IP অ্যাড্রেস (iii) MAC অ্যাড্রেস।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 775 (ET: N/A)]*
- **(i) নিচের MAC Address গুলো কোন ধরনের বের করুন। (a) 4C:23:10:4A:1A:2A (b) 45:24:56:2B:24:12 (c) FF:FF:FF:FF:FF:FF** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 788 (ET: N/A)]*
- **What is difference between MAC Address and IP Address?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1018-1019 (ET: N/A)]*
- **b) Two IP address map to same Ethernet address. Will both of them receive packets?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*
- **What is MAC address?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*
- **(a) Discuss the main role of Address Resolution Protocol (ARP) in the network layer of TCP/IP protocol suite.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **What is ARP? Briefly explain ARP.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841-842 (ET: N/A)]*

## TCP/IP Model (3, 13)

**What is it?** The TCP/IP model is the real-world rule set of the Internet. It was made by the US Department of Defense (DoD). It has **4 layers** (some books show 5 by splitting the bottom one).

| Layer | Job | Protocols | PDU |
|---|---|---|---|
| Application | Talks to the user's program (covers OSI layers 5–7) | HTTP, HTTPS, FTP, SMTP, DNS, DHCP, Telnet, SSH | Data |
| Transport | End-to-end delivery | TCP, UDP | Segment / Datagram |
| Internet | Addressing and routing | IP, ICMP, ARP, IGMP | Packet |
| Network Access (Link) | Sends bits on the local medium (covers OSI layers 1–2) | Ethernet, Wi-Fi, PPP | Frame / Bit |

**Five-layer (hybrid) view:** Application, Transport, Network, Data Link, Physical.

**Encapsulation:** as data goes down, each layer adds its header:
Data → **Segment** (add TCP header) → **Packet** (add IP header) → **Frame** (add MAC header and trailer) → **Bits**.

**Devices per layer:** Router → Internet layer. Switch → Network Access layer. Gateway/firewall → upper layers.

**Which layer are these in?** Email (SMTP, POP3, IMAP) → Application. TCP/UDP → Transport. IP → Internet. HTTPS → Application (secured by TLS).

**HTTPS:** HTTP + TLS/SSL encryption, port 443. It gives privacy, integrity and proof of who runs the website.

**Not a valid TCP/IP layer:** Session and Presentation. Those are OSI-only.

**Number of layers:** TCP/IP = 4 (Internet protocol suite). OSI = 7.

**GfG extras:** advantages — used everywhere, works on any platform, scales well. Disadvantages — complex, weak built-in security, TCP checking adds overhead, and it was not designed for real-time audio/video. Textbooks often draw it with 5 layers by splitting Physical from Data Link.

```mermaid
flowchart TD
  A["Application: HTTP, DNS, SMTP"] --> T["Transport: TCP, UDP"]
  T --> I["Internet: IP, ICMP"]
  I --> N["Network Access: Ethernet, Wi-Fi"]
```
Data starts at the Application layer and each lower layer adds its own header before the bits reach the wire.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/tcp-ip-model/*

**Previous MCQ questions:**
- **How many layer internet protocol suites?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **How many layers Internet protocol suite?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **In TCP/IP model, which one is not a valid layer?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*

**Previous Written questions:**
- **In the TCP/IP model, how is data known in the different layers?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **(b) Explain the TCP/IP protocol switch layers.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1444 (ET: N/A)]*
- **(b) Draw the diagram of TCP/IP protocol suite and mention the name of protocols used in different layers of TCP/IP.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **Tabular representation of TCP/IP layer, functions of each layer, Associate protocols, device, and software in each layer. Different types of network firewalls. Explain NGFW compared to traditional firewall.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 301 (ET: BIBM)]*
- **Explain TCP/IP model and its protocol and device.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*
- **How many TCP/IP layer? Write its Layer name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is TCP/IP model? Briefly explain TCP/IP model.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837 (ET: N/A)], [EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*
- **TCP/IP model এর Layer গুলোর কাজ লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*
- **TCP/IP protocol suite -এর বিভিন্ন স্তরের নাম লিখুন? HTTPs কী? এর ব্যবহারের প্রয়োজনীয়তা সংক্ষেপে বর্ণনা করুন?** *[41th BCS 2021 compact it 882 (ET: N/A)]*
- **বর্তমানে Hybrid network model জনপ্রিয় একটি মডেল। এই মডেলের পাঁচটি Layer হচ্ছে, Application, Transport, Physical, Data link and Network Layer। এদের কাজ দেওয়া আছে বামপাশের কলামে, ডানপাশের কলামে কাজ অনুসারে Layer গুলোর নাম লিখুন।** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975-976 (ET: BUET)]*
- **TCP/IP মডেলের Layers সমূহের কাজ সংক্ষেপে লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1042-1043 (ET: DPI)]*
- **(খ) TCP/IP প্রোটোকল কী কাজ করে তা বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1098 (ET: N/A)]*
- **(b) Draw the diagram of TCP/IP protocol suite and mention the name of protocols used in different layers of TCP/IP.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 71]]*

## Network Topologies (2, 14)

**What is it?** Topology is the *layout* of how devices in a network are connected. **Physical topology** = the real cable layout. **Logical topology** = how data actually flows.

| Topology | How it looks | Good | Bad |
|---|---|---|---|
| **Bus** | All devices on one shared main cable (backbone) | Cheap, needs little cable | If the main cable breaks, the whole network fails. Slow with many users |
| **Ring** | Each device joins two neighbours, forming a loop | Orderly data flow (token passing) | One break can stop the ring (dual ring helps) |
| **Star** | All devices connect to a central hub/switch | Easy to add or remove a device, one cable failure hits only one device | The central device is a single point of failure. More cable |
| **Mesh** | Every device links to every other | Very reliable, no traffic jams | Costly, hard to set up |
| **Tree** | Stars joined in a hierarchy | Good for big networks | If the root fails, sub-trees are cut off |
| **Hybrid** | A mix of two or more | Flexible | Complex |

**Cable formulas (n devices)**
- Bus: `n` drop lines + 1 backbone.
- Star: `n` links.
- Ring: `n` links.
- Full mesh: `n(n−1)/2` links, and each device needs `n−1` ports. Example: 10 devices → 45 links.

**Key facts**
- If one node fails and the *whole network breaks*, that topology is **Bus** (in a broken backbone) or **Ring** (single ring).
- In a Star LAN the central controller is called a **hub** (or switch).
- **Bus vs Ring:** Ring gives every device equal access with no collisions. Bus is cheaper to build. Ring is generally better for performance under heavy load.
- Factors for choosing a topology: cost, cable length, reliability, ease of adding devices, speed and troubleshooting.

```mermaid
flowchart TD
  SW["Central switch"] --- A["PC 1"]
  SW --- B["PC 2"]
  SW --- C["PC 3"]
  SW --- D["PC 4"]
```
This is a star topology. Each PC has its own cable to the switch, so a broken cable affects only that one PC.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/types-of-network-topology/*

**Previous MCQ questions:**
- **Whole network will break if node is defect in which network topology?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*
- **সাধারণত Star topology LAN এর central controller কে কি বলা হয়?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*

**Previous Written questions:**
- **What is the topology in data communication? What are the differences between Bus, Ring, Tree & star topology?** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 515]]*
- **What is Star vs Mesh Topology?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **(b) Define network topology and classify it.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*
- **Write 4 topology name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is Network Topology? Distinguish between Bus, Ring, Tree and Star topology. Discuss how the Bus topology works.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*
- **What is Topology in data communication? What are differences between Bus, Ring, Tree and Star topology? Purpose of IEEE 802.11 committee.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*
- **(খ) একটি নেটওয়ার্কে n সংখ্যক ডিভাইসের জন্যে Bus, Mesh এবং Star টপোলজিতে তারের লিংকগুলোর সংখ্যা কত?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*
- **What is network topology? Write the name all different topology used in computer networking with example, diagram and their activities.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 673 (ET: N/A)]*
- **Write down the types of topology.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **Write down the Disadvantages of Bus topology.** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*
- **(b) Define network topologies with features.** *[National University Assistant Programmer 2020 compact it 977 (ET: DU)]*
- **(d) List some various types of Topologies. What are the factors to choose a topology?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*
- **(খ) Bus and Ring টপোলজির মধ্যে কোনটি ভালো এবং কেন?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1067 (ET: N/A)]*
- **Draw Different type of Network topologies and mention their features.** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*

## Web & File Transfer Protocols (HTTP, HTTPS, FTP, Telnet, SSH) (13, 2)

**What is it?** These Application-layer protocols let you browse websites, move files and control far-away computers.

| Protocol | Full form | Port | Job |
|---|---|---|---|
| **HTTP** | Hypertext Transfer Protocol | 80 | Loads web pages. Not encrypted |
| **HTTPS** | HTTP Secure | 443 | HTTP plus TLS/SSL encryption |
| **FTP** | File Transfer Protocol | 21 (control), 20 (data) | Upload and download files |
| **TFTP** | Trivial FTP | 69 (UDP) | Tiny, simple file transfer |
| **Telnet** | Teletype Network | 23 | Remote text login. Not encrypted |
| **SSH** | Secure Shell | 22 | Secure remote login and file copy |

**HTTP basics**
- The browser sends a **request** (GET, POST, PUT, DELETE). The server sends a **response** with a status code: `200 OK`, `404 Not Found`, `500 Server Error`.
- HTTP is *stateless*: each request is separate. Cookies help remember users.
- **URL** = protocol + domain + path, e.g. `https://example.com/index.html`.

**HTTPS**: uses TLS (older name SSL = Secure Sockets Layer). It gives *encryption*, *integrity* and *authentication* through a digital certificate. It is used for secure browsing, banking and shopping.

**FTP:** the site that offers files is often called an **FTP site**. FTP uses **two connections**: a control connection (commands) and a data connection (files). Passive mode is often needed behind a firewall. **SFTP/FTPS** are the secure versions.

**Remote access:** Telnet works but sends everything, including passwords, as plain text. **SSH** encrypts it and replaced Telnet. **RDP** (port 3389) gives a full remote desktop.

**Web caching:** a cache saves copies of popular pages closer to users. Benefit: faster loading and less Internet traffic. Proxy servers and CDNs do this.

**Layer:** all of these are at the Application layer and use TCP (except TFTP).

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Web server
  B->>S: GET /index.html
  S->>B: 200 OK + page
```
The browser asks for a page and the server answers with a status code and the content.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/protocols-application-layer/; https://www.geeksforgeeks.org/difference-ssh-telnet/*

**Previous MCQ questions:**
- **FTP site are often called ________** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **Which of these is the default port number when using HTTPS?[ HTTPS ব্যবহারের সময় ডিফল্ট পোর্ট নম্বর কোনটি? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*
- **Expansion of FTP is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **What does stands for HTTPs?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **Which of the following is commonly used to remotely access a computer system?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*
- **Which of these is the default port number for many web servers when suing HTTPS?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **What is the port address of FTP protocol?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **URL stands for-** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*
- **Which one of the following is the default port of HTTP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **FTP protocol নিচের কোনটি ব্যবহার করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Which protocol is used for secure web browsing?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **Which protocol is used for secured web browsing?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **Which of the following ports would be commonly used for FTP traffic?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*

**Previous Written questions:**
- **What is Web cashing? Why we use web cashing?** *[Sonali Bank Ltd. Officer IT 2021 compact it 908 (ET: N/A)]*
- **দূরবর্তী কম্পিউটার সংযোগ এর জন্য কোন প্রোটোকল ব্যবহার করা হয়?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*

## NAT & PAT (0, 15)

**What is it?** **NAT (Network Address Translation)** changes the private IP addresses of your inside devices into a public IP address when packets go to the Internet. It changes them back on the way in. It runs on a router or firewall.

**Why do we need NAT?**
- IPv4 addresses are running out. Many devices can share one public IP.
- It hides the internal network, so it adds a little security.
- You can change ISP without renumbering the inside network.

**Private ranges** that NAT usually translates: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

**Types**

| Type | How it works |
|---|---|
| **Static NAT** | One private IP ↔ one fixed public IP (one-to-one). Good for servers |
| **Dynamic NAT** | Private IPs take a public IP from a *pool*, first come first served |
| **PAT (Port Address Translation)** / NAT overload | Many private IPs share *one* public IP. Different **port numbers** tell them apart. Most homes use this |

**NAT terms (Cisco)**: Inside local (private IP of an inside host), Inside global (its public IP), Outside global (public IP of the outside host).

**Translation table example**

| Inside local | Inside global |
|---|---|
| 192.168.1.10:1025 | 203.0.113.5:50001 |
| 192.168.1.11:1025 | 203.0.113.5:50002 |

**Advantages:** saves public IPs, adds privacy, easy to set up. **Disadvantages:** slows the router, breaks end-to-end connection, hard for some apps (VoIP, P2P), makes tracing harder.

**IPv6 and NAT:** IPv6 has so many addresses that NAT is **not needed**.

**Full form:** NAT = Network Address Translation. The connection between public IP and private IP is called NAT.

**GfG extras:** NAT rejects unsolicited incoming packets, which hides the inside network. If the pool of public addresses runs out, packets are dropped. NAT also adds processing work on the router.

```mermaid
flowchart LR
  P1["PC 192.168.1.10"] --> R["NAT Router"]
  P2["PC 192.168.1.11"] --> R
  R -->|"Public IP 203.0.113.5"| I["Internet"]
```
Two PCs with private IPs go out through one router and share the router's single public IP.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/types-of-network-address-translation-nat/; https://www.geeksforgeeks.org/computer-networks/network-address-translation-nat/*

**Previous Written questions:**
- **Network Address Translation (NAT) maps internal networks to the public internet.**
- **Connection between Public IP to Private IP is called __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is NAT? Explain with topological diagram.** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 589 (ET: BUET)]*
- **Explain NAT? Differenc between IPv4 and IPv6.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 549 (ET: BIBM)]*
- **What is NAT? Write down the list of private IP address.** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*
- **Briefly explain Network Address Translation (NAT).** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*
- **(i) Network Address Translation (NAT) ছবি সহ ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 787 (ET: N/A)]*
- **(b) What is NAT? Mention its advantages.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*
- **(a) Why do we need NAT? What are its advantages? Draw a topology diagram to explain NAT.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*
- **Why do we need NAT? Draw a topology diagram to explain NAT.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*
- **What is PAT? How does a network PAT work?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*
- **What is NAT?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*
- **Show the translation process of a NAT Box.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*
- **What is the NAT in Computer networking?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **NAT Stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

## WAN, Telephony & VoIP (SONET, ATM, PSTN, IPTV) (9, 5)

**What is it?** WAN technologies connect networks over long distances, and telephony technologies carry voice.

**Key technologies**
- **PSTN (Public Switched Telephone Network):** the old telephone system, uses circuit switching. A voice channel of about 3.1 kHz bandwidth can carry data using modems at up to about 33.6–56 kbps.
- **SONET/SDH:** high-speed optical standards that carry many channels in time-division frames. SONET is American (OC-1 = 51.84 Mbps). SDH is the international version (STM-1 = 155.52 Mbps).
- **ATM (Asynchronous Transfer Mode):** sends data in fixed **53-byte cells** (5 bytes header + 48 bytes data). It is fast and good for mixed voice and data.
- **WDM:** many light wavelengths share one fiber.
- **ISDN, DSL:** digital services over telephone wires. **HFC** networks use a cable modem and a **CMTS** (Cable Modem Termination System) at the distribution hub.

**VoIP (Voice over IP):** voice is sent as IP packets over the Internet. Protocols: **SIP** (call setup), **H.323**, **RTP** (carries the voice). Needs low delay, low **jitter** (delay variation) and low packet loss. Equipment: IP phone, VoIP gateway, softswitch/PBX, router. **IP telephony** is the same idea.

**IPTV:** television sent as IP packets, with a set-top box. Unlike ordinary Internet video, the operator controls the quality.

**Bangladesh terms (BTRC exams)**
- **IIG** — Internet International Gateway. **IGW** — International Gateway (for voice). **ICX** — Interconnection Exchange. **BTCL / submarine cable** links to the world.

**IPoE vs PPPoE:** *PPPoE* (PPP over Ethernet) needs a login and password each time and the ISP counts each session. *IPoE* (IP over Ethernet) gets its IP straight from DHCP with no login. It is simpler and faster to set up.

**DTMF:** the tones you hear when you dial a phone key; each key is a pair of frequencies (e.g. 697 Hz + 1477 Hz = key "3").

**WAN uses:** leased lines, MPLS, Metro Ethernet, VPN over the Internet.

```mermaid
flowchart LR
  H["Head Office LAN"] --> R1["Router"]
  R1 -->|"WAN link (leased line, fiber)"| R2["Router"]
  R2 --> B["Branch Office LAN"]
```
Two LANs in different cities are joined by routers over a WAN link.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/synchronous-optical-network-sonet/; https://www.geeksforgeeks.org/computer-networks/asynchronous-transfer-mode-atm-in-computer-network/*

**Previous MCQ questions:**
- **What is the acceptance value of dividing point between the wonder and jitter?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **If the voice channel is free in PSTN then what would be the maximum data rate supported by 3.1 KHz bandwidth of voice channel?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **Which of the following is a commonly used protocol for VoIP network communication?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **VOID stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*
- **The _______ is an HFC network device installed inside the distribution hub that receives data from the internet and passes them to the combiner.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*
- **If the end office receives two bursts of analog signals with frequencies of 697 and 1477 Hz, then the number ____ has been punched.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*
- **_______ is a standard to allow telephones on the public telephone network to talk to computers connected to the Internet.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Which of the following WAN technologies requires fiber optics?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*
- **Which of the following WAN technology types does not use an Ethernet cable as a medium for communication and is used for long distances?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*

**Previous Written questions:**
- **White short notes on: (i) SONET/SDH; (ii) IP telephony; (iii) WDM technology; (iv) ATM network** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **(c) Explain IPTV and VOIP.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*
- **Write the full form of the given technologies CX, IGW and IIG. Write feature of there technologies.** *[BTRC Assistant Director (Technical) 2021 compact it 806 (ET: IBA)]*
- **TSCM এর কাজ কী? VoIP পরিচালনায় কী কী সরঞ্জামের প্রয়োজন হয়?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 810 (ET: IBA)]*
- **Write down the difference between IPoE and PPPoE.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839-840 (ET: N/A)]*

## PCM & Sampling (4, 7)

**What is it?** **PCM (Pulse Code Modulation)** turns an *analog* signal (like your voice) into a *digital* stream of 0s and 1s.

**Three steps**
1. **Sampling:** measure the signal's height many times per second.
2. **Quantization:** round each measured value to the nearest of a fixed set of levels.
3. **Encoding:** write each level as a binary number (a code word).

**Nyquist sampling theorem:** to rebuild the signal perfectly, sample at **at least twice the highest frequency**.
`f_s ≥ 2 × f_max`
- Voice up to 4 kHz → sample at 8,000 samples/s.
- Bandpass signal of bandwidth B → sample at least at `2B`.
- **Nyquist interval** = 1 / Nyquist rate.

**Bit rate:** `bit rate = sampling rate × bits per sample`.
Voice: 8000 × 8 = **64 kbps** (one digital voice channel, called DS0).
`Number of levels = 2^n` where n = bits per sample. An 8-bit sample gives 256 levels.

**Quantization noise (SNR):** `SNR(dB) ≈ 6.02 n + 1.76`. More bits = less noise.
With step size Δ, the maximum error is Δ/2.

**Related methods**
- **PAM (Pulse Amplitude Modulation):** sample heights make pulses. It is analog, the first step before PCM.
- **Delta Modulation (DM):** sends only 1 bit per sample, telling whether the signal went up or down compared to the last step. Simple but has *slope overload* and *granular noise*.
- **Codec (coder-decoder):** the device that does digitizing (A/D) and back (D/A).

**Aliasing:** if you sample too slowly, high frequencies appear as false low frequencies. An anti-aliasing filter helps.

**GfG extras:** three sampling styles — *ideal* (theory only), *natural* (finite-width pulses), *flat-top* (most common). Quantization splits the range into `L` zones of height `d = (Vmax − Vmin) / L`. Number of bits per sample: `n = log2(L)`. **Adaptive delta modulation** changes the step size: big steps on steep slopes, small steps on gentle ones.

```mermaid
flowchart LR
  A["Analog signal"] --> S["Sampling"]
  S --> Q["Quantization"]
  Q --> E["Encoding"]
  E --> D["Digital bits"]
```
The smooth wave is measured, rounded and then written as binary, giving a digital stream.

*GfG pages consulted: https://www.geeksforgeeks.org/analog-to-digital-conversion; https://www.geeksforgeeks.org/computer-networks/difference-between-pulse-code-modulation-pcm-and-delta-modulation-dm/*

**Previous MCQ questions:**
- **The technique that is used to digitize analog signal by a codec is called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*
- **A complex bandpass signal has a bandwidth of 300kHz. What is the minimum sampling rate for this signal?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **The human voice normally contains frequencies from 0 to 4000Hz. If bits per sample?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which of the following is strictly used to convert analog to digital signals?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- **a) Determine the Nyquist sampling rate and the Nyquist sampling interval for the signal $X(t) = \sin(2100\pi t)$** *[38th BCS 2018 compact it 1177 (ET: N/A)]*
- **A PCM system have step resolution of 2V. Sinusoidal signal amplitude 10V. SNR=? And total number of bits=?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)], [BTCL Assistant Manager (Technical) 2021 compact it 765 (ET: BUET)]*
- **Draw Delta modulation figure and math. (Approximate)** *[NPCBL Executive Trainee (IT) 2022 compact it 648 (ET: BUET)]*
- **A singla-tone message signal of bandwidth 4KHZ and amplitude 10V is transmitted by \Delta-modulation with step size 2V. Determine the data rate so that slope overloading noise is the minimum.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **A single-tone message signal of bandwidth 4 KHZ is sampled by using a pulse train of frequency 200% higher than the Nyquist rate of the message signal to obtain PAM signal. The duty cycle of the pulse train is 20%. By drawing the amplitude spectrum of the PAM signal, determine its bandwidth.** *[BPSC (Ministry of Home Affairs) Assistant Database Adminis…
- **Define pulse amplitude modulation. Explaine the different type of computer network.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1107 (ET: AUST)]*
- **Consider an audio signal with spectral component limited to the frequency band to 3300Hz. Assume that a sampling rate of 8000s/s with be used to generate a signal power to average needs to be 30dB.** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1154 (ET: RUET)]*

## Network Troubleshooting Commands (7, 2)

**What is it?** When the network fails, a few command-line tools help you find the problem step by step.

| Command | What it does |
|---|---|
| `ping` | Checks if a host is reachable. Uses **ICMP** echo request/reply. Shows the round-trip time |
| `ipconfig` (Windows) / `ifconfig` or `ip a` (Linux) | Shows your IP, mask and gateway |
| `ipconfig /all` | Also shows MAC address, DHCP and DNS info |
| `tracert` (Windows) / `traceroute` (Linux) | Shows the *path* (each router hop) to a destination |
| `nslookup` / `dig` | Tests DNS: gives the IP of a name |
| `netstat` | Lists active connections and listening ports (use `-an`) |
| `arp -a` | Shows the ARP table (IP ↔ MAC) |
| `pathping` | Ping + traceroute combined |

**Check in this order (bottom to top)**
1. **Cable and link light** — is the cable plugged in? A brand-new workstation that cannot talk should first have its *physical connection* checked.
2. **IP settings** — is the IP and mask correct? Did DHCP work (avoid `169.254.x.x`)?
3. **Ping `127.0.0.1`** — tests the TCP/IP software on your own PC (loopback).
4. **Ping your own IP** — tests your network card settings.
5. **Ping the default gateway** — tests the local network.
6. **Ping a remote IP** (e.g. `8.8.8.8`) — tests the Internet path.
7. **Ping a name** (e.g. `google.com`) — if this fails but step 6 works, the problem is **DNS**.

**Examples**
- A host cannot reach the Google server → first try `ping google.com` or `nslookup`, then `tracert`.
- To find the router's MAC → `arp -a`.
- To see which connections are established → `netstat`.
- To check whether a web server is up → `ping` it or use `telnet server 80`.

**Loopback plug:** a small connector that sends a port's own signal back to it. It tests whether the port itself works.

**GfG extras:** `ping` = *Packet Internet Groper*; it shows success, round-trip time (ms) and packet-loss percentage. `tracert` lists each router hop and its time; a timeout means that router did not answer. `pathping` mixes both and shows loss for every hop. All three depend on ICMP.

```mermaid
flowchart TD
  A["Check cable and lights"] --> B["ipconfig: IP OK?"]
  B --> C["ping 127.0.0.1"]
  C --> D["ping gateway"]
  D --> E["ping 8.8.8.8"]
  E --> F["ping google.com (DNS test)"]
```
Test from the closest thing to the farthest. The first step that fails shows where the problem is.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/network-troubleshooting-techniques/; https://www.geeksforgeeks.org/computer-networks/networking-commands-for-troubleshooting-windows/*

**Previous MCQ questions:**
- **A workstation has just been installed on an Ethernet LAN, but cannot communicate with the network. What should you check first?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **To cheek to see of the Web server you are trying to reach is available or is down, which command line utility should you use?** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **A host machine is unable to communicate with google server. Which command is the most appropriate to run at host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **Which of the following commands can be used to find the MAC address of a connecting router?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*
- **An administrator is troubleshooting network connectivity and would like to view the path that packets are taking from workstation A to server: 1. Which of the following command line tools is MOST appropriate to use?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*
- **Which of the following commands would MOST likely be used to list the status of all established TCP connections on port 80?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **Which of the following will list the destination MAC addresses?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*

**Previous Written questions:**
- **Write Command for check LAN connecte?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **Which protocol is used by the ping tools?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

## Error Detection (Parity, Checksum, CRC) (3, 6)

**What is it?** While data travels, noise can flip bits (a 0 becomes 1). Error detection adds extra bits so the receiver can notice this.

**Error types:** **single-bit error** (one bit flips) and **burst error** (a group of bits flips).

**Methods**

| Method | Idea | Strength |
|---|---|---|
| **Parity bit** | Add 1 bit to make the count of 1s even (even parity) or odd (odd parity) | Finds all *odd* numbers of bit errors. Misses even numbers |
| **Checksum** | Add up the data words, invert the sum. Receiver re-adds and checks | Used in IP, TCP, UDP headers. Moderate |
| **CRC** (Cyclic Redundancy Check) | Divide the data by a *generator polynomial* using binary (XOR) division. The remainder is sent as check bits | Very strong. Finds burst errors. Used in Ethernet (CRC-32) |

**Parity example:** data `1011001` has four 1s. For even parity, add `0` → `10110010`. If it arrives as `10110000`, the count of 1s is odd → error found.

**CRC steps**
1. Choose a generator, e.g. `x³ + 1` = `1001` (degree 3).
2. Append 3 zeros to the data. Data `11001001` → `11001001000`.
3. Divide by `1001` using XOR. Take the remainder (3 bits).
4. Replace the appended zeros with the remainder. Send it.
5. Receiver divides the whole thing. **Remainder 0 = no error.**

**Detection vs correction:** detection only says "there is an error". **Correction** (like Hamming code) finds and fixes it. Otherwise the receiver asks for a resend (**ARQ**).

**Name:** CRC = Cyclic Redundancy Check. The technique used for "binary division check" is **CRC**.

**GfG extras:** **Two-dimensional parity** checks rows and columns, so it can *find and fix* a single wrong bit. **Checksum** adds data segments with 1's complement arithmetic; the receiver adds again and expects all 1s. It cannot correct errors and can miss errors that cancel out. CRC steps: append `k−1` zeros, divide (modulo-2) by the generator, use the remainder as the CRC and send data + CRC. CRC is used in Ethernet, HDLC and USB.

```mermaid
flowchart LR
  D["Data"] --> G["Sender adds check bits (CRC)"]
  G --> CH["Noisy channel"]
  CH --> V["Receiver divides again"]
  V -->|"Remainder 0"| OK["Accept"]
  V -->|"Remainder not 0"| ER["Reject / resend"]
```
The receiver repeats the same division. A zero remainder means the data most likely arrived intact.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/error-detection-in-computer-networks/*

**Previous MCQ questions:**
- **Full meaning of CRC is-** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **Which error detection method involves the use of parity bits?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **Type of error which occurs when data is transferred from one device to another is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*

**Previous Written questions:**
- **CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and divisor is 1001.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*
- **A telephone line normally has a bandwidth of 3000 Hz (300 to 3300 Hz) assigned for data communication. The SNR is usually 3162. What will be the capacity for this channel?** *[Combined Bank Assistant Programmer 09.06.2023 compact it 497 (ET: N/A)]*
- **Which technique is used for binary division check in network?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **Explain parity method for error detection. Write down the bit strings of “Delta” using ASCII.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*
- **An end system sends 50 packets per second using the User Datagram Protocol (UDP) over a full duplex 100 Mbps ethernet LAN connection. Each packet consists 1500B of ethernet frame payload data. What is the throughput, when measured at the UDP layer?** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*
- **The message 11001001 is to be transmitted using the CRC polynomial x^3+1 to protect it from the errors. Now find out the message that should be transmitted.** *[BAUST Assistant Programmer 2021 compact it 917-918 (ET: N/A)]*

## OSI vs TCP/IP Comparison (0, 8)

**What is it?** Both models describe how networks talk, but they were built for different reasons. OSI is a *reference* (a teaching guide). TCP/IP is the *working* model of the Internet.

| Point | OSI Model | TCP/IP Model |
|---|---|---|
| Layers | 7 | 4 (or 5) |
| Made by | ISO | US DoD (ARPANET) |
| Approach | Model first, protocols later | Protocols first, model later |
| Session & Presentation | Separate layers | Merged into Application |
| Data Link & Physical | Two layers | One layer (Network Access) |
| Reliability at Network layer | Supports both connectionless and connection-oriented | Connectionless (IP) only |
| Reliability at Transport layer | Connection-oriented only | Both (TCP and UDP) |
| Use | Teaching and reference | Real Internet |
| Strictness | Strict layer boundaries | Flexible |

**Layer mapping**

| OSI | TCP/IP |
|---|---|
| Application, Presentation, Session | Application |
| Transport | Transport |
| Network | Internet |
| Data Link, Physical | Network Access |

**Data names (PDU) from top to bottom:** Data → Segment → Packet → Frame → Bits.

**Other names:** the TCP/IP model is also called the **DoD model** or **Internet protocol suite**.

**Common points:** both are layered, both have Application, Transport and Network-type layers, and both use packet switching.

**Why is TCP/IP more popular?** It is simple, was proven by ARPANET, and every real Internet device supports it.

**GfG extras:** OSI is layered strictly and is only a framework; TCP/IP defines real protocols (TCP, UDP, IP, HTTP). OSI was written before the Internet spread; TCP/IP grew from the practical need of ARPANET. GfG's comparison table draws TCP/IP with five layers (Physical, Data Link, Network, Transport, Application).

```mermaid
flowchart LR
  subgraph OSI
    O7["Application / Presentation / Session"]
    O4["Transport"]
    O3["Network"]
    O2["Data Link / Physical"]
  end
  subgraph TCPIP
    T4["Application"]
    T3["Transport"]
    T2["Internet"]
    T1["Network Access"]
  end
  O7 --- T4
  O4 --- T3
  O3 --- T2
  O2 --- T1
```
Seven OSI layers fold into four TCP/IP layers. The top three OSI layers become one, and the bottom two become one.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/difference-between-osi-model-and-tcp-ip-model/*

**Previous Written questions:**
- **Differentiate between OSI Model and TCP/IP Model. Draw the diagram of 4 Layers of TCP/IP Model including the main function of each layer and related protocols. List some basic functions performed at MAC layer.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*
- **Difference between OSI model and TCP/IP model. Relation between Data, Segment, Packet and Bit in OSI model.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 510 (ET: MIST)]*
- **What is the difference between DOD and OSI model?** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 700 (ET: BUET)]*
- **What is OSI and TCP/IP model and briefly explain?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 870-872 (ET: N/A)]*
- **(d) What do you mean by network protocol? Compare TCP/IP protocol suite and OSI reference model.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1028 (ET: N/A)]*
- **How many layers are used in OSI and TCP/IP model? Draw the layer.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*
- **Explain: ISO, OSI and TCP/IP model with figure.** *[ICT Ministry Assistant Programmer 2017 compact it 1241-1242 (ET: N/A)]*
- **b) Draw the TCP/IP and OSI reference Model diagram.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

## Switching (Circuit vs Packet) (3, 5)

**What is it?** Switching decides how data finds its way through the network from sender to receiver.

**Three main types**
- **Circuit switching:** a dedicated path is set up *before* data flows and stays reserved for the whole call. Example: the old telephone system.
- **Packet switching:** data is cut into **packets**. Each packet travels on its own and shares links with other users. Example: the Internet.
  - **Datagram approach:** each packet is routed separately, may arrive out of order.
  - **Virtual circuit approach:** a path is set up first, and all packets follow it.
- **Message switching:** the whole message is stored at each node and then forwarded (**store and forward**). Delivery can be delayed because each node must store the entire message first.

**Circuit vs packet**

| Point | Circuit switching | Packet switching |
|---|---|---|
| Path | Dedicated | Shared |
| Setup | Needed | Not needed (datagram) |
| Delay | Constant, low | Variable |
| Bandwidth use | Wasteful (idle time reserved) | Efficient |
| Reliability | Fixed path, breaks if a node fails | Can re-route |
| Best for | Voice | Data, Internet |
| Congestion | At setup time | During transfer |

**Why packet switching for the Internet?** Data is *bursty* (short bursts with silence between). Packet switching lets many users share links efficiently, adapts to failures, and costs less. It suits digital data.

**First WAN packet-switching network with distributed control:** **ARPANET**.

**Direct connection sender ↔ receiver:** circuit switching gives a direct connection so data can be sent without delay once the circuit exists.

**GfG extras:** circuit switching has three phases — set-up, data transfer and release; it works at the physical layer and is more reliable, but wastes idle bandwidth. Packet switching works at the Data Link and Network layers, shares bandwidth, scales well and is cheaper, but adds delay variation and gives weak QoS guarantees. Message switching cannot be used for real-time traffic.

```mermaid
flowchart LR
  A["Sender"] --> N1["Switch 1"]
  N1 --> N2["Switch 2"]
  N2 --> B["Receiver"]
  N1 -.-> N3["Switch 3"]
  N3 -.-> N2
```
In circuit switching, only the solid path is reserved. In packet switching, packets may also take the dotted path.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/difference-between-circuit-switching-and-packet-switching/*

**Previous MCQ questions:**
- **In which type of circuit switching, delivery of data is delayed because data must be stored and retrieved from RAM.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **The ________ was the first wide-area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **The direct connection is made between sender & Receiver so data can be transmitted ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **Why is packet switching more suitable for internet communication?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Difference between circuit switching and packet switching. Identify which of the two is predominantly used in Internet communication and justify why?** *[BUET Assistant Programmer 21.06.2025 compact it 1435 (ET: BUET)]*
- **(c) Compare circuit switching and packet switching.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*, *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox…
- **Do you prefer packet switching compared to circuit switching in communication network? If Yes, why? How does packet switching work step by step? What applications use packet switching?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 536 (ET: MIST)]*
- **Why is packet suiting suitable for digital data transmission?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*

## IP Packet Fragmentation & Tunneling (2, 4)

**What is it?** Each network link has a limit on how big a packet can be. This is the **MTU** (Maximum Transmission Unit). Ethernet's MTU is **1500 bytes**. If an IP packet is bigger than the next link's MTU, it must be split into smaller pieces. This is **fragmentation**.

**IPv4 fragment fields**
- **Identification:** same for all fragments of one packet.
- **Flags:** *MF* (More Fragments) = 1 for all but the last. *DF* (Don't Fragment).
- **Fragment offset:** where this piece belongs, counted in units of **8 bytes**.
- **Total length:** length of this fragment.
- **Reassembly** is done only at the **final destination**.

**Example:** A 3000-byte packet (20-byte header + 2980 data) passes a link with MTU 1500. Each fragment can hold 1480 data bytes (a multiple of 8).
- Fragment 1: 1480 data, offset 0, MF = 1.
- Fragment 2: 1480 data, offset 185, MF = 1.
- Fragment 3: 20 data, offset 370, MF = 0.

**Why fragment?** Different links have different MTUs (Ethernet 1500, Token Ring larger). **Problem:** more overhead, more work for routers, and if one fragment is lost the entire packet is resent.

**Types of fragmentation**
- **Transparent:** the next router re-joins the fragments, so later networks see one packet.
- **Non-transparent:** fragments travel on separately and are joined only at the destination (this is how IP works).

**Tunneling:** wrapping one packet *inside another* so it can cross a network that does not understand it.
- Example: an IPv6 packet inside an IPv4 packet to cross an IPv4-only network.
- Used in VPNs (GRE, IPsec, L2TP).
- The tunnel entry adds an outer header. The tunnel exit removes it.

**TTL:** every router reduces the packet's Time To Live by 1. At 0 the packet is dropped and ICMP "Time Exceeded" is sent.

**GfG extras:** an IPv4 datagram can be up to 65,535 bytes. Header fields: identification (16 bits), flags (3 bits: DF and MF) and fragment offset (13 bits, in 8-byte units). If DF = 1 and the packet is too big, it is dropped and an ICMP error is sent. GfG example: a 4000-byte datagram is split into pieces of bytes 0–1399 (offset 0), 1400–2799 (offset 175) and 2800–3999 (offset 350). Fragmentation also disturbs firewalls and NAT.

```mermaid
flowchart LR
  P["3000-byte packet"] --> R["Router (MTU 1500)"]
  R --> F1["Fragment 1"]
  R --> F2["Fragment 2"]
  R --> F3["Fragment 3"]
  F1 --> D["Destination joins them"]
  F2 --> D
  F3 --> D
```
The router cuts the big packet into pieces that fit the next link. The destination puts the pieces back together.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/fragmentation-network-layer/*

**Previous MCQ questions:**
- **In the diagram shown below. L1 is an Ethernet LAN and L2 is a Token-Ring LAN. An IP packet originates from sender S and traverses to R, as shown. The link within each ISP, and across two ISPs, are all point to point optical links. The initial value of TTL is 32. The maximum possible value of TTL field when R receives the datagram is-** *[Rupali Bank Ltd…
- **Assume that Source S and Destination D are connected through an intermediate router R. How many times a packet has to visit the network layer and data link layer during a transmission from S to D?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*

**Previous Written questions:**
- **(a) How do you define packet fragmentation? Explain briefly the transparent and non-transparent fragmentation with necessary diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 481 (ET: N/A)]*
- **(b) Describe briefly the TCP/IP tunneling using appropriate diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 482 (ET: N/A)]*
- **Why network need packet fragmentation? Define different types of packet fragmentation with necessary diagram.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 666 (ET: N/A)]*
- **Suppose a 22-byte packet is to be transmitted through a network of \text{MTU} = 3\text{ byte}. The elementary fragment size is 1\text{ byte}. Show the segment numbering of the above packet. Packet number is 217.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*

## Satellite Communication (2, 4)

**What is it?** A satellite orbits the Earth and relays radio signals between ground stations. It can cover a huge area, including places where cables are hard to lay.

**Working:** ground station → **uplink** → satellite (a **transponder** receives and re-sends on a different frequency) → **downlink** → another ground station.

**Orbit types**

| Orbit | Height | Delay | Use |
|---|---|---|---|
| **LEO** (Low Earth Orbit) | 500–1200 km | Very low | Starlink, imaging, some phones |
| **MEO** (Medium Earth Orbit) | 2000–35,786 km | Medium | GPS, navigation |
| **GEO** (Geostationary) | ~35,786 km | High (~250 ms one way) | TV broadcast, weather. Looks fixed in the sky |

**Fact:** three GEO satellites can cover almost the whole Earth (each covers about one third).

**Active vs passive satellites**
- **Active:** has a transponder and power. It receives, amplifies and re-sends the signal. All modern satellites are active.
- **Passive:** only *reflects* the signal, like a mirror (early Echo balloon).

**Frequency bands:** C band (4/6 GHz), Ku band (12/14 GHz), Ka band (20/30 GHz). The range 1–30 GHz is called the **microwave** range. Higher bands give more bandwidth but suffer more in heavy rain (*rain fade*).

**VSAT (Very Small Aperture Terminal):** a small satellite dish used by banks, ATMs and remote offices for two-way data.

**Disadvantages:** high delay (especially GEO), high cost, weather effects, needs line of sight to the sky.

**Fiber vs satellite for submarine links:** fiber has far more bandwidth, less delay and lower cost. That is why undersea cables carry most international traffic.

**GfG extras:** LEO satellites fly at about 500–1200 km, take 95–120 minutes per orbit, and have short delay, low power loss and cheaper launch. MEO runs from 2,000 to 35,786 km; GPS is the standard example. A GEO satellite orbits at 35,786 km with a period equal to Earth's rotation, so it looks fixed in the sky and covers a huge area.

```mermaid
flowchart LR
  G1["Ground station A"] -->|"Uplink"| SAT["Satellite transponder"]
  SAT -->|"Downlink"| G2["Ground station B"]
```
The ground station sends up on one frequency. The satellite changes the frequency and sends it back down to another station.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/global-mobile-satellite-system/*

**Previous MCQ questions:**
- **VSAT বলতে বুঝায়?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **A frequency range 1\text{ GHz to }30\text{ GHz} is referred to as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **(b) Difference between active and passive satellites.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*
- **(c) Briefly describe different types of earth orbital satellite.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*
- **Satellite ভিত্তিক যোগাযোগের একটি অসুবিধা লিখুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*
- **How does mobile work? How many satellites are required to cover the earth?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1279-1280 (ET: N/A)]*

## Client-Server, Peer-to-Peer & RPC (5, 0)

**What is it?** These are the two main ways applications share work over a network.

**Client-Server model**
- **Server:** a powerful program or computer that *provides* a service (web server, file server, database server). It waits for requests.
- **Client:** a program that *asks* for the service. A web browser is a client.
- Examples: web browsing, email, banking apps, a database cluster's front-end.
- Good: central control, easy backup and security. Bad: if the server goes down, service stops; the server can get overloaded.

**Peer-to-Peer (P2P) model**
- Every computer is both client and server. There is no central server.
- Examples: BitTorrent, and **Skype** (early Skype used a P2P architecture for conversations).
- Good: no single point of failure, cheap. Bad: harder to secure and manage.

| Point | Client-Server | Peer-to-Peer |
|---|---|---|
| Control | Central server | Shared by all |
| Cost | Higher | Lower |
| Security | Easier | Harder |
| Failure risk | Server is a single point | Spread out |

**Client program job:** in a client-server system, the client program *starts* the conversation, sends requests, and shows the results to the user.

**RPC (Remote Procedure Call):** lets a program call a function that runs on *another* computer as if it were local. On the client side, RPC provides a **stub** (a small stand-in function), a separate one for each remote procedure. The stub packs the data, sends it, waits and returns the reply.

**Cluster:** a group of computers working as one system. In a client-server cluster a **load balancer** shares requests among the servers.

```mermaid
flowchart LR
  C1["Client 1"] --> S["Server"]
  C2["Client 2"] --> S
  C3["Client 3"] --> S
  S --> DB["Database"]
```
Many clients send requests to one server. The server answers each and may use a database behind the scenes.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/what-is-rpc-mechanism-in-distributed-system/*

**Previous MCQ questions:**
- **RPC provides a(an) ________ on the client side, a separate one for each remote procedure.** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*
- **Which of the following is an example of a client server model?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **In client server system what does the client program?** *[DESCO Assistant Engineer (CSE) 2016 compact it 258 (ET: N/A)]*
- **What type of architecture does Skype use while conversation?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*
- **Which approach is used in the client server model of the cluster?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*

## SNMP & Network Management (4, 0)

**What is it?** **SNMP (Simple Network Management Protocol)** lets an administrator watch and control network devices such as routers, switches and servers from one place. It works at the Application layer, uses **UDP ports 161 and 162**.

**Parts**
- **Manager (NMS):** the management station (the admin's software).
- **Agent:** small software inside each device that answers the manager.
- **MIB (Management Information Base):** a database of device values (traffic, CPU, status). Each item has an **OID**.

**Operations**
- `GET` — read a value. `SET` — change a value. `TRAP` / `INFORM` — the device sends an alarm on its own.

**Versions:** v1 (basic), v2c (better, still weak security), **v3** (adds encryption and authentication).

**What it is used for:** watch bandwidth use, find which employee or device uses most traffic, catch failures, and raise alerts. Related tools are **NetFlow/sFlow** (show who is using bandwidth) and **Syslog** (logs).

**Warning:** polling many devices very often, or heavy SNMP traffic, can overload the CPU of a managed device. SNMP is the protocol that can cause CPU overload on a managed device.

**SNMP vs SMTP:** SNMP = *management*; SMTP = *sending email*. **Managed switch:** a switch that can be configured and monitored (SNMP, VLANs, port settings). An **unmanaged switch** works out of the box with no control.

**Network management areas (FCAPS):** Fault, Configuration, Accounting, Performance, Security.

```mermaid
flowchart LR
  M["SNMP Manager (NMS)"] -->|"GET / SET"| A["Agent in router or switch"]
  A -->|"Response / Trap"| M
  A --- MIB["MIB database"]
```
The manager asks; the agent answers using the MIB. The agent can also raise a trap by itself when something goes wrong.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/simple-network-management-protocol-snmp/*

**Previous MCQ questions:**
- **Which of the standard protocol for network management features?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **Which of the standard protocol for network management features?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **An administrator would like to monitor the network to evaluate which employees are using an excessive amount of bandwidth on peer to peer sharing services. Which of the following monitoring techniques would be best?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*
- **Which protocol can cause overload on a CPU of a managed device?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*

## IoT & mmWave (0, 3)

**What is it?** **IoT (Internet of Things)** means everyday objects — sensors, lights, meters, cars, watches — that connect to the Internet and share data without human help.

**Basic components of IoT**
1. **Sensors/devices** collect data (temperature, motion).
2. **Connectivity** sends it (Wi-Fi, Bluetooth, Zigbee, LoRa, cellular).
3. **Data processing** (cloud or edge) analyses it.
4. **User interface** shows it or lets you control the device (app, dashboard).

**Examples:** smart home, smart meters, farming sensors, wearable health trackers, smart cities.

**mmWave (millimetre wave):** radio waves in the **30–300 GHz** range (wavelength 1–10 mm). 5G uses parts of it (24–100 GHz).
- **Pros:** huge bandwidth, very high speed (multi-Gbps), very low delay.
- **Cons:** short range, easily blocked by walls, rain and even leaves, so it needs many small cells.

**Use of mmWave in IoT**
- Fast data for dense sensors in factories and smart cities.
- Precise **radar sensing** (detect motion, gestures, vital signs, distance).
- Wireless backhaul for small cells.
- Low interference because it is high-frequency and beams are narrow.
- Combined with **beamforming** antennas to point signals at devices.

**Challenges:** line-of-sight need, high hardware cost, power use, security of huge numbers of devices.

**GfG extras:** IoT architecture has four layers: sensing, network, data processing and application. Main components: things with sensors and actuators, embedded processors, connectivity modules (Wi-Fi, Bluetooth, cellular, LPWAN) and gateways that translate protocols and forward data to the cloud or edge.

```mermaid
flowchart LR
  S["Sensor"] --> G["Gateway"]
  G --> C["Cloud"]
  C --> U["User app"]
  U --> A["Actuator (control)"]
```
A sensor sends data through a gateway to the cloud. The user sees it and can send a command back to a device.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/introduction-to-internet-of-things-iot-set-1/; https://www.geeksforgeeks.org/computer-networks/architecture-of-internet-of-things-iot/*

**Previous Written questions:**
- **What is the use of mmWave in IoT?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*
- **What is IoT? Brefly explain.** *[Mongla Port Authority Assistant Programmer 2023 compact it 571 (ET: N/A)]*
- **How can you define IoT? What are the basic components of IoT?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*

## Spread Spectrum & CDMA (0, 3)

**What is it?** **Spread spectrum** spreads a signal over a much wider bandwidth than it needs. This makes it harder to jam, harder to spy on and better against interference. It was first developed for the military.

**Two main techniques**

| Point | **FHSS** (Frequency Hopping) | **DSSS** (Direct Sequence) |
|---|---|---|
| Idea | Carrier *hops* between many frequencies in a secret pattern | Each data bit is multiplied by a fast *chip code*, spreading the signal |
| Bandwidth use | Uses many narrow channels, one at a time | Uses one wide channel all the time |
| Used in | Bluetooth, early Wi-Fi | CDMA phones, GPS, 802.11b |
| Strength | Good against narrow-band interference | Good against noise and gives high resistance to jamming |

**CDMA (Code Division Multiple Access):** many users transmit *at the same time on the same frequency*. Each user has a unique code (like people talking different languages in one room). The receiver uses the matching code to pick out its own signal.

**Processing gain** = the spread bandwidth ÷ the original bandwidth.

**Limitations of CDMA**
- **Near-far problem:** a nearby user's strong signal drowns a far user's.
- **Self-interference:** capacity drops when many users share the codes (need power control).
- Needs accurate synchronisation and complex hardware.
- Soft capacity: more users mean worse quality for all.
- Wide bandwidth is needed.

**Multiple access methods:** FDMA (frequency slices), TDMA (time slices), CDMA (codes).

**GfG extras:** FHSS changes carrier frequency in a pseudo-random pattern known to both ends. DSSS replaces each data bit with `n` chips; the chip rate is the speed of those chips. DSSS handles noise better and supports about 11 Mbps; FHSS supports about 3 Mbps. CDMA gives every user the same band but a different code, and commonly uses DSSS.

```mermaid
flowchart LR
  D["Data bits"] --> X["Multiply by chip code"]
  X --> W["Wide-band signal"]
  W --> R["Receiver applies same code"]
  R --> O["Original data"]
```
The code spreads the signal wide. Only the receiver with the same code can squeeze it back into the original data.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/what-is-spread-spectrum/; https://www.geeksforgeeks.org/computer-networks/fhss-vs-dsss/*

**Previous Written questions:**
- **What are the limitaions of CDMA?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Mention the basic differences between frequency-hopped spread spectrum (FHSS) and direct sequence spread spectrum (DSSS) techniques.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **What is CDMA? Briefly explain.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1122 (ET: BREB)]*

## Line Coding & Digital Encoding (1, 2)

**What is it?** Line coding turns digital data (1s and 0s) into a *digital signal* (voltage levels) that can travel on a wire.

**Goals of a good line code:** no DC component, self-synchronization (clock can be found from the signal), low bandwidth, error detection and noise resistance.

**Main types**

| Code | Rule |
|---|---|
| **Unipolar NRZ** | 1 = positive voltage, 0 = zero voltage |
| **NRZ-L** | 1 = one level (e.g. high), 0 = the other level (low). Level = bit |
| **NRZ-I** | A 1 = *change* of level, a 0 = no change |
| **RZ** | Signal returns to zero in the middle of each bit |
| **Manchester** | 0 = high-to-low mid-bit, 1 = low-to-high mid-bit (IEEE 802.3 style). Transition in every bit gives synchronisation |
| **Differential Manchester** | Always a mid-bit transition. A 0 = also change at start, a 1 = no change at start (Token Ring) |
| **AMI (Bipolar)** | 0 = zero, 1 = alternating + and − voltage |

**Example:** the string `01001110` in **NRZ-L** (1 = high, 0 = low): low, high, low, low, high, high, high, low.

**Trade-offs:** Manchester is easy to sync but needs *twice* the bandwidth of NRZ. NRZ has long runs of the same bit that lose synchronization.

**Line coding vs modulation:** line coding = digital data → digital signal. Modulation = data → analog carrier wave.

**Block coding (4B/5B, 8B/10B):** a helper step that adds extra bits to guarantee enough transitions.

**GfG extras:** NRZ keeps the level steady for the whole bit, so a long run of equal bits loses synchronization. NRZ-I: a transition at the *start* of the bit means 1. Manchester: low-to-high in mid-bit = 1, high-to-low = 0. Differential Manchester: a transition at the start = 0, none = 1. AMI: 0 = zero volts; every 1 flips between positive and negative.

```mermaid
flowchart LR
  D["Digital data 01001110"] --> E["Line encoder"]
  E --> S["Voltage signal on wire"]
  S --> DEC["Line decoder"]
  DEC --> O["Digital data"]
```
The encoder maps bits to voltage levels. The decoder at the other end maps the voltages back to bits.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/digital-to-digital-conversion-in-computer-network/; https://www.geeksforgeeks.org/computer-networks/manchester-encoding-in-computer-network/*

**Previous MCQ questions:**
- **A line coding scheme of digital to digital conversion in given below. What is the name of this line coding technique?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)]*

**Previous Written questions:**
- **Assume we want to transmit the following binary string: 01001110. Show the resulting signal on the one using the following line coding techniques: (i) NRZ-L (ii) Manchester NRZ (iii) Unipolar RZ (binary string: 11011000100)** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 638 (ET: N/A)]*
- **What is Line coding? What is the different line coding techniques?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 869-870 (ET: N/A)]*

## VLAN (1, 2)

**What is it?** A **VLAN (Virtual LAN)** splits one physical switch into several *separate logical networks*. Devices in different VLANs cannot talk to each other directly, even if they plug into the same switch.

**Why use VLANs?**
- Isolate departments (HR, Finance, IT) for **security**.
- Reduce **broadcast traffic** (each VLAN is its own broadcast domain).
- Easy management: move users by changing a setting, not cables.
- Save cost: one switch serves many groups.

**Types**
- **Static VLAN (port-based):** the admin assigns each *port* to a VLAN by hand.
- **Dynamic VLAN:** the VLAN is chosen automatically from the device's MAC address or user login (using a VMPS or RADIUS server).

**Key terms**
- **Access port:** belongs to one VLAN (for a PC).
- **Trunk port:** carries traffic for *many* VLANs between switches. It uses **IEEE 802.1Q tagging**, which adds a 4-byte VLAN tag to each frame.
- **VLAN ID:** 1 – 4094.
- **Inter-VLAN routing:** for VLANs to talk, you need a router ("router-on-a-stick") or a Layer 3 switch.

**VLAN vs subnet:** a VLAN is a *Layer 2* idea (broadcast domain). A subnet is a *Layer 3* idea (IP range). Usually one VLAN maps to one subnet (e.g. VLAN 10 ↔ 192.168.10.0/24).

**Components needed to create VLANs:** a *managed switch* (an unmanaged switch cannot do VLANs).

**GfG extras:** IEEE 802.1Q inserts a 4-byte tag and recomputes the FCS; it supports up to 4,096 VLAN IDs. The **native VLAN** (VLAN 1 by default) carries untagged frames on a trunk. **VTP** (VLAN Trunking Protocol, Cisco) shares VLAN lists between switches. **ISL** is Cisco's older trunk tagging.

```mermaid
flowchart TD
  SW["Managed switch"] --> V10["VLAN 10: HR"]
  SW --> V20["VLAN 20: Finance"]
  SW --> V30["VLAN 30: IT"]
  R["Router / L3 switch"] -.->|"Inter-VLAN routing"| SW
```
One switch, three separate logical networks. Only the router can pass traffic between them.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/virtual-lan-vlan/; https://www.geeksforgeeks.org/inter-switch-link-isl-ieee-802-1q/*

**Previous MCQ questions:**
- **Which of the following network components would be used to create VLANs?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- A large organization wants to isolate different departments and user groups within the same physical network to improve security, reduce broadcast traffic, and manage network resources efficiently. The network administrator is considering either subnetting or VLANs to achieve this isolation. Compare subnetting and VLANs in this scenario and determine whic…
- **What is VLAN? Difference between static and dynamic VLAN.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*

## Firewall & Network Security (1, 1)

**What is it?** A **firewall** is a security guard between two networks (e.g. your LAN and the Internet). It allows or blocks traffic based on rules.

**Types**
- **Packet-filtering firewall:** checks each packet's IP address, port and protocol. Works at OSI **Layer 3/4** (Network/Transport). Basic and fast.
- **Stateful inspection firewall:** remembers the state of each connection, so it allows replies to requests you made.
- **Proxy/application firewall:** works at Layer 7 and understands HTTP, FTP, etc.
- **Next-Generation Firewall (NGFW):** adds deep packet inspection, intrusion prevention and app control.

**Rule example (ACL):** `allow tcp any → 192.168.1.10 port 443`; `deny all`. Default best practice is *deny everything, then allow only what is needed*.

**Firewall vs gateway**
- **Firewall:** filters traffic for security.
- **Gateway:** connects *different* networks or protocols and translates between them. A device can be both, but the jobs are different.

**Hardware vs software firewall:** a hardware firewall protects the whole network. A software firewall protects one computer.

**DMZ (Demilitarised Zone):** a middle network where public servers (web, mail) sit, so if they are hacked the inner LAN stays safe.

**Cyber threats by OSI layer (examples)**
- Application: SQL injection, phishing. Presentation: SSL stripping.
- Session: session hijacking. Transport: SYN flood, port scanning.
- Network: IP spoofing, ping flood. Data Link: MAC flooding, ARP spoofing.
- Physical: cable tapping, jamming.

**SSL/TLS:** protocol that encrypts connections at the Transport/Application boundary; the base of HTTPS.

**GfG extras:** a *stateless* packet filter checks each packet alone and is very fast. A *stateful* firewall works at Layers 3–4, records connection details (IPs, ports) and spots forged packets. A *proxy firewall* works at the Application layer and can inspect every layer, giving the most secure type of connection.

```mermaid
flowchart LR
  I["Internet"] --> F["Firewall (rules)"]
  F --> D["DMZ: web, mail servers"]
  F --> L["Inner LAN"]
```
Every packet from the Internet meets the firewall rules first. Public servers sit in the DMZ, and the private LAN is kept behind.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/introduction-of-firewall-in-computer-network/; https://www.geeksforgeeks.org/computer-networks/types-of-network-firewall/*

**Previous MCQ questions:**
- **In Which layer basic packet filtering firewall works of OSI model?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- **Write down the difference between gateway and firewall.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*

## Software Defined Networking (SDN) (0, 1)

**What is it?** In a normal network every router and switch has its own brain (control plane) and its own muscle (data plane). **SDN (Software Defined Networking)** separates them. One central **controller** (the brain) tells simple switches (the muscle) what to do.

**Three layers**
1. **Application layer:** apps such as load balancers, firewalls or routing logic that use the network.
2. **Control layer:** the **SDN controller** (e.g. OpenDaylight, ONOS). It has a global view of the network.
3. **Infrastructure layer:** switches and routers that just forward packets.

**Interfaces**
- **Northbound API:** controller ↔ applications (usually REST).
- **Southbound API:** controller ↔ switches. The best known is **OpenFlow**.

**How OpenFlow works:** each switch has a **flow table** (match → action). If a packet matches a rule, the action is done (forward, drop, modify). If it does not, the switch asks the controller and the controller installs a new rule.

**Benefits:** central control and easy management, fast changes from software, better use of links, easy automation, lower cost using simple hardware.
**Drawbacks:** the controller is a single point of failure and a security target, new skills needed, latency to reach the controller.

**Traditional vs SDN**

| Point | Traditional | SDN |
|---|---|---|
| Control | In each device | Centralised controller |
| Config | Device by device | One place, by software |
| Flexibility | Low | High |

```mermaid
flowchart TD
  APP["Applications"] -->|"Northbound API"| C["SDN Controller"]
  C -->|"Southbound API (OpenFlow)"| S1["Switch 1"]
  C --> S2["Switch 2"]
  C --> S3["Switch 3"]
```
The controller decides. The switches only carry out its rules.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/software-defined-networking/; https://www.geeksforgeeks.org/computer-networks/architecture-of-software-defined-networks-sdn/*

**Previous Written questions:**
- **What is SDN?** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*

## First-Hop Redundancy (VRRP & HSRP) (0, 1)

**What is it?** Hosts in a LAN use one **default gateway** (router) to reach the outside. If that router dies, everyone loses the Internet. **First-hop redundancy protocols** solve this by letting two or more routers share *one virtual IP address*. If the main router fails, the backup takes over at once.

**VRRP (Virtual Router Redundancy Protocol)**
- Open standard (IETF, RFC 5798). Works on any vendor's routers.
- One router is **Master** (active). The others are **Backups**.
- The group shares a **virtual IP** and a virtual MAC. Hosts use the virtual IP as their gateway.
- The Master sends **advertisements** (multicast `224.0.0.18`) regularly. If a Backup stops hearing them, it becomes the new Master.
- The router with the **highest priority** (0–255, default 100) is Master.

**HSRP (Hot Standby Router Protocol)**
- Cisco's own protocol. Works like VRRP with **Active** and **Standby** routers.
- Uses multicast `224.0.0.2` (v1) with hello packets.

**GLBP** (Cisco) also shares the load between routers.

| Point | VRRP | HSRP |
|---|---|---|
| Owner | Open standard | Cisco proprietary |
| Main router | Master | Active |
| Backup | Backup | Standby |

**Benefit:** high availability. There is no need to change the gateway setting on any PC when a router fails.

**GfG extras:** VRRP is a network-layer protocol with **IP protocol number 112**. HSRP and GLBP are Cisco-only; VRRP is an open standard. GLBP also shares traffic among the routers. HSRP allows one active router at a time and any number of standby routers.

```mermaid
flowchart TD
  PC["PCs (gateway = virtual IP)"] --> V["Virtual IP 192.168.1.1"]
  V --> M["Router A (Master)"]
  V -.-> B["Router B (Backup)"]
  M --> I["Internet"]
  B -.-> I
```
PCs always use the virtual IP. Router B silently takes over if Router A stops answering.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/firsthop-redundancy-protocol/; https://www.geeksforgeeks.org/computer-networks/hsrp-vs-vrrp-vs-glbp-protocols/*

**Previous Written questions:**
- **State the network protocol of VRRP?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1359 (ET: BUET)]*

## IPv4 to IPv6 Transition Mechanisms (0, 0)

**What is it?** The world cannot switch to IPv6 in one day. Many networks still run IPv4 only. **Transition mechanisms** let IPv4 and IPv6 live together while the change happens.

**Three main approaches**
1. **Dual stack:** each device runs *both* IPv4 and IPv6 at the same time. It uses whichever the other side supports. Simple, but needs both address types.
2. **Tunneling:** an IPv6 packet is placed *inside* an IPv4 packet to cross an IPv4-only network.
   - **Manual tunnels (6in4)**, **6to4**, **Teredo** (through NAT), **ISATAP**, **GRE**.
3. **Translation:** a device converts between IPv4 and IPv6.
   - **NAT64** with **DNS64:** lets IPv6-only clients reach IPv4 servers.
   - **NAT-PT** (older, obsolete). **464XLAT:** used on mobile networks.

**Header difference to remember:** IPv6 header is a fixed 40 bytes and has no checksum or fragmentation by routers.

**Comparison**

| Method | Idea | Use case |
|---|---|---|
| Dual stack | Run both | Preferred when possible |
| Tunneling | Wrap IPv6 in IPv4 | Cross IPv4-only links |
| Translation | Convert packets | IPv6-only ↔ IPv4-only |

**Why it may come in exams:** IPv6 has 13 MCQs and 13 written questions, and one MCQ already asks about encapsulating IPv4 in IPv6 ("tunneling"). A deeper question on transition methods is likely.

**GfG extras:** GfG lists dual stack, tunneling (6to4, Teredo for hosts behind an IPv4 NAT, ISATAP inside one organization) and translation (NAT-PT). GRE tunnels can carry the traffic too.

```mermaid
flowchart LR
  A["IPv6 host"] --> R1["Tunnel entry router"]
  R1 -->|"IPv6 packet inside IPv4 packet"| I["IPv4-only network"]
  I --> R2["Tunnel exit router"]
  R2 --> B["IPv6 host"]
```
The IPv6 packet rides inside an IPv4 wrapper across the old network and is unwrapped at the other side.

*GfG pages consulted: https://www.geeksforgeeks.org/transition-from-ipv4-to-ipv6-address/; https://www.geeksforgeeks.org/ipv6-transition-mechanisms/*

## Network Virtualization & Cloud Networking (0, 0)

**What is it?** **Virtualization** means creating *software versions* of hardware. In networking it means running switches, routers and firewalls as software on ordinary servers, and running many separate virtual networks on the same physical one.

**Key ideas**
- **Virtual machine (VM):** a software computer on a physical host, managed by a **hypervisor** (VMware, KVM, Hyper-V).
- **Virtual switch (vSwitch):** a software switch that links VMs inside one host.
- **VXLAN / overlay networks:** wrap Layer 2 frames in UDP packets so virtual networks can stretch across a data center.
- **NFV (Network Functions Virtualization):** run functions like firewall, router, load balancer as software (VNFs) instead of separate boxes.
- **VLAN** is a simple older form of network virtualization.

**Cloud models**
- **IaaS** (raw servers/network), **PaaS** (platform to run apps), **SaaS** (finished apps like Gmail).
- **Public, private and hybrid cloud.**

**Cloud networking parts:** **VPC** (Virtual Private Cloud — your own private network inside a public cloud), subnets, security groups (virtual firewalls), virtual routers, gateways, load balancers and **VPN or direct links** to on-premises offices.

**Containers (Docker/Kubernetes)** have their own virtual networks too.

**SDN vs NFV:** SDN separates control from forwarding. NFV moves the network *functions* to software. They work well together.

**Benefits:** fast setup, lower hardware cost, easy scaling, isolation between customers. **Risks:** VM escape, misconfiguration, shared-host attacks.

**Why it may come in exams:** cloud, virtualization and SDN are now in the syllabus of bank and BCC IT jobs. Only "What is SDN?" has appeared so far.

**GfG extras:** NFV has three parts: virtualized infrastructure (compute, storage, network), the VNFs, and management/orchestration. **VXLAN** wraps Ethernet frames in UDP packets and adds a 24-bit segment ID, giving about 16 million networks instead of the 4,096 VLAN limit. Related tunnels: NVGRE and GRE.

```mermaid
flowchart TD
  H["Physical server"] --> HV["Hypervisor"]
  HV --> V1["VM 1"]
  HV --> V2["VM 2"]
  HV --> VS["Virtual switch"]
  VS --> NIC["Physical NIC to network"]
```
One real server hosts many VMs. A virtual switch links them and connects them to the real network.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/network-functions-virtualization/; https://www.geeksforgeeks.org/computer-networks/network-virtualization-in-cloud-computing/*

## VPN & IPsec (0, 0)

**What is it?** A **VPN (Virtual Private Network)** builds a secure, private "tunnel" across the public Internet. Data inside the tunnel is *encrypted*, so outsiders cannot read it. It lets a worker at home use the office network safely, or joins two branch offices.

**Types**
- **Remote-access VPN:** one user ↔ company network (a laptop with VPN software).
- **Site-to-site VPN:** office LAN ↔ office LAN through routers/firewalls.

**IPsec (Internet Protocol Security)** is the most common VPN suite. It works at Layer 3.
- **AH (Authentication Header):** proves who sent the packet and that it was not changed. No encryption.
- **ESP (Encapsulating Security Payload):** encrypts the data *and* can authenticate.
- **IKE:** the protocol that sets up keys between the two ends.
- **Modes:** *Transport mode* protects only the data part. *Tunnel mode* wraps and protects the entire original packet (used in VPNs).

**Other VPN protocols:** SSL/TLS VPN (works through a web browser), **OpenVPN**, **WireGuard**, **L2TP/IPsec**, **PPTP** (old and weak), **GRE** (tunnel only, no encryption).

**Three goals (CIA):** Confidentiality (encryption), Integrity (no change), Authentication (right person).

**Why it may come in exams:** tunneling and "private network on a public network" already appear in questions. The next step is asking how a VPN or IPsec works.

**GfG extras:** IPsec setup has two phases. *Phase 1* uses IKE to build a secure channel and swap keys. *Phase 2* (Quick Mode) agrees the Security Associations (SA) that decide how data is protected. **Tunnel mode** encrypts the whole original packet (site-to-site); **transport mode** protects only the data (host-to-host).

```mermaid
flowchart LR
  U["Remote user"] -->|"Encrypted tunnel over Internet"| G["VPN gateway"]
  G --> L["Company LAN"]
```
The user's traffic is wrapped and encrypted, travels over the open Internet, and is unwrapped at the company gateway.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/ip-security-ipsec/; https://www.geeksforgeeks.org/computer-networks/what-is-vpn-how-it-works-types-of-vpn/*

## Wireless Security (WEP, WPA2, WPA3) (0, 0)

**What is it?** Wireless signals travel through the air, so anyone nearby can capture them. Wi-Fi security protects the network with **encryption** and **authentication**.

| Standard | Year | Encryption | Status |
|---|---|---|---|
| **WEP** | 1997 | RC4 with weak 24-bit IV | Broken. Cracked in minutes. Never use |
| **WPA** | 2003 | TKIP | Better, but old |
| **WPA2** | 2004 | **AES-CCMP** | Strong. Most common |
| **WPA3** | 2018 | AES + **SAE** handshake | Strongest. Stops offline password guessing |

**Modes**
- **Personal (PSK):** everyone shares one password. For homes.
- **Enterprise (802.1X):** each user has their own login checked by a **RADIUS** server. For companies.

**Common attacks:** eavesdropping, **evil twin** (fake access point with a real-looking name), **deauthentication** attack, **KRACK** (WPA2 handshake attack), password cracking (dictionary), rogue access points.

**Good practices:** use WPA2/WPA3, long random passphrase, turn off WPS, change default router password, hide or rename SSID (a small help), update firmware, use guest network for visitors, MAC filtering (weak help only).

**Why it may come in exams:** Wi-Fi, Bluetooth and mobile networks are among the most repeated topics, but questions so far ask only about speed, range and definitions, not security.

**GfG extras:** WEP uses the RC4 stream cipher with 40-bit or 104-bit keys; a 2001 disclosure showed it was broken. WPA came in 2003 with 802.11i and added message-integrity checks. WPA2 adds AES-CCMP and pre-shared keys. WPA3 was announced in January 2018 and uses GCMP.

```mermaid
sequenceDiagram
  participant C as Client
  participant AP as Access point
  C->>AP: Probe and connect request
  AP->>C: Ask for authentication
  C->>AP: Password proof (handshake)
  AP->>C: Keys agreed, encrypted link starts
```
After the handshake, both sides hold the same key and all data over the air is encrypted.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/difference-between-wep-and-wpa/; https://www.geeksforgeeks.org/computer-networks/what-is-wpa3-vs-wpa2/*

## Spanning Tree Protocol (STP) (0, 0)

**What is it?** If you connect switches in a loop (for backup), a broadcast frame can circle forever. This is a **broadcast storm** and can crash the network. **STP (Spanning Tree Protocol, IEEE 802.1D)** keeps the backup links but *blocks* some ports so that the network has no loops. If a working link fails, a blocked port opens.

**How it works**
1. Switches elect one **Root Bridge** — the switch with the *lowest Bridge ID* (priority + MAC address).
2. Every other switch finds its **best path (lowest cost) to the root**. The port on that path is the **Root Port**.
3. On each segment, one port is the **Designated Port** (forwards traffic).
4. All other ports go to **Blocking** state.

**Port states:** Blocking → Listening → Learning → Forwarding (plus Disabled). Old STP takes 30–50 seconds to converge.

**Versions**
- **STP** (802.1D): slow.
- **RSTP** (802.1w, Rapid STP): converges in a few seconds.
- **MSTP** (802.1s): one tree for many VLANs. **PVST+**: Cisco, one tree per VLAN.

**Related tools:** **BPDU** = the messages switches send to build the tree. **PortFast** = skip the delay on ports with PCs. **BPDU Guard** = shut a port if it hears a BPDU.

**Why it may come in exams:** loops, redundancy and switch topics are common. STP has already appeared as a passing mention in one question about congestion, so a direct question is plausible.

**GfG extras:** the **Bridge ID is 8 bytes** (2-byte priority + 6-byte base MAC); lowest ID wins, and a tie on priority is broken by the lower MAC. Every port on the root bridge is a designated port. An **alternate port** is a backup that stays in blocking state.

```mermaid
flowchart TD
  R["Root Bridge (SW1)"] --> A["SW2 (forwarding)"]
  R --> B["SW3 (forwarding)"]
  A -.->|"Blocked port"| B
```
The link between SW2 and SW3 would make a loop, so STP blocks one end of it. It wakes up only if another link fails.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/root-bridge-election-in-spanning-tree-protocol/; https://www.geeksforgeeks.org/computer-networks/spanning-tree-port-states/*

## Quality of Service (QoS) & Traffic Shaping (0, 0)

**What is it?** Networks carry many kinds of traffic at once. A voice call needs low delay. A file download needs speed. **QoS (Quality of Service)** gives important traffic priority, so calls do not break up when someone downloads a big file.

**QoS measures**
- **Bandwidth**, **delay (latency)**, **jitter** (change in delay), **packet loss**.

**Traffic needs**
- Voice/video: low delay, low jitter, some loss is OK.
- Email/file transfer: no loss, delay is not important.

**Tools**
- **Classification and marking:** label packets with a class (DSCP field in the IP header, or CoS in Ethernet).
- **Queuing:** FIFO, priority queuing, **weighted fair queuing**, **Low Latency Queuing** (a strict-priority queue for voice).
- **Traffic shaping:** smooth bursts by *buffering* excess packets. **Policing:** drops or re-marks excess.
- **Leaky bucket:** output at a steady rate, whatever the input. **Token bucket:** allows short bursts up to a limit.
- **Congestion avoidance:** **RED** (Random Early Detection) drops a few packets early to warn TCP.

**Models:** **Best effort** (no guarantee), **IntServ** (reserve per flow using RSVP), **DiffServ** (class-based, scalable).

**Why it may come in exams:** delay, jitter, VoIP and congestion control questions already appear. QoS is the next logical step.

**GfG extras:** *Leaky bucket* releases packets at a fixed rate through a FIFO buffer and drops overflow. *Token bucket* fills a bucket with tokens at a fixed rate and lets bursts go out while the average stays within the limit; it is the more flexible one.

```mermaid
flowchart LR
  P["Incoming packets"] --> C["Classifier: mark DSCP"]
  C --> Q1["Voice queue (high priority)"]
  C --> Q2["Data queue (normal)"]
  Q1 --> S["Scheduler"]
  Q2 --> S
  S --> O["Outgoing link"]
```
Voice packets are sorted into a fast queue and served first. Normal data waits its turn.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/leaky-bucket-algorithm/; https://www.geeksforgeeks.org/token-bucket-algorithm/*

## 5G Architecture, Network Slicing & Edge Computing (0, 0)

**What is it?** 5G is more than a faster 4G. It is a flexible network that serves three very different needs.

**Three service types**
- **eMBB (enhanced Mobile Broadband):** very high speed for video and downloads (GfG quotes peak speeds up to 20 Gbps and average speeds above 100 Mbps, against 4G's 1 Gbps maximum).
- **URLLC (Ultra-Reliable Low-Latency Communication):** about 1 ms delay. For self-driving cars, remote surgery, factory robots.
- **mMTC (massive Machine-Type Communication):** up to 1 million devices per km². For IoT sensors.

**Key technologies**
- **New spectrum:** low band (wide coverage), mid band (balance), and **mmWave** (very fast, short range).
- **Massive MIMO and beamforming:** many antennas that aim signals at each user.
- **Small cells:** many tiny base stations for dense areas.
- **Network slicing:** one physical network is cut into several *virtual networks* (slices), each tuned for a purpose (a slice for hospitals, a slice for video, a slice for IoT).
- **Edge computing (MEC):** small data centers near the towers so data does not travel to a far cloud. This cuts delay.
- **Cloud-native core (5GC):** runs as software using NFV and SDN ideas.

**Architecture parts:** UE (phone), **gNB** (5G base station), **NG-RAN** (radio network) and **5G Core** with functions like AMF (access and mobility), SMF (sessions), UPF (user data path).

**Modes:** **NSA** (Non-Standalone: 5G radio on the 4G core) and **SA** (Standalone: full 5G).

**Compared to 4G:** speed 10–100× faster, latency ~10 ms → ~1 ms, device density ~10× more.

**Why it may come in exams:** 5G already appears in MCQ and written questions (launch year, disadvantages, 4G vs 5G). Slicing and edge computing are the modern next-level questions.

**GfG extras:** network slicing splits one physical network into several virtual slices, each tuned for bandwidth, latency or reliability. Multi-access Edge Computing (MEC) puts computing near the user for ultra-low delay. GfG's 5G overview quotes speeds up to 10–12 Gbps and latency as low as 1 ms.

```mermaid
flowchart TD
  U["Devices (phone, car, sensor)"] --> G["gNB base station"]
  G --> E["Edge computing (MEC)"]
  G --> C["5G Core"]
  C --> S1["Slice: video"]
  C --> S2["Slice: IoT"]
  C --> S3["Slice: critical (URLLC)"]
```
The same core network is split into slices, each tuned to a different need. Edge servers near the tower cut the delay.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/network-slicing-in-5g-networks/; https://www.geeksforgeeks.org/computer-networks/5g-network-architecture/*

## MPLS (Multiprotocol Label Switching) (0, 0)

**What is it?** In normal IP routing, every router reads the destination IP and searches a big table. **MPLS** speeds this up. The first router puts a short **label** on the packet. Later routers just read the label and swap it. No slow IP lookups. MPLS is called a "Layer 2.5" protocol because it sits between Layer 2 and Layer 3.

**Terms**
- **LER (Label Edge Router):** at the edge. Adds (push) or removes (pop) the label.
- **LSR (Label Switch Router):** in the middle. Swaps labels.
- **LSP (Label Switched Path):** the one-way path a labelled packet follows.
- **FEC (Forwarding Equivalence Class):** a group of packets that get the same treatment.
- **LDP:** protocol that shares labels between routers.
- **Label:** 20 bits, in a 32-bit shim header (label, class of service, bottom-of-stack, TTL).

**Uses**
- **Fast forwarding** and **traffic engineering** (steer traffic away from busy links).
- **MPLS VPN:** ISPs sell private business networks, keeping customers apart.
- **QoS** support for voice and video.
- Fast reroute if a link breaks.

**MPLS vs Internet VPN:** MPLS is private, stable and comes with guaranteed service but costs more. An Internet VPN is cheaper but has no guarantee.

**Why it may come in exams:** WAN technologies (SONET, ATM, WDM, VoIP) are already asked. MPLS is the modern WAN core and is a natural addition.

**GfG extras:** the MPLS header is 32 bits, placed between the Layer 2 and Layer 3 headers. Actions: **push** (add), **pop** (remove) and **swap** (replace) a label. The Provider Edge (PE) router adds and removes labels; the Label Switch Router (LSR) in the core only swaps them.

```mermaid
flowchart LR
  A["Source"] --> E1["LER: push label 20"]
  E1 --> L1["LSR: swap 20 to 35"]
  L1 --> L2["LSR: swap 35 to 47"]
  L2 --> E2["LER: pop label"]
  E2 --> B["Destination"]
```
The label is added once at the entrance, swapped at each hop and removed at the exit.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/multi-protocol-label-switching-mpls/*

## Load Balancing, Proxy & CDN (0, 0)

**What is it?** Popular websites cannot run on one server. These tools share work across many servers and bring content closer to users.

**Load balancer:** sits in front of a group of servers and spreads incoming requests among them.
- **Methods:** round robin (take turns), least connections, IP hash, weighted.
- **Layer 4 balancer:** uses IP and port. **Layer 7 balancer:** reads the HTTP content (URL, cookies).
- **Health checks:** it stops sending traffic to a dead server.
- **Benefits:** speed, no single point of failure, easy scaling.

**Proxy server**
- **Forward proxy:** sits in front of *users*. Hides their IPs, caches pages, filters sites.
- **Reverse proxy:** sits in front of *servers*. Protects them, balances load, handles SSL.
- **Transparent proxy:** users do not know it is there.

**CDN (Content Delivery Network):** a worldwide network of **edge servers** that keep copies of popular files (images, videos, scripts). A user is served from the *nearest* edge server. This makes pages faster, saves bandwidth and helps handle attacks (DDoS). Examples: Cloudflare, Akamai.

**Web caching:** the same idea at a smaller scale. Store a copy so you do not fetch it again.

**Clustering:** a group of servers working as one system for speed or backup.

**Why it may come in exams:** proxy servers, web caching and clustering have already appeared as one-liners. These topics tie them together.

**GfG extras:** a load balancer spreads incoming traffic among servers for high availability and best use of servers. A reverse proxy takes requests for the back-end servers and forwards them by rule. A CDN caches content on edge servers close to users to cut delay. A load balancer works at the application or network layer; a CDN works at the content layer.

```mermaid
flowchart LR
  U["Users"] --> LB["Load balancer"]
  LB --> S1["Server 1"]
  LB --> S2["Server 2"]
  LB --> S3["Server 3"]
```
The balancer hands each request to a healthy server so no single server is overloaded.

*GfG pages consulted: https://www.geeksforgeeks.org/system-design/reverse-proxy-vs-load-balancer/; https://www.geeksforgeeks.org/computer-networks/what-is-a-reverse-proxy/*

## Link Aggregation (LACP) & Switch Port Security (0, 0)

**What is it?** Two useful switch features: joining links for more speed, and locking ports for safety.

**Link aggregation (EtherChannel / bonding)**
- Joins 2–8 physical links into one **logical link**. Example: four 1 Gbps links act like about 4 Gbps.
- **Benefits:** more bandwidth, and if one link fails, the rest keep working. STP sees it as one link so nothing is blocked.
- **LACP (Link Aggregation Control Protocol, IEEE 802.3ad/802.1AX):** the open standard that sets it up automatically. **PAgP** is Cisco's own.
- Traffic is split by hashing MAC/IP addresses, so one single flow still uses only one link.

**Port security (switch security)**
- **Limit MAC addresses** per port (e.g. max 2). More than that triggers an action.
- **Violation modes:** protect (drop), restrict (drop + log), **shutdown** (port goes down).
- **Sticky MAC:** the switch learns and remembers the first MAC addresses.
- **DHCP snooping:** allows DHCP replies only from trusted ports (stops rogue DHCP servers).
- **Dynamic ARP Inspection:** stops ARP spoofing.
- **802.1X:** login before the port is allowed to work.

**Attacks these stop:** MAC flooding, ARP spoofing, rogue DHCP servers, unplugged-and-replaced devices.

**Why it may come in exams:** switches, MAC addresses, ARP, VLANs and managed switches appear repeatedly, so security and aggregation on switches are natural follow-ups.

**GfG extras:** LACP joins several full-duplex Ethernet links into one logical interface (a LAG) and supports up to 8 active links, with extra links kept on standby. LACP modes are *active* and *passive*. **PAgP** is Cisco-only, LACP is the IEEE open standard. Port security limits how many MAC addresses a port may learn and sets a penalty when the limit is broken.

```mermaid
flowchart LR
  A["Switch A"] ==>|"Link 1"| B["Switch B"]
  A ==>|"Link 2"| B
  A ==>|"Link 3"| B
```
Three cables are bundled into one logical link. Traffic is shared among them and continues if one cable fails.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/link-aggregation-control-protocol/; https://www.geeksforgeeks.org/computer-networks/etherchannel-in-computer-network/*

## IoT Protocols (MQTT, CoAP, Zigbee, LoRa) (0, 0)

**What is it?** Tiny IoT devices have little power, memory and bandwidth. Normal protocols like HTTP are too heavy, so special light protocols are used.

**Application protocols**
- **MQTT (Message Queuing Telemetry Transport):** *publish/subscribe* model. Devices **publish** messages to a **topic** on a central **broker**. Others **subscribe** to that topic. Runs on TCP, ports 1883 / 8883 (TLS). Tiny header, very popular.
- **CoAP (Constrained Application Protocol):** like a light HTTP over **UDP** (port 5683). Uses GET, POST, PUT, DELETE. Good for very small sensors.
- **HTTP/REST:** used when devices are stronger.

**Wireless links for IoT**

| Technology | Range | Speed | Power | Use |
|---|---|---|---|---|
| **Bluetooth Low Energy (BLE)** | ~10–100 m | 1–2 Mbps | Very low | Wearables |
| **Zigbee** (IEEE 802.15.4) | 10–100 m, **mesh** | 250 kbps | Very low | Smart home, lighting |
| **Z-Wave** | ~30 m mesh | 100 kbps | Low | Home automation |
| **LoRa / LoRaWAN** | 2–15 km | 0.3–50 kbps | Very low | Farming, smart meters |
| **NB-IoT / LTE-M** | Cellular | up to ~1 Mbps | Low | City sensors, tracking |
| **Wi-Fi** | ~50 m | High | Higher | Cameras, appliances |

**IPv6 and 6LoWPAN:** IoT needs billions of addresses. **6LoWPAN** squeezes IPv6 into tiny 802.15.4 packets.

**Security issues:** weak default passwords, no updates, botnets (e.g. Mirai). Use encryption, strong login and updates.

**Why it may come in exams:** IoT and mmWave already appear in written questions ("What is IoT?", "components of IoT"). Protocol-level questions are the next depth level.

**GfG extras:** MQTT is TCP-based with publish/subscribe and suits low-bandwidth, low-power devices. CoAP is a web-like request/response protocol that can run over UDP; the IETF introduced it in 2014. Zigbee is a low-power, low-cost wireless technology.

```mermaid
flowchart LR
  P["Sensor (publisher)"] -->|"publish topic: temp"| B["MQTT broker"]
  B -->|"deliver"| S["App (subscriber)"]
```
Sensors do not talk to apps directly. They send to the broker, which forwards messages to everyone who subscribed to that topic.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/difference-between-coap-and-mqtt-protocols/*

## Wireshark & Packet Analysis (0, 0)

**What is it?** **Wireshark** is a free tool that *captures* the packets on a network and shows what is inside them. A network engineer uses it to find problems and to learn how protocols work. Capturing packets is also called **sniffing**.

**What you see**
- Every packet in time order, with source and destination.
- Each layer's header: Ethernet (MACs) → IP (addresses) → TCP/UDP (ports) → application data.
- The **TCP 3-way handshake**, DNS queries, DHCP DORA, ARP requests, HTTP requests.

**Useful features**
- **Capture filters** (limit what is recorded) and **display filters** (limit what you see), e.g. `ip.addr == 192.168.1.5`, `tcp.port == 80`, `dns`, `http`.
- **Follow TCP Stream:** shows the whole conversation in order.
- **Statistics:** protocol hierarchy, conversations, I/O graph.

**Uses:** find slow links, find retransmissions and errors, catch a device that floods the network, check that security works (e.g. see whether passwords go in plain text over HTTP or Telnet), teach protocols.

**Related tools:** **tcpdump** (command line), **NetFlow/sFlow** (traffic statistics), **SNMP monitors** (Nagios, Zabbix), **nmap** (port scan).

**Ethics:** capture only networks you own or have permission to test. Sniffing others' traffic is illegal.

**Why it may come in exams:** many questions ask about handshakes, headers, DNS and DHCP. Wireshark is the tool that shows all of them and fits practical-style IT questions.

**GfG extras:** Wireshark puts the network card in **promiscuous mode** so it sees all packets on the segment, not only those for your PC. Captures are saved as `.pcap` or `.pcapng` files. Capture filters cut down what is recorded; display filters cut down what is shown. It runs on Windows, macOS and Linux.

```mermaid
flowchart LR
  N["Network traffic"] --> NIC["Network card in promiscuous mode"]
  NIC --> W["Wireshark capture"]
  W --> F["Filter and decode by layer"]
  F --> A["Analysis"]
```
The tool copies packets from the wire, applies filters and decodes each layer so a human can read it.

*GfG pages consulted: https://www.geeksforgeeks.org/computer-networks/wireshark-packet-capturing-and-analyzing/*
