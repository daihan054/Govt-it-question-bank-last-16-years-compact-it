# Cloud Computing — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/cloud-computing.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. Cloud Service Models (IaaS, PaaS, SaaS) (5, 8)
2. Virtualization, Virtual Machines & Hypervisors (3, 7)
3. Cloud Deployment Models (Public, Private, Hybrid, Community, Multi-cloud) (0, 0)

---

## Cloud Service Models (IaaS, PaaS, SaaS) (5, 8)

### The three main models
- Cloud providers offer services at three levels. Each level gives you a different amount of control and a different amount of work.
- The model defines **how much the provider manages and how much you manage**. More provider work = less user control = easier to use.
- **Analogy (GfG):** IaaS = renting vacant land (you build everything). PaaS = renting an unfurnished house (you bring the furniture). SaaS = a fully furnished hotel room (you just use it).
- Another analogy: **IaaS** = buy flour and cook. **PaaS** = a kitchen with tools, you cook. **SaaS** = order ready food.

| Model | Full name | What you get | Who uses it |
|---|---|---|---|
| **IaaS** | Infrastructure as a Service | Virtual machines, storage, network | IT admins, network architects, DevOps |
| **PaaS** | Platform as a Service | Tools + runtime to build and deploy apps | Software developers |
| **SaaS** | Software as a Service | Ready-to-use application in a browser | End users, business staff |

### IaaS — Infrastructure as a Service
- Provider gives **virtualized hardware** (servers, storage, networking) over the internet on a pay-as-you-go basis.
- You control the **OS, middleware, runtime and applications**. Provider controls the physical hardware and the virtualization layer.
- **Features:** no hardware purchase (no CapEx), instant scaling, highest control and flexibility.
- **Use case:** a tech startup quickly adds servers when traffic grows, without buying machines.
- **Examples:** AWS EC2, Microsoft Azure Virtual Machines, Google Compute Engine, DigitalOcean.
- The MCQ "service that focuses on hardware" = **IaaS**.

### PaaS — Platform as a Service
- A managed environment to **develop, test, run and manage** apps. The provider handles servers, OS patching, networking and scaling.
- You manage only **your code and data**.
- **Features:** ready tools and libraries, faster development, auto scaling, team collaboration, built-in database connections.
- **Use case:** a mobile app team writes code and connects to a managed database without setting up backend servers.
- **Examples:** AWS Elastic Beanstalk, Google App Engine, Heroku, Microsoft Azure App Service.

### SaaS — Software as a Service
- Fully working software delivered over the internet, usually by **subscription**. No install needed; use from a browser or mobile app.
- Provider handles infrastructure, updates, bugs and security.
- **Use case:** a global sales team uses a cloud CRM; nobody manages hosting.
- **Examples:** Google Workspace (Gmail, Docs), Microsoft 365, Salesforce, Zoom, Slack, Dropbox.

### FaaS / Serverless (fourth model)
- You upload small functions. They run only when an **event** happens and you pay per execution ("pay as you run").
- Developers do not provision servers; scaling is automatic.
- Example: AWS Lambda, Azure Functions, Google Cloud Functions.

### Comparison table
| Aspect | IaaS | PaaS | SaaS | Serverless (FaaS) |
|---|---|---|---|---|
| What it provides | Virtual hardware | Platform and tools | Finished software | Event-driven compute |
| Technical skill needed | High | Medium | Low / none | Medium (code only) |
| What user controls | OS, runtime, middleware, app, data | App and data only | Nothing (only settings) | Only function code |
| Customisation | High | Moderate | Minimal | High for code |
| Typical user | Skilled developers, admins | App developers | General users | Developers |
| Example | AWS EC2 | Google App Engine | Gmail | AWS Lambda |

### Who manages what? (stack view)
| Layer | IaaS | PaaS | SaaS |
|---|---|---|---|
| Physical infrastructure (network, storage, servers) | Provider | Provider | Provider |
| Virtualization | Provider | Provider | Provider |
| Operating system | **User** | Provider | Provider |
| Middleware / runtime | **User** | Provider | Provider |
| Application | **User** | **User** | Provider |
| Data | **User** | **User** | Provider |

```
 More control for user                         Less work for user
 IaaS  ---------------->  PaaS  ---------------->  SaaS
 (VM)                     (platform)               (software)
```

