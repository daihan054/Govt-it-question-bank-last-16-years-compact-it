# Cloud Computing — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/cloud-computing.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. Cloud Service Models (IaaS, PaaS, SaaS) (5, 8)
2. Virtualization, Virtual Machines & Hypervisors (3, 7)
3. Cloud Deployment Models (Public, Private, Hybrid, Community, Multi-cloud) (0, 0)

---

## Cloud Service Models (IaaS, PaaS, SaaS) (5, 8)

### The three main models
- Cloud providers offer services at three levels. Each level gives you a different amount of control.
- **Analogy (GfG):** IaaS = renting vacant land (you build). PaaS = renting an unfurnished house (you decorate). SaaS = a fully furnished hotel room (you just use it).

| Model | Full name | What you get | Who uses it |
|---|---|---|---|
| **IaaS** | Infrastructure as a Service | Virtual machines, storage, network | IT admins, network architects, DevOps |
| **PaaS** | Platform as a Service | Tools + runtime to build and deploy apps | Software developers |
| **SaaS** | Software as a Service | Ready-to-use application in a browser | End users, business staff |

### IaaS — Infrastructure as a Service
- Provider gives **virtualized hardware** over the internet on pay-as-you-go basis.
- You control the **OS, middleware, runtime and applications**. Provider controls the physical hardware.
- **Features:** no hardware purchase, instant scaling, highest control and flexibility.
- **Examples:** AWS EC2, Microsoft Azure Virtual Machines, Google Compute Engine, DigitalOcean.
- The MCQ "service that focuses on hardware" = **IaaS**.

### PaaS — Platform as a Service
- A managed environment to **develop, test, run and manage** apps. The provider handles servers, OS patching, networking and scaling.
- You manage only **your code and data**.
- **Features:** ready tools and libraries, faster development, auto scaling, team collaboration.
- **Examples:** AWS Elastic Beanstalk, Google App Engine, Heroku, Microsoft Azure App Service.

### SaaS — Software as a Service
- Fully working software delivered over the internet, usually by **subscription**. No install needed.
- Provider handles infrastructure, updates, bugs and security.
- **Examples:** Google Workspace (Gmail, Docs), Microsoft 365, Salesforce, Zoom, Slack, Dropbox.

### FaaS / Serverless (fourth model)
- You upload small functions. They run only when an **event** happens and you pay per execution.
- Example: AWS Lambda, Azure Functions, Google Cloud Functions.

### Comparison table
| Aspect | IaaS | PaaS | SaaS |
|---|---|---|---|
| Technical skill needed | High | Medium | Low / none |
| What user controls | OS, runtime, middleware, app, data | App and data only | Nothing (only settings) |
| Scalability | Highly scalable | Scalable | Scalable |
| Typical user | Skilled developers, admins | App developers | General users |
| Example | AWS EC2 | Google App Engine | Gmail |

### Who manages what?
| Layer | IaaS | PaaS | SaaS |
|---|---|---|---|
| Infrastructure | Provider | Provider | Provider |
| Operating system | **User** | Provider | Provider |
| Middleware / runtime | **User** | Provider | Provider |
| Application | **User** | **User** | Provider |
| Data | **User** | **User** | Provider |

### Worked exam answers
- **Startup does not want to manage hardware, OS or runtime; only writes and deploys code →** **PaaS**. Two examples: **Google App Engine** and **Heroku** (also AWS Elastic Beanstalk, Azure App Service).
- **Classify these services (BITAC question):**
  - Search-engine/web server platform to host sites → PaaS/IaaS style hosting (a web server hosting service is usually **IaaS/PaaS**; write your reasoning).
  - **Google Docs → SaaS**.
  - **Microsoft Azure → PaaS/IaaS platform** (Azure offers all models; the platform itself is commonly labelled PaaS or IaaS).
  - **Dropbox → SaaS** (cloud storage app).
  - **Amazon Web Services (AWS) → IaaS** (EC2, S3 and more; also has PaaS and SaaS).
  (This mapping of the question's list is partly the writer's judgement, **not from GfG**. Only Google Docs and Dropbox as SaaS, and AWS EC2 as IaaS, are direct GfG examples.)
- **"Three basic functions/types of cloud services"** → IaaS, PaaS, SaaS.
- **"Which is a Microsoft cloud platform?"** → **Azure**.
- **"Which is a service related to cloud?"** → PaaS (also IaaS and SaaS); "all of these" if listed.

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
- Before virtualization, one server ran **one OS and often one task**, so hardware was wasted.
- Virtualization is the **foundation of cloud computing**: it also does the "sharing and pooling of resources" (MCQ answer: virtualization).
- Virtualization = the technology (software that manipulates hardware). Cloud computing = the service that delivers that hardware to users over the internet.

### Three layers
| Layer | Role |
|---|---|
| **Physical hardware (host)** | Real CPU, RAM, storage, network |
| **Hypervisor** | Software that creates VMs and divides hardware among them |
| **Virtual machine (guest)** | A software computer with its own OS and apps |

### What is a virtual machine (VM)?
- A VM is a **software-based computer inside a physical computer**. It behaves like a real machine with its own OS (guest OS), apps and libraries.
- Each VM has a **virtual CPU, virtual memory, virtual disk and virtual network card**.
- **Working:** the hypervisor takes the real CPU/RAM/disk and gives slices to each VM. Each VM thinks it has its own dedicated hardware, but they are **isolated** from each other.
- **Types of VM:**
  - **Process VM:** runs one program (Java Virtual Machine).
  - **System VM:** full computer running a full OS (VirtualBox, VMware, Hyper-V).
- **Steps to set up a VM:** create the VM → give virtual disk → attach virtual network adapter → install guest OS → activate it → install drivers/guest additions.
- **Benefits of a VM:** isolation, run many OS on one machine, lower cost and energy, easy backup/clone/restore, run old apps, safe testing.

### Hypervisor types
| Point | Type 1 (bare-metal) | Type 2 (hosted) |
|---|---|---|
| Runs on | Directly on hardware | On top of a host OS (as an application) |
| Performance | High, direct hardware access | Lower, requests go through host OS |
| Security | Better isolation | Weaker; if host OS is hacked, VMs are at risk |
| Used in | Data centers, cloud (AWS, Azure) | Personal PCs, labs, testing |
| Examples | VMware ESXi, Microsoft Hyper-V, KVM, Xen, Citrix XenServer | VirtualBox, VMware Workstation/Player, Parallels |

- **Type 2 hypervisor (written question):** installed like a normal app in Windows/macOS/Linux; guest VMs run above the host OS. Good for easy multitasking and testing, but slower because of the OS layer.

### Server virtualization
- One physical server is divided into **many virtual servers**, each with its own OS, CPU, RAM and storage.
- Example: VMware vSphere running a Linux web server, a Windows database server and a Linux mail server on the same box.
- **How it helps the physical server:** higher hardware use, server consolidation, lower cost, less power and space, easy disaster recovery, each virtual server restarts separately.
- **Disadvantages:** if the host fails all VMs go down; needs lots of RAM; complex setup; some old apps do not work well.

### Benefits of virtualization
- Better hardware utilization and lower cost.
- Faster deployment of servers.
- Isolation and security between VMs.
- Easy scalability and flexibility.
- Live migration (move a VM between hosts with no downtime), snapshots, disaster recovery.
- **Top virtual platform software:** VMware (vSphere/ESXi, Workstation), Microsoft Hyper-V, Oracle VirtualBox, KVM, Citrix XenServer/Xen. (VMware is the software most used for virtualization — MCQ answer.)

### Disadvantages of virtualization
- High initial cost; management gets complex with many VMs.
- Security risks from extra layers; needs skilled staff.
- Data sits on shared resources.

### Types of virtualization
| Type | Idea | Example |
|---|---|---|
| Server (hardware) | One server → many VMs | VMware vSphere |
| Desktop | Desktops run on central servers | Amazon WorkSpaces |
| Storage | Many disks → one pool | SAN, Amazon S3 |
| Network | Virtual networks on physical network | AWS VPC |
| Application | Apps run remotely, no install | Citrix Virtual Apps |
| Data | One view over many data sources | Denodo |