### Layers of cloud computing (for "which is NOT a layer" MCQ)
- The standard cloud service layers are **IaaS, PaaS, SaaS** (plus FaaS/serverless as a newer fourth).
- In a "which is not a layer" question, the odd one out is the option that is not Infrastructure, Platform or Software as a Service.

### Worked exam answers
- **Startup does not want to manage hardware, OS or runtime; only writes and deploys code ->** **PaaS**. Two examples: **Google App Engine** and **Heroku** (also AWS Elastic Beanstalk, Azure App Service). Reason: PaaS hides servers, OS and runtime; the team only manages code and data.
- **Classify these services (BITAC question):**
  - Search-engine/web server platform to host sites -> PaaS/IaaS style hosting (a web server hosting service is usually **IaaS/PaaS**; write your reasoning).
  - **Google Docs -> SaaS**.
  - **Microsoft Azure -> PaaS/IaaS platform** (Azure offers all models; the platform itself is commonly labelled PaaS or IaaS).
  - **Dropbox -> SaaS** (cloud storage app).
  - **Amazon Web Services (AWS) -> IaaS** (EC2, S3 and more; also has PaaS and SaaS).
  (This mapping of the question's list is partly the writer's judgement, **not from GfG**. Only Google Docs and Dropbox as SaaS, and AWS EC2 as IaaS, are direct GfG examples.)
- **"Three basic functions/types of cloud services"** -> IaaS, PaaS, SaaS.
- **"Which is a Microsoft cloud platform?"** -> **Azure**.
- **"Which is a service related to cloud?"** -> PaaS (also IaaS and SaaS); "all of these" if listed.

### Choosing the right model (decision guide)
| Your need | Pick |
|---|---|
| Full control of OS and servers, custom setup | IaaS |
| Only write and deploy code, no server worry | PaaS |
| Just use email / office / CRM | SaaS |
| Run short code only when something happens | FaaS |

### Advantages and drawbacks (quick)
| Model | Good | Bad |
|---|---|---|
| IaaS | Full control, flexible, no hardware cost | Needs skills; you patch the OS |
| PaaS | Fast development, less admin work | Limited to provider's tools, lock-in |
| SaaS | Easy, no maintenance, auto updates | Little customisation, depends on provider |

```mermaid
flowchart TD
  C["Cloud Services"] --> I["IaaS: VMs, storage, network"]
  C --> P["PaaS: runtime + dev tools"]
  C --> S["SaaS: ready apps"]
  I --> I1["AWS EC2"]
  P --> P1["Google App Engine"]
  S --> S1["Gmail / Google Docs"]
```
Going from IaaS to SaaS, the provider does more and the user controls less.

### Common exam traps & quick MCQ facts
- IaaS = hardware-focused; user manages OS. PaaS = developers' platform. SaaS = end-user apps.
- Only **IaaS** gives control of the operating system. In PaaS and SaaS the provider patches the OS.
- Heroku and Google App Engine are **PaaS**, not IaaS.
- AWS EC2 = IaaS; AWS Lambda = FaaS; Elastic Beanstalk = PaaS.
- Azure is Microsoft's cloud platform (all questions with "Microsoft cloud" -> Azure).
- Gmail, Google Docs, Dropbox, Zoom, Slack, Salesforce = SaaS.
- GfG growth figures (approximate): IaaS ~12%, PaaS ~32%, SaaS ~27%.
- SaaS needs the least technical knowledge; IaaS the most.
- Three basic cloud service types = IaaS, PaaS, SaaS (written "three basic functions" question).
- Serverless is not "no servers"; the provider simply manages them.
- Hotel/house/land analogy: SaaS hotel, PaaS house, IaaS land.

### How to answer the previous questions
- **"Describe/Explain IaaS, PaaS, SaaS"** -> for each: definition, analogy, who manages what, 2 examples, one use case. Add the comparison table.
- **"Startup, no hardware/OS/runtime -> which model + 2 examples"** -> PaaS; Google App Engine, Heroku; explain provider handles infrastructure and runtime.
- **"Classify services in the table (BITAC)"** -> apply the rule: ready apps = SaaS; code platforms = PaaS; raw servers = IaaS; state your reasoning for mixed ones like Azure/AWS.
- **"Write the cloud services / three types / three basic functions"** -> list IaaS, PaaS, SaaS with one line each.
- **MCQ "not a layer of cloud computing"** -> pick the option that is not IaaS/PaaS/SaaS.
- **MCQ "services related to cloud"** -> IaaS, PaaS, SaaS (choose "all").
- **MCQ "hardware-focused model"** -> IaaS.
- **MCQ "Microsoft cloud platform"** -> Azure.