### Worked example: how many VMs fit? (Officer IT question)
- Server: **32 cores, 96 GB RAM, 4 TB (4000 GB) storage**. Each VM: **4 cores, 16 GB RAM, 500 GB storage**.
- CPU limit = 32 ÷ 4 = **8 VMs**.
- RAM limit = 96 ÷ 16 = **6 VMs**.
- Storage limit = 4000 ÷ 500 = **8 VMs**.
- Maximum VMs = the smallest = **6 VMs**. The **RAM** is the limiting resource.
- After 6 VMs: uses 24 cores, 96 GB RAM, 3000 GB. Left: 8 cores, 0 GB RAM, 1000 GB storage.
- Formula: `Max VMs = min( floor(cores/cores per VM), floor(RAM/RAM per VM), floor(storage/storage per VM) )`. (The calculation method is the writer's own worked example, **not from GfG**.)

```mermaid
flowchart TD
  HW["Physical Server (CPU, RAM, Disk)"] --> H["Hypervisor"]
  H --> V1["VM 1: Linux + Web"]
  H --> V2["VM 2: Windows + DB"]
  H --> V3["VM 3: Linux + Mail"]
```
The hypervisor splits one physical server into many isolated virtual machines.

*Source (GfG): Virtualization in Cloud Computing and Types; What is a Hypervisor; Virtual Machines in Operating System; Server Virtualization; Pros and Cons of Virtualization — https://www.geeksforgeeks.org/cloud-computing/virtualization-cloud-computing-types/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-a-hypervisor/ ; https://www.geeksforgeeks.org/operating-systems/virtual-machines-in-operating-system/ ; https://www.geeksforgeeks.org/computer-networks/server-virtualization/ ; https://www.geeksforgeeks.org/cloud-computing/pros-and-cons-of-virtualization-in-cloud-computing/. The VM-count calculation is not from GfG.*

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
- It says **where the cloud runs and who can use it**. (Service models say **what** is delivered.)

### The five models
| Model | Who owns/uses | Examples |
|---|---|---|
| **Public cloud** | Third party owns; open to anyone over the internet; **multi-tenant**; pay-as-you-go | AWS EC2, Azure, GCP |
| **Private cloud** | One organization only; dedicated infrastructure | VMware vCloud, OpenStack |
| **Hybrid cloud** | Public + private connected together | AWS Outposts, Azure Stack, Google Anthos |
| **Community cloud** | Shared by organizations with common needs (e.g. banks, government, research) | CloudSigma, Nextcloud |
| **Multi-cloud** | Several public providers used together | Kubernetes, Red Hat OpenShift |

### Public cloud
- **Good:** easy scaling, no big upfront cost, good for startups.
- **Bad:** less control, shared infrastructure raises breach risk, low transparency.

### Private cloud
- **Good:** data stays inside, highest security and control, can follow special rules (compliance).
- **Bad:** high setup and running cost, needs skilled staff, limited reach.

### Hybrid cloud
- Keep **sensitive data in private cloud**, use **public cloud for extra capacity** (cloud bursting).
- **Good:** lower cost, faster, flexible security. **Bad:** hard to manage, needs skills, mixed security levels.

### Community cloud
- **Good:** cost shared, more secure than public, less than private. **Bad:** not for all businesses, hard to share responsibility.
- Uses: media, healthcare, energy, scientific research.

### Multi-cloud
- **Good:** avoids **vendor lock-in**, picks best service, better availability. **Bad:** complex, higher cost, compatibility problems.

### Comparison
| Aspect | Public | Private | Hybrid |
|---|---|---|---|
| Infrastructure | Shared | Dedicated | Mix |
| Cost | Pay-as-you-go | High upfront | Variable |
| Security / control | Lower | Highest | Shared, complex |
| Scalability | Very high | Limited | High |

```mermaid
flowchart TD
  D["Deployment models"] --> P["Public"]
  D --> Pr["Private"]
  D --> H["Hybrid = Public + Private"]
  D --> C["Community"]
  D --> M["Multi-cloud"]
```
Pick a model based on cost, control, security and how much you need to scale.

*Source (GfG): Cloud Computing Service & Deployment Model; Cloud Computing Security — https://www.geeksforgeeks.org/cloud-computing/types-of-cloud/ ; https://www.geeksforgeeks.org/software-engineering/cloud-computing-security/*