*Source (GfG): SaaS, PaaS and IaaS; Cloud Computing Service & Deployment Model; Introduction to Cloud Computing — https://www.geeksforgeeks.org/software-engineering/difference-between-iaas-paas-and-saas/ ; https://www.geeksforgeeks.org/cloud-computing/types-of-cloud/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/. The BITAC table classification is partly not from GfG.*

**Previous MCQ questions:**
- **Which one is not a layer of cloud computing?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Which one of the following is related to the services provided by cloud?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*
- **Service that generally focuses on the hardware following which one of the following services models?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Which service(s) is/are related with Cloud Computing?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*
- **Which of the following is Cloud Platform by Microsoft?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*

**Previous Written questions:**
- **A startup company wants to launch a new web application. They do not want to manage any underlying hardware, operating systems, or even the runtime environment; they only want to focus on writing and deploying their code. Based on your understanding of Cloud Service Models, which model (IaaS, PaaS, or SaaS) is most appropriate for them? Provide two real-world examples of platforms that provide this specific type of service.** [SO IT 25-07-2026]
- **6.11 A startup company wants to launch a new web application. They do not want to manage any underlying hardware, operating systems, or even the runtime environment; they only want to focus on writing and deploying their code. Based on your understanding of Cloud Service Models, which model (IaaS, PaaS, or SaaS) is most appropriate for them? Provide two real-world examples of platforms that provide this specific type of service.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Describe SaaS, IaaS and PaaS.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*
- **Explain IaaS, PaaS, and SaaS with respect to cloud computing.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*
- **(ক) Cloud Computing এর সার্ভিসগুলো লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 770 (ET: N/A)]*
- **Software as a Service is SaaS, Platform as a Service is PaaS and Infrastructure as a Service is IaaS. Those are three types of Cloud services. In the following table, there are some Cloud services. Write the category of those:** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819-820 (ET: BUET)]*
- **(c) What are the three types of services provided by the cloud?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 888 (ET: N/A)]*
- **Write the three basic function of cloud services?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*

## Virtualization, Virtual Machines & Hypervisors (3, 7)

### What is virtualization?
- Virtualization creates **many simulated computers (virtual machines)** from **one physical server**.
- Before virtualization, one server ran **one OS and often one task**, so most of its CPU and RAM sat unused.
- Virtualization is the **foundation of cloud computing**: it also does the "sharing and pooling of resources" (MCQ answer: virtualization).
- Virtualization = the **tool** (software that abstracts hardware). Cloud computing = the **service** built with that tool and delivered over the internet.

| Feature | Virtualization | Cloud computing |
|---|---|---|
| Definition | Technology that makes virtual versions of hardware | Service delivering shared computing resources over the internet |
| Relationship | The tool (technology) | The service built on it |
| Ownership | User usually owns and manages the hardware | User rents; provider owns hardware |
| Focus | Use hardware efficiently | Give users agility and scalability |

### Three layers
| Layer | Role |
|---|---|
| **Physical hardware (host)** | Real CPU, RAM, storage, network |
| **Hypervisor** | Software that creates VMs and divides hardware among them |
| **Virtual machine (guest)** | A software computer with its own OS and apps |

### Characteristics of virtualization
Isolation, encapsulation (a VM is a set of files), hardware independence, resource sharing, snapshot and cloning, dynamic resource allocation, high availability and fault tolerance, scalability.

### What is a virtual machine (VM)?
- A VM is a **software-based computer inside a physical computer** (the host). It behaves like a real machine with its own OS (guest OS), apps and libraries.
- Each VM has a **virtual CPU, virtual memory, virtual disk and virtual network card (NIC)**.
- **Working:** the hypervisor takes the real CPU/RAM/disk and gives slices to each VM. Each VM thinks it has its own dedicated hardware, but they are **isolated** from each other. One host can run many guests, each with a different OS.
- **Types of VM:**
  - **Process VM:** runs one program (Java Virtual Machine, lets Java run on any platform).
  - **System VM:** full computer running a full OS (VirtualBox, VMware, Hyper-V).
- **Steps to set up a VM:** create the VM -> give virtual disk -> attach virtual network adapter -> install guest OS -> register/activate it -> install drivers/guest additions.
- **Benefits of a VM:** isolation, run many OS on one machine, lower cost and energy, easy backup/clone/restore, run old (legacy) apps, safe testing and debugging.

Neat diagram (for the "define VM with diagram" question):
```
+-----------+  +-----------+  +-----------+
|   App A   |  |   App B   |  |   App C   |
| Guest OS 1|  | Guest OS 2|  | Guest OS 3|
|  (VM 1)   |  |  (VM 2)   |  |  (VM 3)   |
+-----------+  +-----------+  +-----------+
+-------------------------------------------+
|          Hypervisor (VMM)                 |
+-------------------------------------------+
|   Physical hardware: CPU, RAM, Disk, NIC  |
+-------------------------------------------+
```

### Hypervisor types
- A hypervisor (also called Virtual Machine Monitor, VMM) is virtualization software that runs VMs on one host and manages resource allocation and isolation.

| Point | Type 1 (bare-metal) | Type 2 (hosted) |
|---|---|---|
| Runs on | Directly on hardware | On top of a host OS (as an application) |
| Performance | High, direct hardware access | Lower, requests go through host OS |
| Security | Better isolation (no middle OS) | Weaker; if host OS is hacked, VMs are at risk |
| Used in | Data centers, cloud (AWS, Azure) | Personal PCs, labs, testing |
| Needs | A dedicated machine | Any normal PC with an OS |
| Examples | VMware ESXi, Microsoft Hyper-V, KVM, Xen, Citrix XenServer | VirtualBox, VMware Workstation/Player, Parallels |

- **Type 2 hypervisor (written question):** installed like a normal app in Windows/macOS/Linux; guest VMs run above the host OS. Pros: easy multitasking between host and guest, simple to install. Cons: slower because of the OS layer, vulnerable if the host OS is compromised.
- **Type 1 vs Type 2 figure:**
```
Type 1                    Type 2
VM1  VM2  VM3             VM1  VM2  VM3
 Hypervisor                Hypervisor
 Hardware                  Host OS
                           Hardware
```

### Hypervisor advantages (GfG)
- **Live migration** (move a running VM to another host with no downtime), **snapshots**, **security isolation**, **disaster recovery** (replicate VMs to another site), cross-platform support (different OS on one box), license optimisation, DevOps automation via APIs, green computing (fewer physical servers).
- **Evolution:** 1970s IBM CP/CMS and VM/370 on mainframes; 1990s-2000s x86 Type 1/Type 2; 2010s cloud, KVM/Xen, containers alongside.
- **Vendors:** VMware (vSphere, ESXi, vCenter), Microsoft (Hyper-V), Red Hat (KVM-based RHV), Citrix (XenServer), Oracle (VirtualBox, Oracle VM), Nutanix (AHV).

### Server virtualization
- One physical server is divided into **many virtual servers**, each with its own OS, CPU, RAM and storage.
- Example: VMware vSphere running a Linux web server, a Windows database server and a Linux mail server on the same box.
- **How it helps the physical server:** higher hardware use (from ~10-15 percent idle servers to well-used ones), server consolidation, lower cost, less power and cooling and space, easy disaster recovery, each virtual server restarts separately, faster provisioning.
- **Disadvantages:** if the host fails all VMs go down (single point of failure); needs lots of RAM; complex setup; some old apps do not work well.

### Benefits of virtualization
- Better hardware utilization and lower cost.
- Faster deployment of servers.
- Isolation and security between VMs.
- Easy scalability and flexibility.
- Live migration, snapshots, disaster recovery, high availability.
- Easier cloud migration; energy saving.
- **Top virtual platform software (top 5):** VMware vSphere/ESXi, Microsoft Hyper-V, Oracle VirtualBox, KVM, Citrix XenServer/Xen. (VMware is the software most used for virtualization — MCQ answer.)

### Disadvantages of virtualization
- High initial cost (servers and storage).
- Management gets complex as VM count grows.
- Security risks from the extra hypervisor layer.
- Needs skilled staff.
- Data sits on shared resources, exposed if the host is attacked.

### Types of virtualization
| Type | Idea | Example |
|---|---|---|
| Server (hardware) | One server -> many VMs | VMware vSphere |
| Desktop | Desktops run on central servers, used from any device | Amazon WorkSpaces |
| Storage | Many disks -> one logical pool | SAN, Amazon S3 |
| Network | Virtual networks on physical network (routing, switching, firewall in software) | AWS VPC, SDN |
| Application | Apps run remotely, no local install | Microsoft App-V, Citrix Virtual Apps |
| Data | One unified view over many data sources | Denodo |
| Software (other source) | Run one OS or app in a foreign environment | BlueStacks (Android on Windows) |

### Worked example 1: how many VMs fit? (Officer IT question)
- Server: **32 cores, 96 GB RAM, 4 TB (4000 GB) storage**. Each VM: **4 cores, 16 GB RAM, 500 GB storage**.
- CPU limit = 32 / 4 = **8 VMs**.
- RAM limit = 96 / 16 = **6 VMs**.
- Storage limit = 4000 / 500 = **8 VMs**.
- Maximum VMs = the smallest = **6 VMs**. The **RAM** is the limiting resource.
- After 6 VMs: uses 24 cores, 96 GB RAM, 3000 GB. Left: 8 cores, 0 GB RAM, 1000 GB storage.
- Formula: `Max VMs = min( floor(cores/cores per VM), floor(RAM/RAM per VM), floor(storage/storage per VM) )`. (The calculation method is the writer's own worked example, **not from GfG**.)

### Worked example 2 (same style, different numbers)
- Server: 64 cores, 256 GB RAM, 10 TB. VM: 8 cores, 32 GB, 1 TB.
- CPU: 64/8 = 8. RAM: 256/32 = 8. Storage: 10/1 = 10.
- Max = min(8, 8, 10) = **8 VMs**; CPU and RAM both limit (tie); storage has 2 TB spare.
- Tip: if a division is not whole, round **down** (you cannot host part of a VM).

### Common exam traps & quick MCQ facts
- Sharing and pooling of resources in cloud = **virtualization**.
- Hypervisor = VMM = creates and runs VMs. **Host** = physical machine; **guest** = VM.
- **Type 1 = bare-metal** (ESXi, Hyper-V, Xen, KVM); **Type 2 = hosted** (VirtualBox, VMware Workstation).
- Type 1 is faster and more secure than Type 2.
- Most-used virtualization software in the exam key = **VMware**.
- JVM is a **process VM**; VirtualBox is a **system VM**.
- Virtualization is the foundation of cloud (EC2, Azure VMs, Compute Engine are built on it).
- Max-VM questions: compute each resource, divide, round down, take the **minimum**; the minimum resource is the bottleneck.
- Live migration = move running VM with zero downtime.
- Hyper-V is Microsoft's; ESXi/vSphere is VMware's; Xen is open source and also Citrix XenServer.
- Server virtualization downside: host failure takes down all its VMs.

### How to answer the previous questions
- **"What is virtualization? Benefits? Top 5 platform software"** -> definition, hypervisor idea, 5-6 benefits, then VMware, Hyper-V, VirtualBox, KVM, Xen/Citrix.
- **"What is server virtualization? Example"** -> one server split into many VMs; VMware vSphere example with web/DB/mail servers.
- **"How does virtualization help a physical server?"** -> utilization, consolidation, lower cost and power, easy recovery, isolation.
- **"Define VM with diagram, explain working, benefits"** -> draw the stack above; explain hypervisor slices CPU/RAM/disk; list benefits.
- **"Type 2 hypervisor?"** -> hosted on an OS; examples; pros and cons.
- **"Type 1 and Type 2 with figure"** -> comparison table + figure above.
- **"Max VMs on a server, find the limiting resource"** -> use worked example 1: answer 6 VMs, RAM is limiting.
- **MCQ "sharing and pooling resources"** -> virtualization. **MCQ "software mostly used for virtualization"** -> VMware.

```mermaid
flowchart TD
  HW["Physical Server (CPU, RAM, Disk)"] --> H["Hypervisor"]
  H --> V1["VM 1: Linux + Web"]
  H --> V2["VM 2: Windows + DB"]
  H --> V3["VM 3: Linux + Mail"]
```
The hypervisor splits one physical server into many isolated virtual machines.

*Source (GfG): Virtualization in Cloud Computing and Types; What is a Hypervisor; Virtual Machines in Operating System; Server Virtualization; Pros and Cons of Virtualization — https://www.geeksforgeeks.org/cloud-computing/virtualization-cloud-computing-types/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-a-hypervisor/ ; https://www.geeksforgeeks.org/operating-systems/virtual-machines-in-operating-system/ ; https://www.geeksforgeeks.org/computer-networks/server-virtualization/ ; https://www.geeksforgeeks.org/cloud-computing/pros-and-cons-of-virtualization-in-cloud-computing/. The VM-count calculation (both examples) is not from GfG. The "10-15 percent idle servers" remark is not from GfG.*

**Previous MCQ questions:**
- **Which one of the following cloud concepts is related to sharing and pooling the resources?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Which of the following cloud concept is related to pooling and sharing of resources?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **Which software is mostly used for virtualization?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*

**Previous Written questions:**
- **What is Virtualization? Write down the benefits of Virtualization. Write down the top 5 virtual platform software.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 529 (ET: MIST)]*
- **What is Server Virtualization? Explain with example of its.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 551 (ET: BIBM)]*
- **How virtualization help physical server.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 566 (ET: N/A)]*
- **Define a virtual machine with a neat diagram, explain the working of VM. What are the benefits of a VM?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 442 (ET: BIBM)]*
- **What is type 2 hypervisors in virtual machine?** *[Probashi Kallyan Bank Programmer 2019 compact it 1157 (ET: AUST)]*
- **Explain Type 1 and Type 2 hypervisors in virtual machine operating system with figure.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1220 (ET: N/A)]*
- **A physical server has 32 CPU cores, 96\text{ GB} RAM, and 4\text{ TB} storage. Each virtual machine (VM) requires 4 CPU cores, 16\text{ GB} RAM, and 500\text{ GB} storage. Calculate the maximum number of VMs that can be hosted on the server without overcommitting resources. Identify which hardware resource limits the number of VMs.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

## Cloud Deployment Models (Public, Private, Hybrid, Community, Multi-cloud) (0, 0)

**Why it may come in exams:** Questions already ask about "types of cloud computing" and "service models". Deployment models are the natural companion and are asked in almost every cloud paper.

### What is a deployment model?
- A cloud deployment model defines **where your cloud infrastructure lives, who owns and manages it, and who can access it**. (Service models say **what** is delivered; deployment models say **where and for whom**.)
- Each model is a trade-off between cost, control, security, scalability and management effort.
- **Analogy:** public cloud = a **public bus** (shared, cheap); private cloud = your **own car** (full control, costly); hybrid = own car for daily use, taxi for rare big trips; community = a **shared minibus** owned by a group with the same route; multi-cloud = using several taxi companies.

### The five models
| Model | Who owns/uses | Examples |
|---|---|---|
| **Public cloud** | Third party owns; open to anyone over the internet; **multi-tenant**; pay-as-you-go | AWS EC2, Azure, GCP, IBM |
| **Private cloud** | One organization only (single-tenant); dedicated infrastructure; on-site or hosted | VMware vCloud Suite, OpenStack, Cisco Secure Cloud, Dell Cloud, Eucalyptus |
| **Hybrid cloud** | Public + private connected together by software | AWS Outposts, Azure Stack, Google Anthos, IBM Cloud Satellite |
| **Community cloud** | Shared by organizations with common needs (banks, government, research, healthcare) | CloudSigma, Nextcloud, Synology C2, OwnCloud |
| **Multi-cloud** | Several public providers used together | Kubernetes, Red Hat OpenShift, Cloud Foundry, Docker Swarm (tools) |

### Public cloud
- Infrastructure delivered over the internet to the general public, fully managed by a provider. Key feature: **multi-tenancy** with isolated virtual environments.
- **Good:** easy and near-unlimited scaling, no big upfront cost (pay-per-use), provider does all hardware setup and maintenance, good for startups.
- **Bad:** less control, limited customization, shared infrastructure raises breach risk, low transparency about the underlying system, trust concerns.

### Private cloud
- Single-tenant environment dedicated to one organization, with its own hardware and internal (or hosted) IT management. Billing is not pay-as-you-go.
- **Good:** complete control and customization, data stays inside, highest security and privacy, SLA support (clustering, replication, monitoring, DR), meets compliance, supports legacy apps.
- **Bad:** high setup and running cost, scalability limited by own hardware, needs skilled staff, restricted access area.
- Typical users: banks, hospitals, defence.

### Hybrid cloud
- Combines public and private clouds through software so the two work as one system.
- Keep **sensitive data in the private cloud**, use the **public cloud for extra capacity**.
- **Cloud bursting:** an app runs in the private cloud normally and "bursts" into the public cloud when demand exceeds private capacity; you pay for the extra capacity only during the spike.
- **Good:** lower cost than all-private, faster operation, flexible security, critical assets stay isolated.
- **Bad:** hard to manage, needs skilled staff, mixed security levels, possible latency when data crosses the public cloud.

### Community cloud
- Shared infrastructure among organizations with similar concerns, compliance rules or mission (managed by one of them or a third party).
- **Good:** cost shared among members, more secure than public (less than private), enables collaboration and resource sharing.
- **Bad:** not for every business, limited scale, rigid customization (changes affect all members), hard to share responsibility.
- Uses: media (shared content creation), healthcare (share sensitive data), energy industries, scientific research.

### Multi-cloud
- Using several public cloud providers at once (for example AWS for storage, Google Cloud for ML, Azure for directory services).
- **Good:** avoids **vendor lock-in**, picks the best service, better availability and disaster recovery, lower latency by region.
- **Bad:** complex, higher management cost, compatibility and interoperability problems, bigger security surface.
- **Hybrid vs multi-cloud:** hybrid = private + public; multi-cloud = more than one public cloud (can also include private).

### Comparison (public, private, hybrid, community)
| Factor | Public | Private | Community | Hybrid |
|---|---|---|---|---|
| Initial setup | Easy | Complex | Complex | Complex |
| Scalability | High | Limited (hardware) / high in large ones | Fixed / limited | High |
| Cost | Cost-effective | Costly | Shared among members | Between both |
| Reliability | Lower | Lower | High | High |
| Data security | Lower | High | High | High |
| Data privacy | Lower | High | High | High |
| Tenancy | Multi-tenant | Single-tenant | Group of tenants | Mixed |

(GfG table says reliability of a private cloud is "low" and community/hybrid "high"; exam keys may differ slightly.)

### How to choose a deployment model
1. **Cost:** upfront capital vs running cost.
2. **Scalability:** current traffic and future growth.
3. **Ease of use:** IT staff skill and management ability.
4. **Compliance:** rules such as HIPAA, GDPR.
5. **Privacy:** classify data as public or confidential.
- **Quick guide:** startup with little money -> public. Bank with strict rules -> private (or hybrid). Sensitive data + seasonal spikes -> hybrid. Group of universities sharing research -> community. Avoid one-vendor dependence -> multi-cloud.

### Service model vs deployment model (do not mix up)
| Service models (what) | Deployment models (where) |
|---|---|
| IaaS, PaaS, SaaS, FaaS | Public, private, hybrid, community, multi-cloud |

```mermaid
flowchart TD
  D["Deployment models"] --> P["Public"]
  D --> Pr["Private"]
  D --> H["Hybrid = Public + Private"]
  D --> C["Community"]
  D --> M["Multi-cloud"]
```
Pick a model based on cost, control, security and how much you need to scale.

### Common exam traps & quick MCQ facts
- Deployment models = **public, private, hybrid, community** (+ multi-cloud in newer lists). IaaS/PaaS/SaaS are **service** models.
- **Hybrid = public + private.** Cloud bursting is a hybrid idea.
- **Private cloud = highest security and control, single organization.**
- **Public cloud = multi-tenant, pay-as-you-go, cheapest start.**
- **Community cloud** = shared by organizations with common concerns; between public and private in security.
- **Multi-cloud avoids vendor lock-in.**
- Private cloud may be on-site or hosted by a third party, but never shared.
- SaaS is about 60 percent of cloud solutions (GfG remark).
- Banks usually pick private or hybrid because of data rules.
- "Types of cloud" in an exam = say both service and deployment types.

### How to answer the related previous questions
- **"What is cloud computing? ... types of cloud computing" (written)** -> give the three service models and then the four or five deployment models, one line each, with an example.
- **"Mention its service models"** -> IaaS, PaaS, SaaS (see service models topic). If asked "types", add deployment models too.
- **MCQ "which is not a cloud service/layer"** -> remember deployment models are not service layers.
- **New-style question "compare public, private and hybrid cloud"** -> use the comparison table above.

*Source (GfG): Cloud Computing Service & Deployment Model; Cloud Deployment Models; Cloud Computing Security — https://www.geeksforgeeks.org/cloud-computing/types-of-cloud/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/cloud-deployment-models/ ; https://www.geeksforgeeks.org/software-engineering/cloud-computing-security/. The analogies and quick guide are not from GfG.*
