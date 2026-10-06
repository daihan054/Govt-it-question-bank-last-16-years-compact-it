# Cloud Computing — Hand Note

Source: `all-previous-year-answer/written-answers/cloud-computing.md` and `all-previous-year-answer/mcq-answers/cloud-computing.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Cloud Computing Fundamentals, Characteristics, Benefits & Risks (10, 7)](#cloud-computing-fundamentals-characteristics-benefits--risks-10-7)
2. [Cloud Service Models (IaaS, PaaS, SaaS) (5, 8)](#cloud-service-models-iaas-paas-saas-5-8)
3. [Virtualization, Virtual Machines & Hypervisors (3, 7)](#virtualization-virtual-machines--hypervisors-3-7)
4. [Distributed, Cluster & Grid Computing (with MapReduce) (0, 4)](#distributed-cluster--grid-computing-with-mapreduce-0-4)
5. [Containers & Docker (VM vs Container) (1, 2)](#containers--docker-vm-vs-container-1-2)
6. [Cloud Storage, Cloud Database & Colocation (1, 2)](#cloud-storage-cloud-database--colocation-1-2)
7. [Multi-Tenancy & SaaS Architecture (0, 2)](#multi-tenancy--saas-architecture-0-2)
8. [Scalability & Elasticity (Horizontal and Vertical Scaling) (0, 2)](#scalability--elasticity-horizontal-and-vertical-scaling-0-2)
9. [Edge Computing & Fog Computing (0, 2)](#edge-computing--fog-computing-0-2)
10. [High Availability, Redundancy & Failover (0, 1)](#high-availability-redundancy--failover-0-1)
11. [Cloud Security, Audits & Compliance (0, 1)](#cloud-security-audits--compliance-0-1)

# TOPIC which may come in future exam

1. [Cloud Deployment Models (Public, Private, Hybrid, Community, Multi-cloud)](#cloud-deployment-models-public-private-hybrid-community-multi-cloud-0-0)
2. [Kubernetes & Container Orchestration](#kubernetes--container-orchestration-0-0)
3. [Serverless Computing & FaaS](#serverless-computing--faas-0-0)
4. [Load Balancing in Cloud Computing](#load-balancing-in-cloud-computing-0-0)
5. [Major Cloud Providers: AWS, Azure & Google Cloud](#major-cloud-providers-aws-azure--google-cloud-0-0)
6. [Backup, Disaster Recovery, RPO & RTO](#backup-disaster-recovery-rpo--rto-0-0)
7. [Cloud Architecture: Front End, Back End & Service-Oriented Design](#cloud-architecture-front-end-back-end--service-oriented-design-0-0)
8. [Service Level Agreement (SLA) & Pricing](#service-level-agreement-sla--pricing-0-0)
9. [Cloud Migration Strategies (6 Rs)](#cloud-migration-strategies-6-rs-0-0)
10. [Cloud Security Threats & Privacy Risks](#cloud-security-threats--privacy-risks-0-0)

---

## Cloud Computing Fundamentals, Characteristics, Benefits & Risks (10, 7)

### What is cloud computing?
- Cloud computing means using computing resources **over the internet** instead of owning them. Resources are servers, storage, databases, networking, software and analytics.
- You **rent** what you need and pay only for what you use. This is called **pay-as-you-go**.
- The provider owns and looks after the hardware. The user just uses it from a browser or app.
- Cloud computing is a **stateless-style, service-oriented** system: many users send requests to shared services (one exam MCQ said it is a "Stateless" system).
- Technical definition (for MCQ): "services and applications that typically run on a **distributed network through virtualized resources**" = cloud computing.
- **Real-life analogy:** electricity. You do not build a power plant at home. You plug in and pay the meter bill. Cloud is the same for computing.

### The problem cloud solves
| Traditional (on-premises) problem | Cloud solution |
|---|---|
| Large upfront money for servers and equipment | Rent resources, pay-as-you-go (operational cost) |
| You must guess peak usage, so you over-buy and waste | Resources grow and shrink on demand |
| Buying and setting up hardware takes weeks or months | New resources ready in minutes |
| Your own team must repair and update everything | Provider maintains hardware |
| Data only on one office machine | Access from anywhere with internet |

### Traditional computing vs cloud computing
| Point | Cloud computing | Traditional (on-premises) |
|---|---|---|
| Where it runs | Remote servers of a provider | Local servers and hard drives |
| Cost | Pay-as-you-go (OpEx), shared cost | Big hardware purchase (CapEx) |
| Access | Anywhere, anytime with internet | Only on that device or network |
| Scalability | Scale up or down easily | Hard, need to buy more hardware |
| Maintenance | Done by provider | Done by your own team |
| Internet need | Required | Not needed |
| Software | Subscription (SaaS) | Buy and update yourself |
| Control | Limited control | Full control |

### How cloud computing works (step by step)
1. A user opens a browser or app on a device (front end).
2. The request travels over the internet to the provider's data center.
3. The back end finds a free server (a virtual machine made by virtualization).
4. The server runs the program or reads the data from storage.
5. The result returns to the user's screen.
6. The provider **measures** the usage (CPU hours, GB stored) and bills the user for exactly that.

### Architecture of cloud computing
- Cloud architecture combines **Service-Oriented Architecture (SOA)** and **Event-Driven Architecture (EDA)**. (An MCQ asked: "Cloud computing architecture is a combination of ____" -> SOA and event-driven architecture.)
- It has two parts that talk through the internet:
  - **Front end (client side):** laptop, phone, browser or app that the user sees (thin client or fat client).
  - **Back end (provider side):** servers, storage, databases, virtualization, management and security.
- Main back-end parts: application, service (SaaS/PaaS/IaaS), runtime cloud, storage, infrastructure, management, security, database, networking and analytics.
- GfG also lists three layers: **front end**, **back-end platforms** (servers and storage), and **cloud-based delivery network** (internet, intranet, intercloud).

### Shared responsibility model
- Provider secures the cloud itself: data centers, hardware, host software. This is **security OF the cloud**.
- Customer secures what they put in it: user access, data encryption, application settings. This is **security IN the cloud**.
- The more managed the service (SaaS), the more the provider handles.

### Five essential characteristics (NIST)
| Characteristic | Meaning | Example |
|---|---|---|
| **On-demand self-service** | User creates and manages resources without asking the provider | Launch a VM from a web console |
| **Broad network access** | Use it from any device (laptop, phone) over the network | Open Google Docs on a phone |
| **Resource pooling** | One pool of resources shared by many users (multi-tenant) | Many companies on the same physical server |
| **Rapid elasticity** | Resources grow or shrink quickly with demand | Add servers on sale day, remove after |
| **Measured service** | Usage is metered and billed | Billed per GB-month |

### Other characteristics (GfG list of 12)
The five above plus: **multi-tenancy** (many organizations share one infrastructure), **virtualization** (hardware is abstracted into logical resources), **resilient computing** (redundancy and fault tolerance for high availability), **flexible pricing** (pay-per-use, subscription, spot pricing), **security**, **automation** (deploy with little manual work), **sustainability** (energy-efficient, renewable-powered data centers).
- The idea of **"sharing and pooling of resources"** is done through **virtualization** (MCQ answer).

### Types of cloud (short)
- **Service models:** IaaS, PaaS, SaaS (and FaaS/serverless).
  - IaaS example: Amazon EC2. PaaS example: AWS Elastic Beanstalk. SaaS example: Google Docs. FaaS example: AWS Lambda.
- **Deployment models:** public, private, hybrid, community, multi-cloud.
- Cloud service examples: Amazon EC2, Google Docs, Microsoft Azure, Dropbox, AWS.
- **Not** a cloud service: a normal web portal hosted on your own server (MCQ), or a hardware item like a keyboard (MCQ: "not related to cloud computing").
- Leading providers: Amazon (AWS), Microsoft (Azure), Google (GCP), Alibaba Cloud, Oracle Cloud.

### Advantages (7 main ones)
1. **On-demand scalability** - grow or shrink as needed.
2. **Cost-effectiveness** - CapEx becomes OpEx; no data center to run.
3. **Enhanced security** - encryption, firewalls, 24/7 monitoring by provider.
4. **Access to modern technology** - AI, ML, big data, containers without buying servers.
5. **Enterprise mobility** - work from anywhere.
6. **Seamless collaboration** - many people edit the same file at once.
7. **Predictive analytics** - use past data to forecast trends.
- Also: fast deployment, disaster recovery, automatic updates.
- **Cloud is a "rental" option for small firms** (MCQ answer). Small firms rent instead of buying servers.

### Disadvantages and risks
- **Security and privacy:** you share sensitive data with a third party.
- **Downtime risk:** if the provider has an outage, you are affected.
- **Internet dependency:** needs a fast, stable connection.
- **Limited control** and **vendor lock-in** (hard to switch provider, e.g. AWS to Google Cloud).
- **Compliance** and data-location issues (laws differ by country).
- **Lack of skill:** staff may not know how to manage the platform.
- **Main threat of cloud-based provisioning = Security** (the MCQ answer, asked twice).

### Security issues in cloud computing (GfG list, grouped)
| Group | Issues |
|---|---|
| Data | Data loss/leakage, weak encryption of data at rest, data location and sovereignty, backup and recovery |
| Access | **User account hijacking** (GfG calls it the most serious issue), insider threats, social engineering and phishing |
| Interfaces and attacks | Insecure APIs and hacker interference, **DoS attacks**, IoT/edge devices widening the attack surface |
| Shared platform | Shared resources in multi-tenant systems (one tenant's problem may reach others) |
| Management | Loss of control, vendor lock-in, lack of skilled staff, compliance and legal issues, incident response and forensics, vendor security practices, inadequate monitoring |
- **Best practices:** data encryption, access control, multi-factor authentication (MFA), regular monitoring, independent backups.

### Worked answer: 5 advantages and 5 threats
- **Advantages:** (1) scalability, (2) low cost with pay-as-you-go, (3) access from anywhere, (4) backup and disaster recovery, (5) automatic updates.
- **Threats:** (1) security and data leakage, (2) privacy and compliance, (3) downtime, (4) vendor lock-in, (5) internet dependency.

```mermaid
flowchart TD
  U["User (Front End)"] --> I["Internet"]
  I --> B["Back End (Provider)"]
  B --> S["Servers + Virtualization"]
  B --> ST["Storage + Database"]
  B --> M["Management + Security"]
```
The user works on the front end. Everything else runs on the provider's back end and is reached through the internet.

### Common exam traps & quick MCQ facts
- Cloud architecture = **SOA + event-driven architecture**.
- Sharing and pooling of resources = **virtualization** (resource pooling characteristic).
- NIST has **5** essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
- Main threat/thread of cloud provisioning = **security**.
- Cloud is a **rental** option for small firms.
- Cloud needs internet; traditional computing does not.
- Cloud money model = **OpEx** (operating cost); traditional = **CapEx** (capital cost).
- A web portal on your own server, or a keyboard, is **not** a cloud service.
- Google Docs, Dropbox, Gmail = SaaS; Amazon EC2 = IaaS.
- Security OF the cloud = provider; security IN the cloud = customer.
- Google Docs on mobile supports document/spreadsheet/presentation-style files but not database files, and the iAWSManager iPhone app controls AWS services such as EC2, S3 and others (these two facts are **not from GfG**; taken from the question bank's answers).
- Cloud is "necessarily unidirectional" in the MCQ wording -> the accepted answer is the "stateless" one in the key; do not overthink, pick Stateless.

### How to answer the previous questions
- **"What is cloud computing? Mention service models."** -> 2-line definition (internet, pay-as-you-go), then IaaS/PaaS/SaaS (and FaaS) with one example each.
- **"Advantages and disadvantages / five advantages and threats"** -> use the lists above; give 5-7 points with one short line each. Bangla question ("সুবিধা ও অসুবিধা") uses the same points.
- **"Characteristics" / "features"** -> the five NIST characteristics as a table, then mention multi-tenancy and virtualization.
- **"Types of cloud computing"** -> service models (IaaS, PaaS, SaaS) and deployment models (public, private, hybrid, community).
- **"Describe IaaS, PaaS, SaaS"** -> see the service models topic.
- **MCQ "type of computing on distributed network via virtualized resources"** -> cloud computing.
- **MCQ "architecture is a combination of"** -> SOA and event-driven architecture.
- **MCQ "not a cloud service / not related to cloud"** -> pick the local item (own web portal, hardware like a keyboard).
- **MCQ "main threat of cloud provisioning"** -> security.
- **MCQ "small firms option"** -> rental.

*Source (GfG): Introduction to Cloud Computing, Characteristics of Cloud Computing, Advantages of Cloud Computing, Architecture of Cloud Computing, Cloud Computing vs Traditional Computing, Security Issues in Cloud Computing — https://www.geeksforgeeks.org/cloud-computing/cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/characteristics-of-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/advantages-of-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/architecture-of-cloud-computing/ ; https://www.geeksforgeeks.org/software-engineering/difference-between-cloud-computing-and-traditional-computing/ ; https://www.geeksforgeeks.org/cloud-computing/security-issues-in-cloud-computing/. The Google Docs and iAWSManager facts are not from GfG.*

**Previous MCQ questions:**
- **What type of computing technology refers to services and applications that typically run on a distributed network through virtualized resources?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **Cloud Computing architecture is a combination of ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **Which of the following will not be treated as a cloud service?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*
- **Which of the following type is not supported for mobile application viewing for Google docs?** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*
- **Which of the following web service can be controlled by iAWSManager cloud app from an iPhone?** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*
- **কোনটি Cloud Computing এর সাথে সম্পৃক্ত নয়?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Cloud computing is a ________ system and it is necessarily unidirectional in nature.** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Cloud computing is ________ option for small firms.** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **The main thread of cloud-based provisioning is-?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*
- **The main threat of cloud-based provisioning is—** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*

**Previous Written questions:**
- **What is cloud computing? Mention its service models.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **ক্লাউড কম্পিউটিং এর সুবিধা ও অসুবিধা লিখুন।** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*
- **What is cloud computing? Mention five advantages threat of cloud computing. Describe IaaS, PaaS and SaaS.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1196 (ET: N/A)]*
- **What is Cloud Computing? What are its characteristics? Briefly describe the types of cloud computing.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Explain cloud computing and evaluate its advantages and disadvantages.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **(খ) Cloud computing কী? উহার বৈশিষ্ট্য ও সুবিধা বর্ণনা করুন ।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 616 (ET: N/A)]*
- **What is Cloud Computing? Write its adventages and Disadventages?** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*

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

## Distributed, Cluster & Grid Computing (with MapReduce) (0, 4)

### Centralized vs distributed computing
- **Centralized computing:** one powerful central computer (mainframe or server) does all the processing and storage. Users connect through "dumb" terminals that only show input and output. (Definition and example are **not from GfG**.)
- **Distributed computing:** a network of **independent computers** that work together to finish a common task. Processing and storage are spread over many devices instead of one place.

| Point | Centralized | Distributed |
|---|---|---|
| Idea | One central computer does all work | Many independent computers work together on one task |
| Control | One boss machine | No single boss; peers cooperate |
| Failure | Single point of failure | Other nodes keep working if one fails |
| Scalability | Limited (buy a bigger machine: vertical) | Add nodes easily (horizontal) |
| Cost | Expensive big machine | Cheaper commodity machines |
| Security | Easier to protect one place | Harder, every node must be protected |
| Example | Old mainframe with dumb terminals | Web services, cloud, online games, Hadoop |

### Distributed computing in detail
- **Definition:** a network of independent computers (nodes) that communicate over a network and coordinate to complete a common task by sharing parallel processing. Each node has its own processor and may manage its own data.
- **Key components:** (1) devices/systems (nodes), (2) network for communication, (3) resource management (allocates shared CPU, storage, network).
- **Architecture:** usually peer-to-peer; a node can be both client and server.
- **Characteristics:**
  - **Multiple devices** share processing and storage.
  - **Shared resources:** CPU, memory, storage are pooled.
  - **Horizontal scaling:** add more nodes instead of upgrading one machine.
  - **Concurrency:** many parts run at the same time.
  - **Transparency (idea):** the user sees one system, not many machines.
- **Features / benefits (bangla "বৈশিষ্ট্য ও সুবিধা"):**
  - **Scalability** - add nodes easily.
  - **Fault tolerance / reliability** - other nodes continue if one fails.
  - **Resource sharing** - CPU, memory and storage are shared.
  - **Cost-effective** - use normal hardware instead of an expensive supercomputer.
  - **High speed** - the load is divided among many nodes.
  - **Flexibility** - configuration adapts to new needs.
- **Disadvantages:** complex to manage; security must be applied on every node; network delay and limited data-transfer rate; partial failures and concurrency are hard; results may be slower than a centralized system for tasks needing constant feedback.
- **Examples / applications:** web services over many servers, multiplayer games, cloud platforms, peer-to-peer file sharing, microservices, big data with Apache Hadoop.

### Cluster computing
- Two or more **homogeneous** (same type) computers joined as **one unified system**, usually by a fast **LAN**, in one place.
- A central server does scheduling; nodes cannot leave on their own.
- **Good:** easy to manage (same type), high performance by pooling, redundancy and fault tolerance.
- **Bad:** limited scalability (one location), costly identical hardware.
- **Use:** web/application servers (WebLogic), databases, high-performance computing.

### Grid computing
- A network of **homogeneous or heterogeneous** computers in **different locations** that share **unused** power to solve big problems.
- Connected by internet/slower networks; decentralized; nodes join voluntarily and work as autonomous machines.
- **Good:** very scalable, uses existing idle resources (cost efficient), flexible with mixed hardware and OS.
- **Bad:** hard to manage diverse machines, performance varies with hardware and network latency.
- **Use:** weather forecasting, drug discovery, predictive modelling, simulations, scientific projects.

### Cluster vs grid (exam table)
| Aspect | Cluster | Grid |
|---|---|---|
| Nodes | Homogeneous | Homogeneous or heterogeneous |
| Location | Close together | Geographically spread |
| Network | Fast LAN | Internet / slow links |
| Topology / control | Centralized | Decentralized |
| Scheduling | Central server controls | Independent nodes |
| Resources | Dedicated to the same task | Contributed spare (unused) capacity |
| Function | Acts as one single system | Autonomous nodes |
| Examples | WebLogic, databases | Simulations, prediction models |

### Distributed vs grid vs cloud (quick)
- Grid is a **special form of distributed computing** for large tasks with **heterogeneous** systems across locations. Distributed is broader (any independent computers, cloud, games).
- Cloud computing is a **service model** (rent resources over internet); it uses distributed computing and virtualization inside the data center.

### MapReduce (used for the "green, red, yellow, blue" question)
- MapReduce is a framework to write applications that run huge data **in parallel** on a **large cluster of commodity (normal) hardware**, reliably.
- **Phases:**
  1. **Map:** input is key-value pairs (k, v). Each mapper reads its part and outputs new (k', v') pairs.
  2. **Shuffle & sort:** same keys are grouped: (key, [values]).
  3. **Reduce:** reducer takes (k, v[]) and combines the values of each key into the final result.
  4. **Combine (optional):** small local reduce on each mapper to cut shuffle traffic and speed things up.
- **GfG numerical example (MovieLens):** ratings lines `196:242`, `186:302`, `196:377`, `244:51`, `166:346`, `186:274`, `186:265` (user:movie). After map, shuffle & sort groups by user: `166:346`; `186:302,274,265`; `196:242,377`; `244:51`. The reducer then aggregates per user (e.g. counts).
- **Design for the colours question (design is not from GfG; the phases are):**
  - Input: a big list like `green, red, yellow, blue, green, red, ...` split across several servers (parallel).
  - **Map:** each server emits `(green,1) (red,1) ...` for every colour it sees.
  - **Shuffle:** collect `green:[1,1,1]`, `red:[1,1]`, `yellow:[1]`, `blue:[1,1]`.
  - **Reduce:** add the numbers -> `green=3, red=2, yellow=1, blue=2`.
  - Write: input splitter, mappers (one per server), shuffle/sort, reducers, output store.
- **Mini code (word-count style, concept only):**
```python
def mapper(line):
    for word in line.split():
        yield word, 1          # emit (colour, 1)

def reducer(word, counts):
    yield word, sum(counts)    # add all 1s for that colour
```
- **Uses:** word count, log analysis, web indexing, ETL, recommendation and data mining. **Advantages:** simple abstraction, good for batch jobs, fault tolerant, scalable, works with HDFS. **Limits:** not real-time, hard to express complex flows, hard to debug, high disk latency in shuffle.

```mermaid
flowchart LR
  D["Input data split"] --> M1["Mapper 1"]
  D --> M2["Mapper 2"]
  D --> M3["Mapper 3"]
  M1 --> SH["Shuffle and Sort"]
  M2 --> SH
  M3 --> SH
  SH --> R["Reducer"]
  R --> O["Final output"]
```
Mappers work in parallel on parts of the data. Shuffle groups keys and the reducer gives the final answer.

### Common exam traps & quick MCQ facts
- Cluster = **homogeneous**, LAN, one location, central control. Grid = **heterogeneous allowed**, internet, spread out, decentralized.
- Grid uses **unused** (idle) resources; cluster nodes are **dedicated**.
- Cluster acts as a **single system**; grid nodes are **autonomous**.
- Cluster examples: WebLogic, databases. Grid examples: simulations, prediction models.
- MapReduce phases in order: **Map -> Shuffle & Sort -> Reduce** (Combine optional).
- Map output = (k', v'); shuffle output = (k, v[]); reduce output = final aggregated result.
- MapReduce is for **batch** big data, not real-time.
- Centralized = single point of failure; distributed = fault tolerant.
- Distributed scales **horizontally** (add nodes).
- Hadoop (HDFS + MapReduce) is the common distributed big-data example.

### How to answer the previous questions
- **"Define distributed and centralized computing with example" (Bangla)** -> give both definitions, the comparison table, and examples (mainframe terminals vs web/cloud/Hadoop).
- **"Difference between cluster and grid computing"** -> definitions, the 8-row table, one advantage/disadvantage line each.
- **"Design a system with green/red/yellow/blue data using MapReduce on distributed servers"** -> draw the mapper -> shuffle -> reducer diagram, then show the (colour,1) emission and the counts result.
- **"Distributed processing: features and benefits" (Bangla)** -> use the characteristics and benefits lists above (scalability, fault tolerance, resource sharing, cost, speed).

*Source (GfG): Difference between Grid Computing and Cluster Computing; Distributed Computing vs Grid Computing; Map Reduce and its Phases; What is Distributed Computing; Advantages and Disadvantages of Distributed Systems — https://www.geeksforgeeks.org/computer-networks/difference-between-grid-computing-and-cluster-computing/ ; https://www.geeksforgeeks.org/system-design/distributed-computing-vs-grid-computing/ ; https://www.geeksforgeeks.org/big-data/mapreduce-understanding-with-real-life-example/ ; https://www.geeksforgeeks.org/devops/what-is-distributed-computing/ ; https://www.geeksforgeeks.org/computer-networks/advantages-and-disadvantages-of-distributed-systems/. Centralized computing, the colour-count design and the mini code are not from GfG.*

**Previous Written questions:**
- **(ক) উদাহরণসহ distributed এবং centralized computing -এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Difference between cluster computing and grid computing.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 750 (ET: N/A)]*
- **Imagine data in a system is green, red, yellow and blue in the system using distributed server in parallel. Design the system using reduce map.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*
- **(খ) Distributed processing কী? উহার বৈশিষ্ট্য ও সুবিধাগুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*

## Containers & Docker (VM vs Container) (1, 2)

### What is a container?
- A container packs an **application + its libraries and dependencies** into one unit.
- Containers **share the host OS kernel**. They do not carry a full guest OS, so they are small and fast.
- Containers give **OS-level (software) virtualization**; VMs give **hardware virtualization**.
- Analogy: a VM is a whole separate **house** (own walls, plumbing, kitchen). A container is a **room in an apartment block**: it has its own door and space but shares the building's pipes and wiring (the host kernel).

### The problem containers/Docker solve
- Before Docker, an app that worked on a developer's laptop often failed on the test or production server because of different libraries, versions or settings: the **"works on my machine"** problem.
- Docker bundles the code with exactly the dependencies it needs, so it behaves the same in development, testing and production.

### What is Docker?
- **Docker** is an OS-level virtualization platform that builds and runs containers.
- **Benefits:** portability (laptop, cloud, on-premise), consistency, lightweight, scalability (microservices, Kubernetes), efficiency (start in seconds).
- **Docker architecture (client-server):** the client talks to the daemon through a REST API over a UNIX socket or network.
  - **Docker Client (CLI):** you type `docker run`; it sends the command to the daemon.
  - **Docker Daemon (dockerd):** background service that manages images, containers, networks and volumes.
  - **Docker Registry:** stores images. **Docker Hub** is the biggest public registry.
- **Key parts:**
  | Part | Meaning |
  |---|---|
  | Dockerfile | Text file (DSL) with steps to build an image, run top to bottom |
  | Image | Read-only, layered template (blueprint) |
  | Container | Running instance of an image |
  | Docker Hub | Cloud repository to push/pull images |
  | Docker Engine | Core (daemon) that creates and runs containers |
- **Image vs container:** image = static blueprint (like a class); container = dynamic running copy (like an object).
- **Editions:** Community Edition (CE, free, open source) and Enterprise Edition (EE, paid, support).

### Docker workflow (step by step)
1. Write a **Dockerfile** (base image, copy code, install dependencies, start command).
2. `docker build` makes an **image**.
3. `docker push` uploads the image to a registry (Docker Hub).
4. On any host: `docker pull` downloads it.
5. `docker run` starts a **container** from the image.

Example Dockerfile (Python app) with line-by-line meaning:
```dockerfile
# start from an official Python image
FROM python:3.11-slim
# set working folder inside the container
WORKDIR /app
# copy your code into the image
COPY . /app
# install dependencies while building
RUN pip install -r requirements.txt
# command that runs when the container starts
CMD ["python", "app.py"]
```
- **Common commands:**
  | Command | Function |
  |---|---|
  | `docker pull` | Download an image from a registry |
  | `docker run` | Create and start a container from an image |
  | `docker ps` | List running containers |
  | `docker stop` / `docker start` | Stop gracefully / restart a container |
  | `docker push` | Upload an image to a registry |
  | `docker login` | Log in to Docker Hub or a private registry |

### Docker Hub (MCQ: "What is Docker Hub and Docker?")
- **Docker = a container platform. Docker Hub = a cloud-based registry/repository** where people upload (push) and download (pull) container images anywhere through the internet.
- Public repositories are open to all; private ones need permission. It has official images (Nginx, Python, Ubuntu), automated builds (GitHub/Bitbucket), webhooks, image scanning and team management.
- Pull limits (GfG): anonymous 100 pulls per 6 hours per IP; authenticated 200; paid plans higher (up to 5,000, customizable).
- Security tips: use trusted base images, multi-stage builds, scan images.

### VM vs container
| Point | Virtual machine | Container (Docker) |
|---|---|---|
| Virtualizes | Hardware | Operating system |
| OS | Each VM has its own OS (different OS possible) | Shares the host OS kernel (single shared OS) |
| Size | GBs | MBs (few hundred) |
| Startup | Minutes (boots a full OS) | Seconds |
| Memory use | High | Low |
| Isolation / security | Stronger (separate OS, hypervisor boundary) | Moderate (shared kernel) |
| Resource use | Heavy | Light; more containers per host |
| Portability | Lower | Higher |
| OS support | Any OS | Mostly Linux based |
| Tool | Hypervisor (ESXi, KVM, Xen, VirtualBox) | Docker Engine (also RancherOS, PhotonOS) |
| Best for | Full OS, strong isolation, mixed OS | Microservices, CI/CD, fast scaling |

### Why Docker starts fast
- A VM boots like a real computer: BIOS -> bootloader -> kernel -> services. It takes minutes.
- A container just asks the host kernel to start a process, like opening a browser.

### Advantages and disadvantages of containers
| Good | Bad |
|---|---|
| Fast start, small size | Shared kernel = weaker isolation |
| Same behaviour everywhere | Mostly Linux; Windows containers need Windows host |
| Easy scaling and CI/CD | Persistent data needs volumes |
| Many per server | Security needs image scanning |

### Exam scenarios
- **Windows app moved to a Linux server. What problem? Can Docker solve it?**
  - Problem: different OS, libraries, paths, file formats and versions can make the app fail ("works on my machine").
  - **Docker helps:** it packs the app with its dependencies so it runs the same everywhere. But Docker containers share the **host kernel**, so a Windows-based app cannot directly run in a Linux container. A Linux-based app packed in Docker will run on any Linux host; a Windows app needs a Windows container or a re-build. (The last detail is **not from GfG**.)
- **Submarine cable station: DNS, Web, Database, Monitoring, Network Management on one shared physical server. VMs or containers? Which and why?** (Approach chosen by the writer, **not from GfG**.)
  - Approach A: **4-5 VMs** on one server: strong isolation, own OS each, but heavy on RAM/disk and slow to start.
  - Approach B: **containers** on one host OS: light, fast start, less RAM, easy scaling and updates, but a shared kernel (a kernel flaw hits all).
  - Recommendation: containers for DNS, web, monitoring and management tools; **VM** (or separate VM) for the **database** and security-critical or different-OS services. A mix gives isolation where needed and efficiency elsewhere. Mention backup and high availability for a critical national facility.

```mermaid
flowchart TD
  subgraph VMS["Virtual Machines"]
    A1["App + Guest OS"] --> H["Hypervisor"]
    A2["App + Guest OS"] --> H
  end
  subgraph CONT["Containers"]
    B1["App"] --> DE["Docker Engine"]
    B2["App"] --> DE
  end
  H --> HW["Host hardware"]
  DE --> OS["Host OS + kernel"]
```
VMs carry their own OS on top of a hypervisor. Containers share one host OS through Docker Engine, so they are lighter.

### Common exam traps & quick MCQ facts
- Docker = OS-level virtualization; VM = hardware virtualization.
- Containers share the **host kernel**; VMs have separate guest OS.
- Container size = MBs; VM size = GBs.
- VM is **more secure/isolated**; container is **faster and lighter**.
- **Docker Hub** = cloud registry for images (push/pull); not the engine.
- Image = read-only template; container = running instance.
- Dockerfile builds an image; `docker run` makes a container.
- Docker daemon is `dockerd`; client is the CLI.
- Containers are mostly Linux based.
- Docker CE = free; EE = paid.
- Kubernetes orchestrates containers (see its own topic).

### How to answer the previous questions
- **"What is Docker Hub and Docker?" (MCQ)** -> Docker = container platform; Docker Hub = cloud repository for container images.
- **"What is Docker? Windows app on Linux server: problem and can Docker solve it?"** -> define Docker; explain dependency/OS mismatch; Docker packs dependencies but shares the kernel, so use a matching OS or Windows containers.
- **"VM vs Container on a shared server (DNS, Web, DB, Monitoring, NMS)"** -> table of differences, then recommend a hybrid with reasons (isolation for DB, containers for light services).

*Source (GfG): What is Docker; What is Docker Hub; Difference between Virtual Machines and Containers; How is Docker different from a VM — https://www.geeksforgeeks.org/devops/introduction-to-docker/ ; https://www.geeksforgeeks.org/devops/what-is-docker-hub/ ; https://www.geeksforgeeks.org/difference-between-virtual-machines-and-containers/ ; https://www.geeksforgeeks.org/devops/how-is-docker-different-from-a-virtual-machine/. The Windows->Linux answer, the Dockerfile example and the submarine-cable recommendation are not from GfG.*

**Previous MCQ questions:**
- **What is Docker Hub and Docker?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*

**Previous Written questions:**
- **VM vs Container in Submarine Cable Network: [BSCCPL AME 21-08-2026 (BUET)] A national submarine cable landing station provides international connectivity to several organizations. The organization wants to deploy DNS, Web, Database, Monitoring, and Network Management services on a shared physical server. The network administrator is considering two approaches:**
- **What is docker? An application running on windows server shifted in linux server. What problem will occur? Can Docker solve it?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*

## Cloud Storage, Cloud Database & Colocation (1, 2)

### What is cloud storage?
- Cloud storage is a method to save data on the internet instead of your own computer or hard drive. Data sits on **remote servers run by a provider**, reached over the internet. Examples: Google Drive, Dropbox, OneDrive, iCloud, Amazon S3.
- **Why used:** no hardware to buy, access from any device, easy sharing, automatic backup.
- **How it works (9 steps, GfG):**
  1. **Upload** files through a website or app (Google Drive, Dropbox).
  2. **Store** them in data centers with **many copies** in several places.
  3. **Access** from any device after login over the internet.
  4. **Sync** - a change on one device updates all devices.
  5. **Security** - encryption, login, optional two-factor authentication.
  6. **Backup and redundancy** - copies in many places stop data loss from one server failure.
  7. **Scalability** - buy a bigger plan any time.
  8. **Sharing and collaboration** - share a link; edit together in real time.
  9. **Disaster recovery** - copies in other locations survive fire, flood or hardware failure.

### Cloud storage models
| Model | Description | Typical users |
|---|---|---|
| Public | Third-party service on shared infrastructure (AWS, Google Cloud, Azure) | Startups, scalable business |
| Private | Dedicated to one organization | Banks, hospitals |
| Hybrid | Public + private mixed | Need balance of security and scale |
| Multi-cloud | Data spread over several providers | Performance and DR needs |
| Community | Shared by similar organizations | Government agencies, research |

### Types of storage
| Type | Idea | Use |
|---|---|---|
| Block | Raw disk-like volumes. The OS sees them as partitionable drives (a 1000 GB volume split into 800 GB + 200 GB) | Databases, fast apps |
| File | Shared folders, NAS; ready file system mapped as a drive letter | File sharing |
| Object | Objects uploaded to flat containers using HTTP (GET, PUT, POST, DELETE); all at the same level | Media, backups, logs (Amazon S3) |

### Architecture
- **Frontend layer:** apps, APIs, web dashboard, authentication and permissions.
- **Backend layer:** object, block and file storage plus **metadata** (names, sizes, access rules).
- **Control layer:** orchestration, monitoring, performance, lifecycle (auto archive and delete).
- **Network layer:** HTTPS and APIs move data; **CDN** caches data near users.

### Security
- **Encryption at rest and in transit.**
- **Access control:** MFA, role-based access control (RBAC).
- **Redundancy:** replication across data centers; provider disaster recovery.
- **Compliance and audits:** third-party checks, GDPR, HIPAA.
- **Secure sharing:** password-protected links, expiry dates.

### Popular services (GfG)
| Service | Free storage | Notes |
|---|---|---|
| Google Drive | 15 GB | Google Docs integration, real-time editing |
| Dropbox | 2 GB | Sync, version history |
| OneDrive | 5 GB | Built into Windows and Microsoft 365 |
| iCloud Drive | 5 GB | Apple devices |
| Amazon Drive | 5 GB (photos unlimited for Prime) | Prime members |

### Advantages and disadvantages
| Good | Bad |
|---|---|
| Pay only for use, no hardware | Needs internet and power |
| Easy sharing by link | Less physical control (data is remote) |
| Scale storage on demand | Slow internet = slow access |
| Auto backups, disaster recovery | Extra fees for transfer/overuse; support quality varies on free plans |
- **Pricing:** per GB-month or flat plan (GfG example: 100 GB about USD 1.99 to 10 a month). Data transfer may cost extra. **FinOps** = finance + DevOps to control cloud cost.

### Cloud storage vs traditional storage (exam table)
| Point | Cloud storage | Traditional storage |
|---|---|---|
| Location | Remote provider servers | Local hardware (HDD, SSD, USB) |
| Maintenance | Provider does it | Manual, by user |
| Access speed | Depends on network | Fast, no internet needed |
| Sharing | Easy, dynamic, by link | Needs physical media |
| Reliability | High, quick recovery | Needs big setup |
| Cost | Pay-as-you-go | Buy hardware up front |
| Scalability | Instant | Buy more disks |
| Security | Many security tools built in | Exposed to malware if unmanaged |
| Examples | Dropbox, Amazon Drive | HDD, SSD, USB |

### Cloud database
- A cloud database is a database **built, hosted and used through cloud infrastructure**. It gives scalability, flexibility and lower cost.
- **DBaaS (Database as a Service)** = self-service, on-demand managed database. Provider does setup, patching, backups and failover. You pay per use and use it through APIs.
- **Features:** auto scaling (no downtime), high availability (replication), automatic failover, caching, regular updates, many engines (MySQL, PostgreSQL, MongoDB), pay-as-you-go.
- **Who uses it:** SaaS providers, data analysts, startups, SMEs, large enterprises.
- **Examples:** Amazon RDS, Amazon Aurora, DynamoDB (NoSQL), Google Cloud SQL, BigQuery, Azure SQL Database, MongoDB Atlas, Snowflake, Oracle Autonomous DB.
- **Pros:** automatic scaling, high availability, automatic backups, provider tuning, many engines. **Cons:** shared resources can slow down, less customisation, hidden costs, hard and slow to move large data between providers.

| Parameter | DBaaS | IaaS | PaaS |
|---|---|---|---|
| Scalability | Automatic | Manual | Automatic |
| Setup complexity | Low | High | Medium |
| Provider handles | The database | Physical infrastructure | Platform, networking |
| User handles | Very little | A lot | Application development |

- **Short answer for "Describe cloud-based database briefly":** database hosted on a provider's cloud, used through internet/API, managed by the provider (DBaaS), pay-per-use, auto scale and backup; examples Amazon RDS, Google Cloud SQL.

### Colocation and disaster recovery (MCQ)
- **Colocation** = you rent space, power, cooling and network in someone's data center but bring **your own hardware**. (Not from GfG.)
- **Colocation for DR:** keep a backup site in another region so a flood, fire or power cut at the main site does not stop service. Common reasons to choose colocation instead of building a new data center: **lower cost, ready facility, geographic separation, reliable power and network, faster set-up.**
- MCQ: "Which is NOT a common reason to choose colocation for DR instead of building a new data center?" -> **Full control of hardware** (key answer; the exact colocation reasoning is **not from GfG** (verify)).
- Cloud DR uses **geo-redundant** data centers; if one site fails, another continues. Geographic redundancy and replication keep data available after a regional disaster.

```mermaid
flowchart LR
  U["User"] --> API["Storage API / App"]
  API --> C["Control Layer"]
  C --> O["Object Storage"]
  C --> B["Block Storage"]
  C --> F["File Storage"]
  O --> R["Replicas in other data centers"]
```
Users reach storage through an API. Data is stored in different formats and copied to other data centers for safety.

### Common exam traps & quick MCQ facts
- Three storage types: **block, file, object**. Object storage = Amazon S3, accessed over HTTP.
- File storage = NAS. Block storage = database volumes.
- DBaaS = managed database; examples Amazon RDS, Cloud SQL, Azure SQL, MongoDB Atlas.
- Cloud storage needs internet; traditional storage does not.
- Free sizes: Google Drive 15 GB; OneDrive and iCloud 5 GB; Dropbox 2 GB.
- Encryption at rest = stored data; in transit = moving data.
- Colocation = your hardware in someone else's facility.
- Geo-redundancy = copies in different regions.
- CDN caches data close to users.
- MFA and RBAC are the main access controls.

### How to answer the previous questions
- **"Colocation not a reason for DR" (MCQ)** -> pick the option about full control of hardware; the others (cost, ready facility, location, power) are valid reasons.
- **"What is cloud computing? Why used? Cloud vs traditional storage"** -> definition + reasons (cost, scale, access) + the comparison table above.
- **"Describe cloud-based database briefly"** -> definition, DBaaS, features, examples, pros/cons.

*Source (GfG): What is Cloud Storage; Difference between Cloud Storage and Traditional Storage; Overview of Database as a Service; Top 10 Cloud Databases; Data Backup and Disaster Recovery — https://www.geeksforgeeks.org/devops/storage-systems-in-cloud/ ; https://www.geeksforgeeks.org/dbms/difference-between-cloud-storage-and-traditional-storage/ ; https://www.geeksforgeeks.org/software-engineering/overview-of-database-as-a-service/ ; https://www.geeksforgeeks.org/blogs/cloud-databases/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-data-backup-and-disaster-recovery/. The colocation definition and reasoning are not from GfG (GfG has no colocation page; DR geo-redundancy idea from its failover/HA pages).*

**Previous MCQ questions:**
- **Which of these is not a common reason businesses choose to go with a data center colocation service for disaster recovery instead of building a new data center?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*

**Previous Written questions:**
- **What is cloud computing? Why is it used? State the difference between cloud storage and traditional storage.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Describe the cloud base database briefly.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*

## Multi-Tenancy & SaaS Architecture (0, 2)

### Definition
- **Multi-tenancy:** **one running copy of a software (single instance)** serves **many customers (tenants)** at the same time. Each tenant's data is **isolated and invisible** to others.
- **Tenant** = a customer or organization (or a group of users) using the shared system.
- **Analogy:** a bank. Many depositors use the same bank, but each has a private account and cannot see others' balances. Another analogy: an **apartment building** - one building (shared), many families (tenants), each with a locked door.
- Multi-tenancy is mainly used in **SaaS**. It is different from **multi-instance** (each customer gets a separate copy of the software), which is not multi-tenant.
- In cloud terms: many customers of one cloud vendor use the same computing resources (this is the **resource pooling** characteristic).

### How SaaS and multi-tenancy are related
- SaaS delivers software over the internet. To keep cost low, the provider runs **one shared app** for all customers = multi-tenant architecture.
- So multi-tenancy is the **design method** that makes SaaS cheap and easy to update. Examples: Salesforce, Slack, Gmail, Microsoft 365.
- SaaS = the **service model** (what the customer gets). Multi-tenancy = the **architecture** (how the provider builds it).
- Real examples (GfG): **AWS** EC2 and S3 and **Azure** share hardware among customers with strict isolation; **Salesforce** (many companies, one CRM instance); **Slack** (separate workspaces); **Gmail** (millions of mailboxes on shared infrastructure); **Microsoft 365**.

### How a request flows in a multi-tenant SaaS (step by step)
1. A user of Company A logs in. The system identifies the **tenant ID** (A).
2. The app checks permissions (role-based access control, SSO).
3. Every database query is filtered by the tenant ID (or sent to that tenant's database/schema).
4. The result shows only Company A's data.
5. Usage is metered per tenant for billing.

### Advantages (why it is beneficial for cloud providers)
- Best use of shared resources; lower cost for customers.
- Provider saves hardware, power and cooling (no separate physical server per customer).
- One update, patch or upgrade goes to **all tenants** at once; all use the same version, so support is simple.
- Fast onboarding of new tenants (configuration only).
- Easy central management, monitoring and scaling.
- Balanced isolation while optimising resource use.
- **Why it helps the provider (short answer):** fewer servers, less admin work, higher utilization, lower cost per customer.

### Disadvantages
- Data is stored by a third party, so security risk.
- Unauthorized access can cause big data damage (a breach may hit many tenants).
- **Noisy neighbour:** one tenant's heavy use can slow others (resource contention).
- **Single point of failure:** one instance is used by all, so downtime hits every tenant.
- Limited customisation per tenant; complex compliance (GDPR, HIPAA, PCI DSS differ).
- Upgrades must be tested carefully because they affect everyone.

### Multi-tenant database/architecture models
| Model | Idea | Good | Bad |
|---|---|---|---|
| 1. Isolated tenancy | Own app and own database per tenant | Best isolation and security, easy compliance | Very costly, redundant resources, hard to scale |
| 2. Shared app, **separate database** per tenant | One app, one DB per tenant | Strong isolation at DB level, simpler app management | Many DBs to manage, scaling each is hard |
| 3. Shared DB, **separate schema** | One DB, one schema per tenant | Efficient, reasonable separation | Schema conflicts, less isolation, management complexity |
| 4. **Shared everything** (shared DB, shared tables) | One DB, tenant ID column on rows | Cheapest, easiest to scale | Weakest isolation, higher security risk, may bottleneck |
| 5. Hybrid | Mix of models by need | Flexible | Complex to build |

### Design principles for a good multi-tenant system
- **Data isolation:** separate databases, schemas or row-level security with RBAC.
- **Performance isolation:** resource quotas, throttling and load balancing so one tenant cannot hog the system.
- **Security:** encrypt at rest and in transit.
- **Customisation:** per-tenant settings and APIs without affecting others.
- **Scalability:** horizontal and vertical scaling, auto scaling.
- **Cost efficiency:** exact metering and billing.
- **Core components:** tenant management, authentication/authorization (SSO, RBAC), data management, scaling, security and compliance, customisation, operations (monitoring, dashboards).
- **Performance tricks:** per-tenant caches (Redis, Memcached), indexing, sharding, read replicas, connection pooling.

### Single-tenant vs multi-tenant
| Factor | Single-tenant | Multi-tenant |
|---|---|---|
| Cost | Higher per customer | Lower |
| Isolation | Complete (physical) | Logical |
| Customisation | High | Limited |
| Updates | Per customer | One update for all |
| Resource use | Low (idle capacity) | High (shared) |
| Failure impact | One customer | All tenants |

### Exam case: multi-vendor e-commerce - one DB or a DB per vendor?
- (The recommendation is the writer's reasoning, **not from GfG**; the models are from GfG.)
- **Single shared database (shared schema, `vendor_id` column):** cheaper, simple to scale, easy cross-vendor reports and search. Good for **many small vendors**. Risk: a bug can leak data between vendors; heavy vendors slow others.
- **Separate database per vendor:** strong isolation and easy per-vendor backup/restore and compliance; but costly and hard to manage for thousands of vendors.
- **Recommended answer:** start with a **shared database and shared (or separate) schema** with strict tenant-ID rules, row-level security and access control; give **large or regulated vendors** their own database (a **hybrid** model). Reason: cost, easy scaling, quick onboarding, while protecting sensitive data.

```mermaid
flowchart TD
  T1["Tenant A"] --> APP["One shared SaaS app"]
  T2["Tenant B"] --> APP
  T3["Tenant C"] --> APP
  APP --> DB1["Data A (isolated)"]
  APP --> DB2["Data B (isolated)"]
  APP --> DB3["Data C (isolated)"]
```
All tenants use the same app. Their data stays logically separate.

### Common exam traps & quick MCQ facts
- Multi-tenancy = **single instance, many tenants**. Multi-instance is **not** multi-tenancy.
- Mainly applies to **SaaS**.
- Banking is the standard analogy (shared bank, private accounts).
- Disadvantages to remember: security, breach, resource contention, single point of failure.
- Models: isolated, shared app + separate DB, shared DB + separate schema, shared everything, hybrid.
- Shared everything = cheapest but least isolated; isolated tenancy = most isolated but costliest.
- Noisy neighbour = one tenant slowing others.
- Resource pooling (NIST) is the cloud characteristic behind multi-tenancy.
- Slack, Salesforce, Gmail, Microsoft 365 are multi-tenant SaaS examples.
- Updates are done **once** for all tenants.

### How to answer the previous questions
- **"What is SaaS and multi-tenant architecture? Relation? Advantages/disadvantages? Multi-vendor DB choice?"** -> define both; say SaaS is the service and multi-tenancy is the design that serves it; list 4-5 pros and 4 cons; then compare single DB vs DB-per-vendor and recommend shared DB with a hybrid exception.
- **"What is multi-tenancy in the cloud? Why beneficial for providers?"** -> definition + bank analogy; benefits: less hardware, power and cooling, high utilization, one update for all, lower cost per customer.

*Source (GfG): Multitenancy in Cloud Computing; Multi-Tenancy Architecture – System Design — https://www.geeksforgeeks.org/multitenancy-in-cloud-computing/ ; https://www.geeksforgeeks.org/system-design/multi-tenancy-architecture-system-design/. The e-commerce database recommendation, the request-flow steps and the apartment analogy are not from GfG.*

**Previous Written questions:**
- **What is SaaS and multi-tenant architecture? How are they related? What are the advantages and disadvantages of multi-tenancy? For a multi-vendor e-commerce application, you can choose a database architecture where you can put all the vendors in a single database or each vendor in a separate database. Which architecture will you follow and why?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 328 (ET: BIBM)]*
- **What do you mean by multi-tenancy in the cloud? Why is it beneficial for cloud service providers?** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 749 (ET: N/A)]*

## Scalability & Elasticity (Horizontal and Vertical Scaling) (0, 2)

### Why scaling is needed
- Handle a growing load while keeping speed good; survive traffic spikes; spread load to avoid bottlenecks; store more data as it grows.
- Note: scaling adds capacity, but it does **not** by itself give high availability or fault tolerance.

### Scalability
- **Scalability** = ability of a system to handle **growing workload** by adding resources. Best for **steady, long-term growth**.
- It is about **capacity planning**: upgrade resources for expanding applications. The usage baseline keeps rising.
- Example: a company database grows every year, so capacity is raised **permanently**. Typical user: large enterprise with a growing customer base.

### Types of scaling
| Type | Meaning | Example |
|---|---|---|
| **Vertical (scale-up)** | Make one server stronger (more CPU/RAM/disk) | MySQL from 16 GB to 64 GB RAM; website VM from 2 cores to 8 cores |
| **Horizontal (scale-out)** | Add more servers and share the load | Add web servers behind a load balancer |
| **Diagonal** | Both: scale up first, then out | Mix of both |

### Vertical scaling (scale up) in detail
- Increase the capacity of one machine; no new machine is added.
- **Pros:** simple (one node), no need to change the app, no load balancer, fast internal communication.
- **Cons:** hardware ceiling, **single point of failure**, upgrade often needs **downtime**, cost rises sharply at the high end.

### Horizontal scaling (scale out) in detail
- Spread work across many machines without replacing the old ones.
- **Pros:** more capacity, better performance, **fault tolerance** (failed node's traffic goes to others), almost unlimited growth.
- **Cons:** complex architecture (load balancer, distributed database), hard to keep data consistent, higher running cost (network, power), needs orchestration such as Kubernetes.
- Examples: Netflix scaling microservices across regions; Amazon Auto Scaling in peak shopping times.

### Vertical vs horizontal
| Aspect | Horizontal | Vertical |
|---|---|---|
| Method | Add machines | Upgrade one machine |
| Limit | Almost unlimited | Hardware limit |
| Fault tolerance | Better (other nodes take over) | Single point of failure |
| Complexity | Higher (needs load balancer, distributed DB) | Simple |
| Cost | More economical at large scale | Cheaper at first, costly at the high end |
| Downtime | Usually none | May need restart |
| Load balancer | Required | Usually unnecessary |
| Communication | Over the network | Inside the machine |
| Examples | Netflix, Amazon Auto Scaling | Upgrading DB server RAM |
- **Selection tip:** large systems use a **hybrid** (scale a database up, scale web servers out).

### Elasticity
- **Elasticity** = the cloud **automatically adds and removes** resources when demand goes up and down. Best for **sudden, temporary** spikes and unpredictable workloads.
- Mostly uses **horizontal** scaling (add or remove instances dynamically) and pay-per-use billing.
- Example: an online shop in the Christmas sale. Resources scale up for the sale and shrink after it. You pay only for what you used. Typical user: small company with seasonal demand.

### Elasticity vs scalability (exam table)
| Aspect | Elasticity | Scalability |
|---|---|---|
| Purpose | Handle sudden, short-term fluctuations | Handle expected, steady growth |
| Time | Short-term, temporary | Long-term, permanent |
| Change | Up **and** down, dynamic | Mostly upward, static |
| Trigger | Sudden or seasonal demand | Planned steady growth |
| Planning | Reactive, automatic | Proactive, planned |
| Suits | Unpredictable workload | Consistent growth |
| Typical user | Small companies with seasonal demand | Large enterprises with growing customers |

### Worked example: auto scaling (concept)
- Rule: "if average CPU > 70 percent for 5 minutes, add 1 server; if CPU < 30 percent for 10 minutes, remove 1 server. Min 2, max 10 servers."
- 9:00 normal: 2 servers (CPU 40 percent). 12:00 sale spike: CPU 85 percent -> servers go 2 -> 3 -> 4 -> 5 as the rule repeats.
- 15:00 sale ends: CPU 20 percent -> servers shrink back to 2. You paid for 5 servers only during the spike. That is elasticity. (This example is not from GfG.)

### Server rack diagram (written question)
```
VERTICAL (scale up)                     HORIZONTAL (scale out)

 Rack                                    Rack
 +--------------------+                  +---------+ +---------+ +---------+
 | Server (small)     |  -- upgrade ->   | Server1 | | Server2 | | Server3 |
 | 4 CPU, 16 GB       |                  | 4 CPU   | | 4 CPU   | | 4 CPU   |
 +--------------------+                  +---------+ +---------+ +---------+
        |                                     \          |          /
        v                                      \    Load Balancer  /
 +--------------------+                              (shares traffic)
 | Same server, bigger|
 | 16 CPU, 64 GB      |
 +--------------------+
```
- Draw: vertical = one rack slot where the same server becomes bigger; horizontal = several servers side by side joined to a load balancer.

```mermaid
flowchart TD
  L["Load grows"] --> V["Vertical: bigger server"]
  L --> H["Horizontal: more servers"]
  H --> LB["Load balancer"]
  L --> E["Elasticity: auto add/remove"]
```
When load grows, you either upgrade one server, add more servers, or let the cloud do it automatically.

### Common exam traps & quick MCQ facts
- Vertical = **scale up** (bigger machine); horizontal = **scale out** (more machines).
- Diagonal = vertical + horizontal.
- Vertical has a hardware limit and is a single point of failure; horizontal is almost unlimited and fault tolerant.
- Horizontal scaling needs a **load balancer**.
- Elasticity = automatic, short-term, up and down; scalability = planned, long-term, mostly up.
- Elasticity example = Christmas sale; scalability example = growing company database.
- Elasticity relies on **pay-per-use** and horizontal scale-out.
- Scaling does not guarantee high availability.
- Auto Scaling (Amazon) is horizontal elasticity.
- Elastic = "rubber band" (stretches and shrinks); scalable = "growing building".

### How to answer the previous questions
- **"Server rack diagram to draw horizontal and vertical scaling"** -> draw the ASCII sketch above; label upgrade vs add servers + load balancer; give one-line pros/cons.
- **"Difference between elasticity and scalability"** -> use the 7-row table; add the sale example and the database-growth example.

*Source (GfG): Scalability and Elasticity in Cloud Computing; Horizontal and Vertical Scaling – System Design — https://www.geeksforgeeks.org/cloud-computing/scalability-and-elasticity-in-cloud-computing/ ; https://www.geeksforgeeks.org/system-design/system-design-horizontal-and-vertical-scaling/. The ASCII rack sketch and the auto-scaling worked example are the writer's own (not from GfG).*

**Previous Written questions:**
- **Server rack digram to draw horizontal and vertical scalling.** *[RPGCL Assistant Manager (ICT) 2022 compact it 655 (ET: BUET)]*
- **Difference between elasticity and scalability of resources in the cloud.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 749 (ET: N/A)]*

## Edge Computing & Fog Computing (0, 2)

### The problem
- Cloud alone cannot handle the huge data from billions of IoT devices fast enough. Sending everything to a far data center costs bandwidth and adds delay (latency).
- **Edge** and **fog** computing move processing closer to where data is created.

### Edge computing
- **Definition:** a distributed model where data is processed **close to where it is created** (sensors, devices, local gateways), not only in a far-away cloud. A computer connected to the device network processes data and sends only what is needed to the cloud.
- **Key points:** less data travels to distant data centers; handles big IoT data; local processing = speed and less cloud dependence; real-time decisions.
- **Need for an edge server (written question):**
  - **Low latency:** decisions in milliseconds, e.g. self-driving cars.
  - **Save bandwidth:** less data sent to the cloud, so lower cost.
  - **Privacy and security:** sensitive data stays local.
  - **Works when internet is weak or down** (offline capability, operational continuity).
  - **Less dependence on the cloud** and a central data center.
- **How it works (steps):**
  1. A sensor or device creates data.
  2. A nearby edge device/server/gateway receives it.
  3. It processes and decides locally (for example, brake now).
  4. Only summaries or important data go to the cloud for storage, analysis and model training.
- **Uses:** autonomous vehicles, fleet management, healthcare wearables, smart cities, online and cloud gaming (less lag), enterprise security (cameras, anomaly detection), IoT.

### Advantages and disadvantages of edge computing
| Advantages | Disadvantages |
|---|---|
| Faster response and low latency | Hard to deploy and manage many devices |
| Lower bandwidth cost | Limited CPU, storage and bandwidth on devices |
| Better privacy and compliance (data stays local) | Still needs some connectivity for sync and updates |
| Reliable with intermittent connection | More attack surface, cyberattacks and physical tampering |

### Fog computing
- **Fog** is an **extension of cloud computing**: an **extra layer between edge devices and the cloud**. Fog nodes collect data from many edge devices, **filter and aggregate** it, send only the important part to the cloud and drop the rest.
- Fog nodes: routers, switches, gateways, local servers, base stations, ISP points of presence.
- Result: regional analytics, lower cloud load, lower latency than going all the way to the cloud.

### Edge vs fog (exam table)
| Aspect | Edge | Fog |
|---|---|---|
| Location | On or next to the device (sensor, camera, on-device gateway) | Between edge and cloud (local gateway, ISP point, base station) |
| Distance from cloud | Farthest from cloud | Closer to cloud |
| Number of endpoints | Billions of devices | Fewer, geographically spread nodes |
| Processing power | Small per node (low CPU/RAM) | Stronger per node |
| Bandwidth to cloud | Lowest | Medium |
| Privacy | Highest | Medium |
| Cost | High per-device management | Lower via central aggregation |
| Scalability | Limited by device | More scalable aggregation layer |
| Main benefit | Instant local decisions | Filtering, regional analytics |
| Scope | Device level | Wider network |

### Edge vs cloud
- Cloud = big central data centers, high power, higher delay, good for storage and heavy analytics. Edge = local, low delay, small power. They **work together**; edge handles instant decisions, cloud handles big, slow jobs.

### Example
- Tesla-style self-driving car: sensors detect an obstacle. A delay could be dangerous (a cloud round trip is too slow), so processing happens on the car (edge). Fog nodes along the road can combine traffic data; the cloud stores history and trains models.
- Another: a factory with 1000 sensors. Edge gateways react to a machine fault at once; a fog node sums data for the plant; the cloud keeps monthly reports.

```mermaid
flowchart LR
  D["IoT Devices / Sensors"] --> E["Edge Device / Gateway"]
  E --> F["Fog Nodes (filter)"]
  F --> C["Cloud (store, analyse)"]
```
Data moves outward in steps. Each step is farther from the device but more powerful.

### Common exam traps & quick MCQ facts
- Edge = processing at or near the **data source**; fog = **middle layer** between edge and cloud.
- Edge has the **lowest latency** and **highest privacy**; fog is medium.
- Fog nodes **filter and aggregate** data before sending to the cloud.
- Edge is farthest from the cloud; fog is closer.
- Edge devices have limited CPU/RAM; fog nodes are stronger.
- Edge reduces bandwidth use and works offline.
- Edge computing disadvantages: complexity, limited power, security/tampering.
- Autonomous vehicle = classic edge computing example.
- Edge does not replace cloud; it complements it.
- Fog computing is described as "an extension of cloud computing".

### How to answer the previous questions
- **"What is the need of edge server?"** -> list 5 needs: low latency, bandwidth saving, privacy, offline operation, less cloud dependence; add the self-driving car example.
- **"Edge computing concept briefly" (Bangla)** -> 3-4 lines: definition, why (speed, bandwidth, privacy), how (device -> edge -> cloud), examples (IoT, vehicles, smart city), plus a pros/cons mini list.

*Source (GfG): Edge Computing; Difference Between Edge Computing and Fog Computing — https://www.geeksforgeeks.org/edge-computing/ ; https://www.geeksforgeeks.org/software-engineering/difference-between-edge-computing-and-fog-computing/. The factory example is not from GfG.*

**Previous Written questions:**
- **What is the need of edge server?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1455 (ET: BUET)]*
- **(গ) Edge Computing এর ধারণা সংক্ষেপে উপস্থাপন করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

## High Availability, Redundancy & Failover (0, 1)

### What is high availability (HA)?
- **High availability** means a system or service stays **up and reachable almost all the time** with minimal downtime, even when a part fails.
- It is built with **redundancy, load balancing and failover**.
- It is measured as **uptime %** (99%, 99.9%, 99.99%...). Goal: minimum downtime.
- **Why important:** less downtime and business continuity, resilience when components fail, meeting SLAs (avoid penalties), better user experience and trust, critical functions (hospitals, banks, emergency), supports disaster recovery.
- **Analogy:** a hospital keeps a **backup generator** so the lights stay on even if the main power fails.

### Key terms
| Term | Meaning |
|---|---|
| **Redundancy** | Extra copies of components (servers, disks, links, power) |
| **Failover** | Automatic switch from a failed component to a backup |
| **SPOF** | Single point of failure: one part whose failure stops everything |
| **Fault tolerance** | System keeps working during a fault |
| **Replication** | Keeping copies of data on several nodes |

### Key metrics
| Metric | Meaning | Example |
|---|---|---|
| **MTBF** | Mean Time Between Failures (higher is better) | 1000 hours, 5 failures -> 200 h |
| **MTTR** | Mean Time To Repair (lower is better) | 2 h to restore -> 2 h |
| MTTD | Mean time to detect a failure | |
| MTTF | Mean time to failure (non-repairable parts) | |
| **RTO / RPO** | Max downtime / max data loss allowed | |

- Formula: `Availability = MTBF / (MTBF + MTTR)` (not from GfG).
- **Worked example 1:** MTBF = 200 h, MTTR = 2 h -> Availability = 200 / 202 = 0.990 = **99.0 percent**.
- **Worked example 2:** MTBF = 1000 h, MTTR = 1 h -> 1000/1001 = **99.9 percent**; cutting MTTR to 6 minutes (0.1 h) gives 1000/1000.1 = **99.99 percent**. Lower repair time raises availability.
- Yearly downtime (not from GfG): 99% = about 3.65 days; 99.9% = about 8.8 hours; 99.99% = about 53 minutes; 99.999% = about 5 minutes.
- Two systems in parallel: `A = 1 - (1 - A1)(1 - A2)`. Two servers of 99% each give 1 - 0.01 x 0.01 = **99.99 percent** (not from GfG).

### Techniques to achieve HA
- **Redundancy** (extra servers, disks, links, power).
- **Load balancing** across servers.
- **Failover** (automatic detection and switch to backup).
- **Replication**, backup and disaster recovery.
- **Monitoring and alerts**; performance tuning; scalability.
- Spread across multiple servers, racks, data centers or regions to avoid a **single point of failure (SPOF)**.

### Redundancy architectures (GfG)
| Mode | Meaning | Example |
|---|---|---|
| Active-passive (hot-cold) | Primary works; backup idle until needed | Banking main + standby database |
| Warm standby (hot-warm) | Primary handles read/write; secondary handles reads and can take over partly | News site with read servers |
| Active-active (hot-hot) | All servers active, data kept in sync | Session management, CDNs |

### Active-passive vs active-active
| Aspect | Active-passive | Active-active |
|---|---|---|
| Servers | One active, others idle standby | All serve traffic |
| Failover | Needs activation time | Automatic re-routing |
| Resource use | Wasted standby | Efficient |
| Cost / complexity | Lower / simple | Higher / complex (data sync, load balancer) |
| Scaling | Limited | Horizontal scalability |
| Example | Bank core systems, ATM networks, e-commerce backup | CDNs (Cloudflare, Akamai), Amazon, eBay, Facebook |

- **Active-passive components:** primary server, standby server, **heartbeat** (health monitor), **data replication**.
- **Failover steps (active-passive):** failure detection by heartbeat -> automatic failover trigger -> traffic redirected -> standby becomes active -> recovery and data consistency.
- **Active-active components:** multiple active servers, **load balancer**, data synchronization, health monitoring.
- **Load-balancing strategies:** round-robin (in turn), least connections (fewest active), weighted round-robin (by capacity).
- **Choosing:** high availability need favours active-active; low budget or simple needs favour active-passive; also consider complexity, existing systems, regulation (GDPR, HIPAA, PCI DSS) and traffic pattern.

### Exam case: DNS must stay up if one server fails (BSCCPL question)
- The answer below applies GfG ideas; the mapping to the scenario is the writer's own (**not from GfG**).
- **Where VM/container technology helps (server level):**
  - Run **two or more DNS instances** as VMs or containers on **different physical servers**.
  - If one physical server fails, the other DNS instance still answers.
  - VMs can be **live-migrated or restarted** on another host; containers restart quickly with an orchestrator.
  - Snapshots and images give fast rebuild; the same image deploys the same DNS config.
- **Where network redundancy is required (network level):**
  - Virtualization cannot help if the **network path** fails. Use **redundant switches, routers, links, power feeds** and a second upstream/cable path.
  - Use a **load balancer or anycast / secondary DNS IPs** so clients can reach a healthy instance.
  - Place servers in **different racks or sites**.
- **Summary:** VM/container = protects against **server** failure. Network redundancy = protects against **link/device** failure. You need both.

```mermaid
flowchart TD
  C["Clients"] --> LB["Load Balancer / Anycast"]
  LB --> S1["DNS on Server 1"]
  LB --> S2["DNS on Server 2"]
  S1 --> N1["Network path A"]
  S2 --> N2["Network path B"]
```
Two DNS instances on two servers and two network paths mean one failure does not stop the service.

### Common exam traps & quick MCQ facts
- HA = minimal downtime through **redundancy + load balancing + failover**.
- MTBF higher = better; MTTR lower = better.
- Availability = MTBF / (MTBF + MTTR).
- More "nines" = less downtime (99.99 percent is about 53 min/year).
- Active-passive wastes standby resources but is simple; active-active is efficient but complex.
- Heartbeat = health check that triggers failover.
- SPOF is the enemy of HA; remove it with redundancy.
- HA is not the same as disaster recovery: HA keeps running through a local fault; DR restores service after a major disaster.
- Scaling alone does not give HA.
- VMs/containers protect from server failure, not from network failure.

### How to answer the previous questions
- **"Design DNS to stay available if a server fails; where VM/container helps and where network redundancy needed"** -> two DNS instances on two physical servers (VM/container, live migration/restart), then redundant links, switches, power, load balancer or anycast; conclude you need both layers. Draw the diagram above.

*Source (GfG): High Availability in System Design; Active-Passive & Active-Active Architecture — https://www.geeksforgeeks.org/system-design/what-is-high-availability-in-system-design/ ; https://www.geeksforgeeks.org/system-design/active-passive-active-active-architecture-for-high-availability-system/. The availability formula, worked examples, downtime table, parallel-availability formula and DNS case answer are not from GfG.*

**Previous Written questions:**
- **High-Availability Design: [BSCCPL AME 21-08-2026 (BUET)] A submarine cable operator wants to ensure that a DNS service remains available even if one physical server fails. where VM/container technology helps and where network redundancy is required.**

## Cloud Security, Audits & Compliance (0, 1)

### What is cloud security?
- Cloud security protects **resources, data, apps and services** accessed over the internet from threats and unauthorized access.
- **Security architecture** = the designed blueprint that secures your cloud space (data, apps, infrastructure).

### Shared responsibility model
- **Provider = security OF the cloud:** physical data center, hardware, network, hypervisor.
- **Customer = security IN the cloud:** access control, data encryption, configuration, firewalls, apps.
- GfG example: if a data center is physically broken into, that is the provider's fault. If a hacker reads a database that was left without a password, that is the customer's fault.

| Model | Provider secures | Customer secures |
|---|---|---|
| IaaS | Hardware, data center, network, servers | OS, apps, data, firewalls, access controls |
| PaaS | Servers, OS, runtime, middleware | App config, data access, API security |
| SaaS | Almost everything in the back end | Secure login, user access, password policy |

### Security and deployment models
| Model | Security profile |
|---|---|
| Public | Multi-tenant; cheap; depends on provider isolation |
| Private | Single-tenant; highest security and control |
| Hybrid | Needs encrypted tunnels between environments |
| Community | Shared by similar organizations with aligned compliance needs |

### Four types of security controls
| Control | Purpose | Examples |
|---|---|---|
| Deterrent | Discourage attackers | Warning banners, visible policies, visible MFA |
| Preventive | Stop attacks before they happen | IAM, least privilege, firewalls, encryption |
| Detective | Find incidents quickly | IDS, log monitoring, SIEM, CloudTrail, AI threat detection |
| Corrective | Limit damage and recover | Backups, DR plans, automated patching |

### Core components of cloud security architecture
- **IAM:** MFA, RBAC, least privilege.
- **Data protection:** encryption at rest (AES-256), in transit (TLS), **DLP** (data loss prevention).
- **Network security:** firewalls, IDS, VPN, zero trust.
- **Threat detection and incident response:** SIEM, automated alerts.
- **Compliance and governance:** audits against ISO 27001, GDPR, HIPAA, PCI DSS.
- **Principles:** defense in depth, least privilege, data-centric security, resilience and redundancy, and the **CIA triad** (Confidentiality, Integrity, Availability).

### Building cloud security (5 steps)
1. **Risk assessment** (unencrypted data, weak credentials).
2. **Choose the provider** (AWS flexible IAM; Azure Microsoft integration; Google AI threat detection).
3. **Layer defenses** (access, encryption, network, monitoring).
4. **Monitor and prepare** (SIEM, incident response plan).
5. **Automate compliance** with **CSPM** tools (Prisma Cloud, AWS Config).
- Also plan: **data classification**, **zero trust** (authenticate every request), **continuous compliance**.

### How assessments and audit reports help (the exam question)
- (The direct answer is built from GfG's compliance and vulnerability ideas; GfG has no page on "audit reports" itself.)
- **Vulnerability assessment** scans systems (servers, cloud, web apps) to find **weak points**, **misconfigurations, insecure APIs, missing patches** before attackers do. Tools: Nessus, OpenVAS, Qualys.
- **Security audit** is a full check of settings, access rights, logs and policies. It highlights **weak points and high-risk behaviour**.
- **Compliance audit** checks the cloud against standards like **ISO 27001, GDPR, HIPAA, PCI DSS**.
- **Audit reports** list findings, risk level and fixes. They:
  1. Show which vulnerabilities exist and how serious they are.
  2. Give a **fix-priority list** for the team.
  3. Give **evidence for regulators** and customers (audit trail).
  4. Track improvement over time.
  5. Support **continuous compliance** with **CSPM tools** that scan automatically.
- Result: fewer breaches, better **security posture**, less legal risk, more customer trust.

### Compliance frameworks
| Standard | Area |
|---|---|
| GDPR | Data privacy (EU) |
| HIPAA | Healthcare data (US) |
| PCI DSS | Payment cards |
| ISO 27001 | Information security management |

### Top cloud threats and defenses (GfG top 5)
| Threat | Defense |
|---|---|
| Misconfigured settings (public S3 bucket or database) | CSPM tools |
| Phishing and account hijacking | MFA, security training |
| Insecure APIs | API gateway, rate limiting, audits |
| Insider threats | RBAC, activity logging, alerts |
| Ransomware | Offline backups, patching, EDR |
- Others: DoS attacks, data loss, shared-resource risk. See also the "Cloud Security Threats & Privacy Risks" topic.

```mermaid
flowchart LR
  A["Vulnerability scan"] --> B["Audit and assessment report"]
  B --> C["Fix priority list"]
  C --> D["Remediation"]
  D --> E["Compliance evidence"]
  E --> A
```
Assess, report, fix, prove compliance, then repeat. This loop keeps the cloud secure.

### Why cloud security architecture matters
- Fewer data breaches and less malware risk; compliance with laws; customer trust and reputation.

### Common exam traps & quick MCQ facts
- Provider = security OF the cloud; customer = security IN the cloud.
- In **IaaS** the customer secures the OS; in **SaaS** mostly only users and passwords.
- Four controls: **deterrent, preventive, detective, corrective**.
- IAM = who can access what (MFA, RBAC, least privilege).
- CIA = Confidentiality, Integrity, Availability.
- AES-256 for data at rest; TLS for data in transit.
- CSPM = Cloud Security Posture Management (finds misconfigurations).
- SIEM = collects and analyses logs (detective).
- Standards: GDPR (privacy), HIPAA (health), PCI DSS (cards), ISO 27001 (ISMS).
- Zero trust = never trust, always verify.
- Misconfiguration is a top cause of cloud breaches.

### How to answer the previous questions
- **"How do assessment and audit reports help detect vulnerabilities and ensure compliance with cloud security posture?"** -> define vulnerability assessment and audit; show how they find weak points; reports give a priority list, regulator evidence, tracking and continuous compliance with CSPM; finish with the loop diagram and benefits.

*Source (GfG): Cloud Computing Security; Cloud Security Architecture; Security Issues in Cloud Computing — https://www.geeksforgeeks.org/software-engineering/cloud-computing-security/ ; https://www.geeksforgeeks.org/devops/cloud-security-architecture/ ; https://www.geeksforgeeks.org/cloud-computing/security-issues-in-cloud-computing/. The step-by-step "how audit reports help" answer is not directly from GfG.*

**Previous Written questions:**
- **How do assessment and audit reports help detect vulnerabilities and ensure compliance to cloud security posture?** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1431 (ET: BUET)]*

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

## Kubernetes & Container Orchestration (0, 0)

**Why it may come in exams:** The chapter already asks about Docker and containers. The next standard question is "how do you manage many containers?" - Kubernetes.

### The problem before Kubernetes
- Docker made deployment easy by packing apps in containers. But at scale (hundreds or thousands of containers) manual work breaks down:
  - hard to run and track so many containers,
  - hard to stay consistent across several clouds,
  - hard to control access, resources and security,
  - hard to update without downtime.
- **Container orchestration** = automating deployment, scaling, networking and repair of many containers. Kubernetes is the most popular orchestrator.

### What is Kubernetes (K8s)?
- Open-source platform that **automates deployment, scaling and management of containerized apps**. Made by Google, released 2014, given to CNCF (Cloud Native Computing Foundation) in 2015. Name means "helmsman" (Greek). "K8s" = K + 8 letters + s.
- **Analogy:** an orchestra conductor; each container is a musician. Or a port manager who decides which crane (node) lifts which box (container).

### Key features
1. **Automated scheduling** - places containers on the best node.
2. **Self-healing** - restarts or reschedules failed containers.
3. **Rollouts and rollbacks** - update step by step and revert if something breaks.
4. **Scaling and load balancing** - horizontal scaling with traffic spread.
5. **Resource optimization** - monitors and uses resources efficiently.
- Also: service discovery, secret and config management, storage orchestration.

### Monolithic vs microservices (why K8s fits)
| Aspect | Monolithic | Microservices |
|---|---|---|
| Structure | One unified codebase | Many small independent services |
| Scaling | Copy the whole app | Scale only the busy service |
| Deployment | All-or-nothing | Per service |
| Resilience | One failure can break all | Failures usually isolated |
| Tech stack | One language | Different per service |
| Complexity | Simple at first | More setup |

### Core terms
| Term | Meaning |
|---|---|
| **Pod** | Smallest deployable unit; one or more containers sharing network and storage |
| **Node** | Machine (physical/virtual) that runs pods |
| **Cluster** | Group of nodes: control plane (master) + workers |
| **Deployment** | Manages a set of pods with declarative updates (you state the desired state) |
| **ReplicaSet** | Keeps the right number of identical pods running |
| **Service** | Stable network address for pods (pods come and go) |
| **Ingress** | HTTP/HTTPS access from outside; reverse proxy |
| **ConfigMap** | Settings stored apart from code |
| **Secret** | Sensitive data: passwords, API keys, tokens |
| **Persistent Volume (PV)** | Storage that survives pod restarts |
| **Kubelet** | Agent on each worker node making sure pods run as specified |
| **Kube-proxy** | Handles networking rules and pod-to-pod communication |

### Architecture (client-server)
- **Control plane (master node):**
  - **kube-API server:** entry point; `kubectl` talks to it; validates and forwards requests. Nothing reaches the cluster except through it.
  - **kube-scheduler:** picks the best worker node for a new pod (resources, policies, constraints).
  - **kube-controller-manager:** keeps the desired state (node controller watches node health; replication controller keeps pod count).
  - **etcd:** consistent, highly available **key-value store** holding the whole cluster state. If it is not in etcd, it does not exist in Kubernetes.
- **Worker node:**
  - **Container runtime:** runs containers (containerd, CRI-O).
  - **kubelet:** follows PodSpecs from the control plane, reports health.
  - **kube-proxy:** network rules, service discovery, load balancing.
- **Add-ons:** CoreDNS (DNS), Calico (network policy), KubeVirt (VMs).

### How a deployment works (step by step)
1. You write a manifest (desired state: "run 3 copies of my app") and run `kubectl apply`.
2. The **API server** stores it in **etcd**.
3. The **controller manager** sees 0 pods but 3 wanted, so it creates pod objects.
4. The **scheduler** assigns each pod to a node.
5. The **kubelet** on that node asks the runtime to start the containers.
6. If a pod crashes, the controller notices and makes a new one (self-healing).

Example manifest (concept; not from GfG):
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: nginx:latest
          ports:
            - containerPort: 80
```
- `replicas: 3` = the ReplicaSet keeps 3 identical pods. `image: nginx:latest` = the container image. Useful commands: `kubectl apply -f file.yaml`, `kubectl get pods`, `kubectl scale deployment web --replicas=5`.

### Docker vs Kubernetes
| Docker | Kubernetes |
|---|---|
| Builds and runs containers on one host | Orchestrates many containers across many machines |
| Docker Swarm is its own simple orchestrator | Does scaling, self-healing, rolling updates |
They work together: Docker (or another runtime) runs containers; Kubernetes manages them.

### Advantages and disadvantages
| Good | Bad |
|---|---|
| Auto scaling and self-healing | Steep learning curve, complex setup |
| Works on any cloud or on-premise (portable) | Needs skilled staff and monitoring |
| Rolling updates and rollbacks | Overkill for a tiny app |
| Efficient resource use | Security needs careful configuration |

```mermaid
flowchart TD
  U["kubectl / User"] --> API["API Server"]
  API --> S["Scheduler"]
  API --> CM["Controller Manager"]
  API --> E["etcd"]
  API --> N["Worker Node: kubelet + pods"]
```
The control plane decides; worker nodes run the pods.

### Common exam traps & quick MCQ facts
- Kubernetes = container **orchestration**; Docker = container **platform**.
- Created by **Google**; now under **CNCF**.
- Smallest unit = **Pod** (not container).
- **etcd** stores cluster state; **API server** is the gateway.
- Scheduler picks the node; kubelet runs pods on the node; kube-proxy handles networking.
- Deployment -> ReplicaSet -> Pods.
- Service gives a stable address; Ingress gives outside HTTP/HTTPS access.
- ConfigMap = settings; Secret = sensitive data; PV = lasting storage.
- Control plane = master; workers run applications.
- Self-healing = auto restart of failed containers.

### How to answer likely questions
- **"What is Kubernetes? Why needed?"** -> definition, the many-containers problem, 5 key features.
- **"Explain Kubernetes architecture"** -> control plane (API server, scheduler, controller manager, etcd) + worker (runtime, kubelet, kube-proxy); draw the diagram.
- **"Docker vs Kubernetes" / "VM vs container follow-up"** -> Docker runs containers; Kubernetes manages them at scale.
- **"Define Pod, Node, Cluster, Service"** -> use the terms table.

*Source (GfG): Introduction to Kubernetes (K8s); Kubernetes – Architecture — https://www.geeksforgeeks.org/devops/introduction-to-kubernetes-k8s/ ; https://www.geeksforgeeks.org/devops/kubernetes-architecture/. The YAML example, commands and analogies are not from GfG.*

## Serverless Computing & FaaS (0, 0)

**Why it may come in exams:** Service models (IaaS/PaaS/SaaS) are asked often; the modern fourth model, FaaS/serverless, is a common follow-up.

### Definition
- Serverless is an execution model where you **write and run code without managing servers**. Servers still exist, but the cloud provider handles provisioning, scaling, patching and the whole infrastructure.
- It is **event-driven**: code runs only when something (an event) triggers it. No cost while idle.
- **FaaS (Function as a Service):** code is split into small single-purpose **functions** that run when an **event** happens (API request, database change, file upload, timer). You pay **per execution**.
- Examples: **AWS Lambda**, Azure Functions, Google Cloud Functions.
- **Analogy:** a taxi instead of owning a car. You pay only for the ride (execution), not for parking and servicing (servers).

### Key features
- **No server management** - no provisioning or scaling work.
- **Event-driven architecture** - triggered, not always running.
- **Automatic scaling** - provisions and removes resources with demand, even down to zero when idle.
- **Pay-per-use** - billed by actual consumption (execution time and requests).
- **Rapid development** - focus on code only.

### How FaaS works (step by step)
1. You write a small function and upload it (for example "resize image").
2. You attach a **trigger** (file uploaded to S3, HTTP request through API Gateway, schedule).
3. When the event happens, the provider starts a short-lived **container** with your function.
4. The function runs, reads/writes data in outside storage, returns the result.
5. The container stops. You pay only for the milliseconds used.

### FaaS is stateless
- Functions run in **ephemeral (temporary) containers**, so a new run cannot see state from a previous run.
- Save data in outside services: Amazon S3, DynamoDB, databases.

Example (Python, concept; not from GfG):
```python
def lambda_handler(event, context):
    name = event.get("name", "world")
    return {"statusCode": 200, "body": "Hello " + name}
```
- `event` = the trigger data; `context` = runtime info; the returned dictionary is the HTTP response. Calling it with `{"name":"Rahim"}` gives `Hello Rahim`.

### Serverless vs traditional
| Element | Traditional | Serverless |
|---|---|---|
| Servers | You manage | Provider manages |
| Price | Fixed / always-on | Pay per use |
| Design | Always running | Event-driven |
| Scaling | Manual or configured | Automatic |
| Control | Full | Limited |
| Idle cost | You pay | Zero |

### FaaS vs PaaS
| PaaS | FaaS |
|---|---|
| App runs continuously on provided platform | Code starts and stops per request/event |
| Scaling depends on platform setup | Scales per individual request |
| Billed for running time | Billed per execution |

### Where serverless sits in the service models
| Model | You manage |
|---|---|
| IaaS | OS, runtime, app, data |
| PaaS | App and data |
| FaaS / serverless | Only function code |
| SaaS | Nothing (use the software) |

### Advantages
- Lower operating cost (pay only when running), faster development, automatic horizontal scaling, simpler deployment.

### Disadvantages
- **Cold start** delay (first call after idle time; the platform must create an environment, load code and start the runtime). Reduce with provisioned concurrency (AWS) or lighter runtimes (Node.js, Python).
- Limited control over infrastructure.
- **Timeouts**: not for long-running jobs.
- **Vendor lock-in**.
- Shared infrastructure: neighbours may affect performance.

### AWS serverless services (GfG)
| Category | Services |
|---|---|
| Compute | Lambda, Lambda@Edge, Fargate (containers) |
| Storage | S3 (object), EFS (file) |
| Data | DynamoDB (NoSQL), Aurora Serverless, RDS Proxy |
| Integration | API Gateway, SNS (pub/sub), SQS (queue), AppSync, EventBridge |
| Orchestration | Step Functions |
| Analytics | Kinesis (streaming), Athena (queries) |
- Lambda free tier example: 1 million requests per month (may change) (verify; from a GfG search summary only).

### Use cases
- Image/video processing on upload, REST APIs behind API Gateway, scheduled jobs, chat bots, IoT event handling, data pipelines.

```mermaid
flowchart LR
  EV["Event: upload / request"] --> F["Function (Lambda)"]
  F --> DB["DynamoDB / S3"]
  F --> R["Response"]
```
An event triggers a short function. It saves data outside and finishes.

### Common exam traps & quick MCQ facts
- Serverless does **not** mean no servers; the provider manages them.
- FaaS = Function as a Service = event-triggered functions, pay per execution.
- FaaS is **stateless**; use external storage.
- AWS Lambda = FaaS; Elastic Beanstalk = PaaS; EC2 = IaaS.
- Biggest drawbacks: **cold start**, vendor lock-in, timeouts, limited control.
- Idle serverless apps cost nothing.
- Fargate runs containers without managing servers (serverless containers).
- Lambda@Edge runs code for CloudFront events.
- DynamoDB is NoSQL; Aurora Serverless scales automatically.
- Serverless scales automatically, even to zero.

### How to answer likely questions
- **"What is serverless / FaaS? Examples"** -> definition, event-driven, pay per execution, Lambda/Azure Functions/Google Cloud Functions.
- **"Serverless vs traditional" or "FaaS vs PaaS"** -> use the tables.
- **"Advantages and limitations"** -> 4 advantages, 5 limitations above.
- **"Service models of cloud"** -> include FaaS as the fourth model after IaaS, PaaS, SaaS.

*Source (GfG): Serverless Computing and FaaS Model; Introduction to Cloud Computing; What is Serverless Computing — https://www.geeksforgeeks.org/cloud-computing/serverless-computing-and-faas-model-the-next-stage-in-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/ ; https://www.geeksforgeeks.org/blogs/what-is-serverless-computing/. Lambda free-tier figure came from a GfG search summary only. The Python example and analogy are not from GfG.*

## Load Balancing in Cloud Computing (0, 0)

**Why it may come in exams:** Scalability, high availability and horizontal scaling questions all need a load balancer. Bank and BUET papers ask about it in system-design style questions.

### What is load balancing?
- Cloud load balancing = distributing workloads and traffic **across many resources (servers, VMs or containers)** so that no single one is overloaded.
- Goal: better performance, **high availability** and scalability.
- **Analogy:** a supermarket manager who sends each new customer to the shortest checkout queue.
- Needed for **horizontal scaling**; usually not needed for vertical scaling.

### The server overload problem
- Internet traffic keeps growing. Two fixes:
  - **Vertical scaling:** buy a stronger server. Costly and has a limit.
  - **Horizontal scaling:** add more servers and share traffic. Cheaper and scalable, **but needs a load balancer**.

### How a load balancer works (step by step)
1. **Listener:** receives traffic on a port and protocol (HTTP, HTTPS, TCP, UDP).
2. **Health check:** it keeps checking which servers are alive.
3. **Target selection:** chooses a healthy server using an algorithm (round robin, least connections, IP hash).
4. **Forward:** sends the request to that server.
5. **Response:** the server replies; the balancer returns it to the client.
- If a server dies, the balancer stops sending traffic to it. This gives fault tolerance.

### Levels
| Level | What it does |
|---|---|
| **Network (Layer 4)** | Balances at transport level (IP + port, TCP/UDP), very fast |
| **Application (Layer 7)** | Looks at content (URL, headers, cookies) and routes accordingly |
| **Database load balancing** | Spreads queries over database servers |

### Types
| Type | Notes |
|---|---|
| Software-based | Runs on normal hardware/OS; flexible and configurable (HAProxy, Nginx) |
| Hardware-based | Dedicated boxes with ASICs; faster packet forwarding, good for transport-level |
| Static algorithms | Fixed rules, do not look at live load |
| Dynamic algorithms | Decide using current server load |

### Common algorithms
| Algorithm | Idea | Best when |
|---|---|---|
| Round robin | Send requests to servers in circular order | Servers are equal and requests similar |
| Weighted round robin | Stronger servers get more requests (weight) | Servers have different capacity |
| Least connections | Send to server with fewest active connections | Requests vary in length |
| Source IP hash | Hash of client IP picks the server, so same client -> same server | Need sticky sessions |

**Worked example (3 servers, 6 requests):**
- **Round robin:** R1->S1, R2->S2, R3->S3, R4->S1, R5->S2, R6->S3. Each gets 2.
- **Weighted round robin** with weights S1=3, S2=2, S3=1 over 6 requests: S1 gets 3, S2 gets 2, S3 gets 1.
- **Least connections:** if S1 has 5 active connections, S2 has 2, S3 has 4, the next request goes to **S2**.
- **IP hash:** if hash(IP) mod 3 = 1, that client always goes to the server at index 1. (These small examples are not from GfG.)

### Load balancing techniques (GfG)
- **Direct routing (request dispatching):** load balancer and real servers share a virtual IP; packets are routed directly.
- **Dispatcher-based cluster:** a smart dispatcher checks server availability, workload and capability and presents the cluster as one virtual service.
- **Linux Virtual Server (LVS):** open-source, uses IPVS for Layer-4 switching to build scalable services.

### AWS Elastic Load Balancing (ELB) types
| Type | Layer | Protocols | Use |
|---|---|---|---|
| **Application (ALB)** | 7 | HTTP, HTTPS, WebSocket | Path/host/header routing, microservices, containers |
| **Network (NLB)** | 4 | TCP, TLS, UDP | Millions of requests per second, ultra-low latency, static IP, gaming/streaming |
| **Gateway (GLB)** | 3 | GRE | Firewalls, IDS/IPS, deep packet inspection appliances |
| **Classic (CLB)** | 4 (and basic 7) | TCP, HTTP, HTTPS | Older, simple use |
- Example (ALB): route `/static/*` to a front-end target group and `/api/*` to a back-end target group.
- Benefits: avoid overload, high availability and fault tolerance, send traffic only to healthy targets, spread across **Availability Zones**, remove single points of failure.

### Advantages / disadvantages
| Advantages | Disadvantages |
|---|---|
| Better performance (load reduced per server) | Planning and setup complexity in large systems |
| High availability (no single point of failure) | Extra cost for special hardware/software |
| Dynamic scaling for spikes | Load balancer itself can be a bottleneck or single point of failure if misconfigured |
| Efficient resource use | Security risks if wrongly set up |

- **Fixing the load balancer's own SPOF:** run two load balancers (active-passive or active-active) or use a cloud-managed one.

```mermaid
flowchart TD
  C["Clients"] --> LB["Load Balancer"]
  LB --> S1["Server 1"]
  LB --> S2["Server 2"]
  LB --> S3["Server 3"]
```
The load balancer picks a healthy server for each request.

### Common exam traps & quick MCQ facts
- Load balancer = shares traffic over many servers; key for horizontal scaling and HA.
- Layer 4 = transport (IP/port); Layer 7 = application (URL/content).
- Round robin = circular order; least connections = fewest active; IP hash = same client same server (sticky).
- Weighted algorithms are for servers of unequal power.
- AWS: ALB (Layer 7), NLB (Layer 4), GLB (Layer 3), CLB (old).
- Health checks remove failed servers automatically.
- The load balancer can become a single point of failure.
- Hardware balancers are faster; software balancers are flexible.
- Sticky session = a client stays on one server.
- Active-active designs need a load balancer.

### How to answer likely questions
- **"What is load balancing? Why needed?"** -> definition, overload problem, horizontal scaling, benefits.
- **"Explain load balancing algorithms"** -> table + the 6-request example.
- **"Scalability / HA design question"** -> mention a load balancer in front of several servers with health checks.
- **"Layer 4 vs Layer 7"** -> transport-level speed vs content-aware routing.

*Source (GfG): Load Balancing in Cloud Computing; Active-Passive & Active-Active Architecture; AWS Load Balancer Types; Load Balancing Algorithms — https://www.geeksforgeeks.org/load-balancing-in-cloud-computing/ ; https://www.geeksforgeeks.org/system-design/active-passive-active-active-architecture-for-high-availability-system/ ; https://www.geeksforgeeks.org/cloud-computing/what-are-aws-load-balancer-types/. The worked examples and analogy are not from GfG.*

## Major Cloud Providers: AWS, Azure & Google Cloud (0, 0)

**Why it may come in exams:** Existing MCQs ask "Microsoft cloud platform?" and "iAWSManager". Provider names and their services are easy MCQ material.

### Why providers matter
- Cloud lets you get resources in **5-10 minutes** instead of the old **30-40 days** needed to buy and set up hardware (GfG). The three biggest providers are **AWS, Microsoft Azure and Google Cloud Platform (GCP)**.
- Others: Alibaba Cloud, Oracle Cloud, IBM Cloud, Salesforce (SaaS).

### Big three at a glance
| Aspect | AWS | Microsoft Azure | Google Cloud (GCP) |
|---|---|---|---|
| Owner | Amazon | Microsoft | Google |
| Launched | 2006 | 2010 | 2008 |
| Object storage | S3 | Blob storage | Cloud Storage |
| Block storage | EBS | Page blobs (managed disks) | Persistent Disk |
| Monitoring | CloudWatch | Application Insights | Stackdriver |
| DNS | Route 53 | Traffic Manager | Cloud DNS |
| DDoS protection | AWS Shield | Azure DDoS Protection | Cloud Armor |
| Automation | AWS OpsWorks | Azure Automation | Compute Engine management |
| Security center | AWS Security Hub | Azure Security Centre | Cloud Security Command Centre |
| Market share (GfG, older) | ~33% | ~22% | ~9% |
| Global regions (GfG, older) | 26 | 60+ | 22 (61 zones) |

- The market share and region numbers change every year (as of the GfG page; as of 2026 verify). The GfG table has some wording slips for Azure storage and DDoS names; rely on the main names above.

### Key services by category
| Category | AWS | Azure | GCP |
|---|---|---|---|
| Virtual machines (IaaS) | EC2 | Azure Virtual Machines | Compute Engine |
| PaaS / app hosting | Elastic Beanstalk | App Service | App Engine |
| Serverless (FaaS) | Lambda | Azure Functions | Cloud Functions |
| Containers | ECS, EKS, Fargate | AKS, Container service | GKE (Kubernetes) |
| Object storage | S3 | Blob Storage | Cloud Storage |
| Relational DB | RDS, Aurora | Azure SQL Database | Cloud SQL |
| NoSQL | DynamoDB | Cosmos DB | Bigtable |
| Data warehouse | Redshift | Synapse | BigQuery |
| Virtual network | VPC | Virtual Network | VPC |
| Hybrid | Outposts | Azure Stack / Arc | Anthos |
(Compute, storage and DB rows come from GfG; the Redshift/Synapse/ECS/EKS/AKS/GKE entries are standard names not taken from the fetched pages (verify).)

### Strengths
- **AWS:** biggest ecosystem, 200+ services, flexible and scalable, pay-as-you-go, reserved instances and savings plans; leader in innovation and market share.
- **Azure:** best **hybrid** and Windows/Microsoft integration (Active Directory, Office 365), strong built-in security, 200+ services.
- **GCP:** data analytics, **AI/ML**, big data, Kubernetes (created by Google), per-second billing, sustained-use and committed-use discounts.

### Weak points
- **AWS:** complex because of so many services, some services costly, customer service quality can vary.
- **Azure:** often more expensive, depends on Microsoft ecosystem, Linux support seen as weaker than Windows (GfG view).
- **GCP:** pricing can be higher than alternatives, many services = complexity, dependency on Google ecosystem, smaller market share.

### Use cases (GfG)
- **AWS:** web app hosting, backup and recovery, load balancing across instances.
- **Azure:** website/web app hosting, building and deploying machine-learning models, blockchain apps.
- **GCP:** multiplayer gaming infrastructure, virtual desktops, big data processing and analysis.

### Pricing models
- All three: **pay-as-you-go** plus discounts for commitment.
- **AWS:** pricing calculator, reserved instances, savings plans.
- **Azure:** pricing calculator, reserved instances, **Azure Hybrid Benefit** (reuse existing Microsoft licenses).
- **GCP:** **per-second billing**, sustained-use discounts, committed-use discounts.

### Service examples by model
- **IaaS:** EC2, Azure VMs, Compute Engine. **PaaS:** Elastic Beanstalk, App Service, App Engine. **FaaS:** Lambda, Azure Functions, Cloud Functions. **Database:** RDS, Azure SQL, Cloud SQL. **SaaS (by these vendors):** Microsoft 365 / Office (Microsoft), Google Workspace (Google).

### How to choose a provider (11 criteria, GfG)
Service range, scalability, performance and reliability (uptime), security and compliance, cost, support and SLA, geographic presence, integration with existing systems, community and ecosystem, vendor lock-in, innovation roadmap.
- Quick rule: need widest choice -> AWS; Microsoft shop or hybrid -> Azure; AI/data analytics -> GCP.

### Mobile app fact (from the note's MCQ)
- **iAWSManager** is an iPhone app that controls AWS services (EC2, S3 and more) from the phone (**not from GfG**; question-bank fact).

```mermaid
flowchart LR
  P["Providers"] --> A["AWS: widest services"]
  P --> Z["Azure: hybrid + Microsoft"]
  P --> G["GCP: AI, data analytics"]
```
Each provider is strong in a different area. Match the provider to your need.

### Common exam traps & quick MCQ facts
- **Azure = Microsoft's** cloud platform. **GCP = Google's**. **AWS = Amazon's**.
- AWS launched **2006**, GCP **2008**, Azure **2010**.
- AWS is the **market leader** (about 33 percent in GfG's older figure).
- S3 = object storage; EC2 = virtual servers; EBS = block storage; Route 53 = DNS; CloudWatch = monitoring; Lambda = FaaS.
- Azure's strength = hybrid + Microsoft integration.
- GCP's strength = AI/ML, analytics; BigQuery = data warehouse.
- Elastic Beanstalk (AWS), App Service (Azure), App Engine (Google) = PaaS.
- Per-second billing is a GCP highlight; Azure Hybrid Benefit is an Azure highlight.
- Dropbox, Salesforce, Google Docs are SaaS products, not the "big three" IaaS providers.
- Region/market-share numbers change; do not memorize them as fixed (verify).

### How to answer likely questions
- **"Which is Microsoft's cloud platform?"** -> Azure.
- **"Name three cloud providers and a service of each"** -> AWS (EC2/S3), Azure (VMs/Blob), Google Cloud (Compute Engine/BigQuery).
- **"Compare AWS, Azure and GCP"** -> use the at-a-glance table and the strengths list.
- **"Which services can iAWSManager control?"** -> AWS services such as EC2 and S3.

*Source (GfG): AWS vs Google Cloud Platform vs Azure; Introduction to Cloud Computing; search summary of AWS/Azure/GCP service comparisons — https://www.geeksforgeeks.org/devops/aws-vs-google-cloud-platform-vs-azure/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/ ; https://www.geeksforgeeks.org/blogs/aws-vs-azure/. Some service names in the category table and the iAWSManager fact are not from GfG (verify).*

## Backup, Disaster Recovery, RPO & RTO (0, 0)

**Why it may come in exams:** The chapter already has a colocation-for-disaster-recovery MCQ and HA/failover questions. RPO/RTO and backup types are a standard next question.

### Backup vs disaster recovery
| Point | Backup | Disaster recovery (DR) |
|---|---|---|
| What | A **copy of data** | A **plan, process and tools** to restore systems, apps and data |
| Goal | Get lost data back | Get the whole service running again |
| Scope | Files, databases | Servers, network, apps, people, procedures |
- **Disaster causes:** regional outages, cyberattacks and ransomware, hardware failure, human error, natural disasters, power or network failure.
- **BDR** = Backup and Disaster Recovery together; cloud BDR is automated.
- **3-2-1 rule:** **3** copies of data, on **2** different media, **1** copy off-site (in another location or cloud region).
- **Analogy:** backup = photocopy of your certificates; DR = the plan for getting a new house ready after a fire.

### RPO and RTO
| Term | Meaning | Example |
|---|---|---|
| **RPO** (Recovery Point Objective) | Max data you can lose, measured in time | RPO 4 h -> back up at least every 4 hours |
| **RTO** (Recovery Time Objective) | Max downtime allowed | RTO 1 h -> restore within 60 minutes |
- A smaller RTO/RPO needs more frequent replication and standby systems, so it **costs more**.
- Memory trick: **RPO = Point (how far back, data)**; **RTO = Time (how long to recover)**.

**Worked example 1:** A bank takes backups every night at 12:00 am. A crash happens at 6:00 pm. Data since 12:00 am (18 hours) is lost, so the real RPO is 18 h worst case 24 h. To get an RPO of 1 hour you must back up or replicate at least hourly.
**Worked example 2:** Servers fail at 10:00. Service is back at 13:30. Downtime = 3.5 h. If the RTO target was 2 h, the target is **missed**. (Examples not from GfG.)

### Backup types
| Type | What is copied | Backup speed | Restore speed |
|---|---|---|---|
| **Full** | Everything | Slowest | Fastest |
| **Incremental** | Changes since the **last backup** (any type) | Fastest, smallest | Slowest (needs full + all increments) |
| **Differential** | Changes since the last **full** backup | Medium | Medium (needs full + latest differential) |

**Worked example (not from GfG):** Full on Sunday. Monday changes 2 GB, Tuesday 3 GB, Wednesday 1 GB.
- Incremental sizes: Mon 2, Tue 3, Wed 1 GB. To restore Wednesday: full + Mon + Tue + Wed.
- Differential sizes: Mon 2, Tue 5, Wed 6 GB. To restore Wednesday: full + Wed differential only.

### Implementation roadmap (3 phases)
1. **Strategy and identification:** classify data in tiers (Tier 1 mission critical, Tier 2 essential, Tier 3 non-essential); choose backup types.
2. **Execution and security:** **golden copy rule** - encrypt (AES-256 at rest, TLS/SSL in transit); **immutable backups** with Object Lock to stop tampering and ransomware.
3. **Testing and maintenance:** restoration drills in a sandbox; manage configuration drift (update backup agents as infrastructure changes).

### Process flow in a cloud backup system
1. **Deduplication** - remove duplicate blocks (save storage).
2. **Compression** - shrink size (save bandwidth).
3. **Validation (checksum)** - detect corruption during transfer.
4. **Failover** - switch to the backup system when the primary fails.
5. **Failback** - return to the primary after it recovers.

### Four DR strategies (GfG/AWS)
| Strategy | How it works | RTO | RPO | Cost | Best for |
|---|---|---|---|---|---|
| **Backup and restore** | Copies stored; rebuild new infrastructure after failure | 12-24 h | ~24 h | Lowest | Non-critical, dev/test |
| **Pilot light** | Database replicated live; app servers are dormant images started at failover | 1-10 h | Seconds-minutes | Low-moderate | Business-critical, tolerates hours of downtime |
| **Warm standby** | Scaled-down full copy always running; scale up at failover | Under 1 h | Seconds-minutes | Moderate-high | Mission-critical |
| **Multi-site (active-active)** | Full production in 2+ regions at once | Near zero | Near zero | Highest | Global platforms, payments, streaming |
- Analogy: **pilot light** = the small flame in a gas heater that can light the whole burner quickly.

### AWS services for DR
| Service | Function |
|---|---|
| AWS Elastic Disaster Recovery | Continuous replication of servers for fast failover |
| AWS Backup | Central, scheduled, automated backups (S3, EBS, RDS, EFS, DynamoDB) |
| CloudFormation | Infrastructure-as-code; rebuild environments quickly |
| Route 53 | DNS health checks and failover to a healthy region |
| RDS | Replication across availability zones and regions |
| DynamoDB Global Tables | Multi-region multi-master NoSQL (near-zero RTO/RPO) |
| S3 and Glacier | Cross-region replication; cheap archive |
- **Testing:** scheduled DR drills; AWS Fault Injection Simulator (chaos engineering).
- **Best practices:** automate everything (IaC), multi-region replication, use AWS Backup, monitor replica lag.

### Cloud DR and colocation
- Cloud DR copies data to **multiple regions or availability zones** (geo-redundant). If one data center fails, another takes over.
- Colocation: rent space in another provider's data center for a DR site (lower cost than building your own, ready power and network, geographic separation). See the cloud storage topic for the MCQ.

### Benefits of cloud BDR
- Protection across multiple locations, scalable storage without new hardware, pay-as-you-use cost, access from any device, automation, business continuity, no secondary physical data center needed.

```mermaid
flowchart LR
  P["Primary site"] -->|"replicate"| B["Backup / DR site"]
  P -->|"failure"| F["Failover"]
  F --> B
  B -->|"recovered"| FB["Failback to primary"]
```
Data is copied to a second site. On failure you fail over, then fail back after recovery.

### Common exam traps & quick MCQ facts
- **RPO = data loss tolerance; RTO = downtime tolerance.**
- 3-2-1 rule: 3 copies, 2 media, 1 off-site.
- Full backup: slow to make, fast to restore. Incremental: since last backup. Differential: since last full.
- Failover = switch to backup; failback = return to primary.
- Immutable backups protect against ransomware.
- Cost order of DR strategies: backup-restore < pilot light < warm standby < multi-site.
- Lower RTO/RPO = higher cost.
- Backup alone is not DR.
- Test restores regularly; an untested backup is not a backup.
- HA keeps the system running through small faults; DR restores after big disasters.

### How to answer likely questions
- **"Colocation not a reason for DR" (existing MCQ)** -> see the storage topic; note DR benefits from geographic separation.
- **"Define RPO and RTO with example"** -> use the two definitions plus the 4-hour/1-hour examples.
- **"Types of backup"** -> table + the Sunday example.
- **"Explain disaster recovery strategies in cloud"** -> four strategies table.

*Source (GfG): Data Backup and Disaster Recovery; AWS Disaster Recovery Strategies; High Availability in System Design — https://www.geeksforgeeks.org/cloud-computing/what-is-data-backup-and-disaster-recovery/ ; https://www.geeksforgeeks.org/devops/aws-disaster-recovery-strategies/ ; https://www.geeksforgeeks.org/system-design/what-is-high-availability-in-system-design/. The worked examples and analogies are not from GfG.*

## Cloud Architecture: Front End, Back End & Service-Oriented Design (0, 0)

**Why it may come in exams:** An MCQ already asks what cloud architecture is combined from. Written papers often say "draw and explain cloud architecture", "name the components of cloud architecture" or "what are the front end and back end?".

### What is cloud architecture?
- Cloud architecture is the **blueprint** that shows how hardware, software, storage, networking and services are put together to deliver cloud computing.
- Cloud computing gives **on-demand access to virtualized resources over the internet** with a **pay-as-you-go** model. Architecture explains *how* that is built.
- Analogy: a restaurant. The **dining hall** (front end) is what customers see. The **kitchen** (back end) does the real work. Waiters (the internet) carry orders between them.

### Two main parts
| Part | Also called | What it contains |
|---|---|---|
| **Front end** | Client side | Laptop, mobile phone, web browser, apps, and the **GUI** the user sees |
| **Back end** | Provider side (cloud side) | Servers, storage, databases, virtualization, security and management software |

- Both talk to each other over the **internet** (or intranet / inter-cloud).
- The user never sees the back end. This hiding of complexity is the main idea of cloud.

### How a request travels (step by step)
1. The user opens a browser or app (front end) and sends a request.
2. The request goes over the internet to the cloud provider.
3. A **load balancer / network layer** picks a suitable server.
4. The **service** and **application** layers process the request in the **runtime cloud** (VMs or containers).
5. Data is read or written in **storage / database**.
6. **Security** checks identity and permission; **management** monitors resources.
7. The result returns over the internet and the front end shows it.

```mermaid
flowchart LR
  FE["Front End: browser, app, mobile"] --> NET["Internet"]
  NET --> BE["Back End"]
  BE --> A["Application + Service"]
  BE --> R["Runtime cloud (VM, container)"]
  BE --> B["Storage + Database"]
  BE --> C["Security + Management"]
```
The front end asks; the back end does the work and returns the result.

### Back-end components (exam favourite)
| Component | Role |
|---|---|
| **Application** | Software or platform that serves the user's request |
| **Service** | Delivers the service models: SaaS, PaaS, IaaS |
| **Runtime cloud** | Execution environment where VMs/containers run (often orchestrated with Kubernetes) |
| **Storage** | Scalable data storage: object storage, block storage |
| **Infrastructure** | Physical hardware and virtualization; often managed as **Infrastructure as Code** |
| **Management** | Control plane: resource allocation and monitoring |
| **Security** | Identity and Access Management (IAM), protection |
| **Database** | Managed SQL and NoSQL databases |
| **Networking** | Load balancers, DNS, VPN, VPC |
| **Analytics** | Data warehouse, business intelligence, machine learning |

### Design style: SOA + EDA
- **Service-Oriented Architecture (SOA):** the system is split into services that talk through well-defined interfaces.
- **Event-Driven Architecture (EDA):** parts react to **events** (a file uploaded, an order placed).
- Cloud architecture is the **combination of SOA and EDA**. This is the answer to the existing MCQ.

| SOA | EDA |
|---|---|
| Request and response between services | Producer sends event, consumers react |
| Services call each other directly | Loose coupling through event channels |
| Example: payment service called by order service | Example: image upload triggers a resize function |

### Real-life examples
| System | How the architecture is used |
|---|---|
| Online learning platform | Videos stored in object storage (e.g. Amazon S3); serverless functions grade quizzes; IAM controls login |
| E-commerce site | Load balancer spreads traffic; managed database keeps cart and payments; storage serves product images |
| Food delivery app | Back-end services notify restaurant, assign driver, process payment; push notifications reach phones |

### Benefits
- **Cost efficiency:** less capital and operating cost.
- **Scalability:** resources grow or shrink instantly.
- **Reliability:** servers in many regions keep the service available.
- **Security:** centralized, enterprise-grade protection.
- **Simple management:** modular system, each part managed separately.

### Common exam traps & quick MCQ facts
- Two parts: **front end** and **back end** only.
- Front end = **client side**; back end = **cloud/provider side**.
- Cloud architecture = **SOA + EDA** (not SOA + OOP, not client-server only).
- The link between front end and back end is the **internet**.
- **Runtime cloud** = execution environment for virtual machines.
- **Management** component allocates and monitors resources; **Security** component handles IAM.
- Object storage example: **Amazon S3**. Block storage example: EBS disks.
- Infrastructure is often managed with **Infrastructure as Code (IaC)**.
- The user's device, browser and GUI belong to the **front end**, not the back end.
- Back end has about **ten** listed components (application, service, runtime cloud, storage, infrastructure, management, security, database, networking, analytics).

### How to answer the previous questions
- **"Cloud architecture is combination of which two?"** -> Service-Oriented Architecture and Event-Driven Architecture.
- **"Draw and explain cloud architecture"** -> draw the front end -> internet -> back end figure; list the back-end components table; add one real example.
- **"Differentiate front end and back end"** -> use the first table: who sees it, who owns it, what it contains.
- **"Benefits of cloud architecture"** -> cost, scalability, reliability, security, simple management.
- **"Explain with an example"** -> use the e-commerce example (load balancer, database, image storage).

*Source (GfG): Architecture of Cloud Computing; Introduction to Cloud Computing — https://www.geeksforgeeks.org/cloud-computing/architecture-of-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/. The restaurant analogy, request-flow steps and the SOA vs EDA table are not from GfG.*

## Service Level Agreement (SLA) & Pricing (0, 0)

**Why it may come in exams:** Bank and government exams like contract-style questions: uptime guarantees, penalties, pay-as-you-go pricing, "what is SLA and why is it needed?".

### What is an SLA?
- A **Service Level Agreement (SLA)** is the **performance contract between the cloud provider and the customer**. It states what service level is promised and what happens if it is missed.
- Big providers usually offer a **standard SLA** to everyone. Only very large customers can negotiate custom terms.
- If the provider misses the target, it pays a **penalty** (usually service credit or refund). Think of it like insurance or a delivery guarantee: "arrive in 30 minutes or get a refund".

### Key parameters inside an SLA
1. **Availability (uptime)** of the service.
2. **Latency / response time**.
3. **Reliability** of service components.
4. **Accountability** of each party (who does what).
5. **Warranties** (promises and guarantees).

### SLA levels
| Level | Meaning |
|---|---|
| **Customer-based SLA** | One agreement covering all services for one customer |
| **Service-based SLA** | One agreement for one service, same for all customers |
| **Multilevel SLA** | Layers: corporate level, customer level, service level |

### Real provider examples
- **Windows Azure compute:** external connectivity at least **99.95%** of the time when instances run in separate fault domains; **99.9%** detection of role-instance process failure.
- **SQL Azure:** **99.9% Monthly Availability** = (time database was available) / (total time in a month).
- Unavailable means connection attempts are rejected by the gateway.

### Uptime calculation (worked examples)
Formula: **Availability % = (Total time - Downtime) / Total time x 100**. Allowed downtime = Total time x (1 - SLA%).

**Example 1.** A 30-day month has 30 x 24 x 60 = **43,200 minutes**. For **99.9%** SLA: allowed downtime = 43,200 x 0.001 = **43.2 minutes**.

**Example 2.** Same month, **99.95%** SLA: 43,200 x 0.0005 = **21.6 minutes**.

**Example 3.** A database was down for 90 minutes in that month. Availability = (43,200 - 90) / 43,200 x 100 = **99.79%**. This is below 99.9%, so the SLA is **violated** and the customer may claim a credit.

| SLA | Approx. downtime per year |
|---|---|
| 99% | 3.65 days |
| 99.9% ("three nines") | 8.76 hours |
| 99.99% ("four nines") | 52.6 minutes |
| 99.999% ("five nines") | 5.26 minutes |

### SLA life cycle (6 steps)
1. **Discover** the service provider.
2. **Define** the SLA (objectives and metrics).
3. **Establish** the agreement (terms, conditions, penalties).
4. **Monitor** SLA violations.
5. **Terminate** the SLA if objectives are not met.
6. **Enforce** penalties.

```mermaid
flowchart LR
  D["Define SLA"] --> M["Monitor"]
  M --> V{"Target missed?"}
  V -->|"Yes"| P["Penalty / credit"]
  V -->|"No"| OK["Continue service"]
```
The SLA sets targets. Monitoring checks them and penalties follow if they are missed.

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Clear expectations, better communication | Complex and costly to enforce |
| Accountability and recourse | Rigid, limited flexibility |
| Services match business goals | Limited to specifically listed services |
| Less downtime (defined fix procedures) | Provider may focus on metrics, not real quality |
| Cost control and value tracking | Provider liability is often limited |

### Pricing models
| Model | Meaning | Good for |
|---|---|---|
| **Pay-as-you-go** | Pay only for what you use | Unpredictable load |
| **Subscription** | Fixed monthly/yearly fee for a tier | Steady use, predictable bill |
| **Reserved instances** | Commit for 1-3 years, get a discount | Always-on workloads |
| **Spot pricing** | Cheap spare capacity that may be taken back | Fault-tolerant batch jobs |

- **CapEx -> OpEx:** no big hardware purchase (capital expense); you pay running cost (operating expense) instead.
- **FinOps** = managing and optimizing cloud spending.
- Pay-as-you-use resources usually get a **standard SLA**; subscription tiers can have **different terms** based on guaranteed resource levels.
- Cost-effectiveness: you avoid housing and maintaining your own data center.

### Common exam traps & quick MCQ facts
- SLA = contract about **service level** between **provider and customer**.
- Typical parameters: availability, latency, reliability, accountability, warranties.
- Three SLA levels: customer-based, service-based, multilevel.
- SLA life cycle has **6** steps, ending with enforcing penalties.
- Azure compute SLA: **99.95%**; SQL Azure: **99.9%** monthly.
- Penalty is usually **service credit**, not unlimited damages.
- More nines = less downtime = higher price.
- Pay-as-you-go turns **CapEx into OpEx**.
- Reserved = discount for commitment; spot = cheap but can be interrupted.
- SLA does not guarantee zero downtime; it defines the compensation.

### How to answer the previous questions
- **"What is SLA? Why is it needed?"** -> definition + key parameters + penalty idea.
- **"Explain SLA life cycle"** -> six steps in order with one line each.
- **"Calculate allowed downtime for 99.9%"** -> use the formula above (43.2 min per 30-day month).
- **"Pros and cons of SLA"** -> use the comparison table.
- **"Pricing models in cloud"** -> pay-as-you-go, subscription, reserved, spot; mention CapEx to OpEx.

*Source (GfG): Service Level Agreements in Cloud Computing; Advantages of Cloud Computing — https://www.geeksforgeeks.org/cloud-computing/service-level-agreements-in-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/advantages-of-cloud-computing/. SLA levels explanation, uptime calculations, nines table and reserved/spot pricing details are not from GfG.*

## Cloud Migration Strategies (6 Rs) (0, 0)

**Why it may come in exams:** Banks are moving to the cloud. "How will you move an existing application to the cloud?" and "explain the 6 Rs" are natural questions after the fundamentals.

### What is cloud migration?
- **Cloud migration** is moving **data, applications and other business elements** from on-premises infrastructure or a traditional data center to a cloud such as AWS, Microsoft Azure or Google Cloud.
- Analogy: shifting from your own house to a rented apartment in a managed building. Some furniture you carry as it is, some you replace, some you throw away.

### Why organizations migrate
- **Flexibility:** on-demand resources, quick scaling.
- **Cost reduction:** pay-as-you-go, no big upfront hardware purchase.
- **Performance:** high availability and disaster recovery.
- **Innovation:** access to machine learning, big data and AI services.
- Also: faster deployment, easy team collaboration from anywhere, strong data protection and quick recovery.

### Migration strategies (the Rs)
| Strategy | Meaning | Effort | Example |
|---|---|---|---|
| **Rehost (lift and shift)** | Move the app as-is to IaaS with minimal change | Lowest, fastest | Copy a VM to cloud VM |
| **Replatform** | Small tuning to use cloud benefits, core stays same | Low-medium | Move a self-run database to a managed database |
| **Repurchase** | Drop the old system, buy a SaaS product | Medium | Old CRM to Salesforce-type SaaS |
| **Refactor** | Rewrite/adapt code for cloud-native or PaaS | Highest, most benefit | Monolith to microservices |
| **Retire** | Turn off apps no longer needed | Saves cost | Unused legacy report tool |
| **Retain** | Keep some apps on-premises (law, compatibility) | None | Core banking with strict rules |
| **Hybrid migration** | Mix of on-premises and cloud | Varies | Data local, web front on cloud |

- GfG lists **seven** items (including hybrid). Many books call the first six "**6 Rs**".

### Five phases
| Phase | Work |
|---|---|
| **Prepare** | Assess current systems and readiness; choose provider |
| **Plan** | Roadmap, tools, timeline, resources |
| **Migrate** | Move data and apps with needed optimization |
| **Operate** | Monitor and manage performance |
| **Optimize** | Reduce cost; improve performance, security, compliance |

```mermaid
flowchart LR
  A["Prepare"] --> B["Plan"]
  B --> C["Migrate"]
  C --> D["Operate"]
  D --> E["Optimize"]
```
Migration is a cycle. After optimizing, you keep improving.

### Choosing a strategy (decision hints)
```
Need it fast, little change?        -> Rehost
Small tweaks give big gain?         -> Replatform
Good SaaS product exists?           -> Repurchase
Need full cloud benefits, have time?-> Refactor
Nobody uses it?                     -> Retire
Law/hardware forbids cloud?         -> Retain
```

### Challenges
| Challenge | Detail |
|---|---|
| No clear strategy | Delays and cost overruns |
| Cost control | Uncontrolled spending without governance |
| **Vendor lock-in** | Hard to switch provider later |
| Security and compliance | Protect sensitive data and follow laws |
| Downtime / data loss risk | Poor planning during the move |
| Skill gap | Staff untrained in cloud tools |

### Common exam traps & quick MCQ facts
- **Lift and shift = Rehost** (IaaS, no code change).
- **Refactor** gives the most cloud benefit but needs the most work.
- **Repurchase** = replace with **SaaS**.
- **Retire** = shut down; **Retain** = keep on-premises.
- Five phases order: Prepare, Plan, Migrate, Operate, Optimize.
- Main long-term risk: **vendor lock-in**.
- Migration source is typically an on-premises **data center**.
- Rehosting is the **fastest and cheapest to start**, but may not reduce long-run cost.
- Replatform is sometimes called "lift, tinker and shift" (not from GfG).
- Hybrid migration keeps part of the system on-premises.

### How to answer the previous questions
- **"What is cloud migration? Why do it?"** -> definition + four reasons.
- **"Explain migration strategies / 6 Rs"** -> table, one line each with an example.
- **"Phases of migration"** -> five phases with one task each.
- **"Challenges of migration"** -> strategy gaps, cost, vendor lock-in, security.
- **"Which strategy for an old unused app?"** -> Retire; for a law-bound system -> Retain.

*Source (GfG): What is Cloud Migration? — https://www.geeksforgeeks.org/cloud-computing/cloud-migration/. The analogy, effort/example columns, decision hints, extra challenges and the "lift, tinker and shift" phrase are not from GfG.*

## Cloud Security Threats & Privacy Risks (0, 0)

**Why it may come in exams:** "Main threat of cloud-based provisioning" and "five threats of cloud computing" are already asked. A fuller threat list with defenses helps with any new wording.

### Why cloud has special security issues
- Your data lives on **someone else's servers**, shared with other customers, and reached through **public interfaces (APIs)** over the internet.
- So you lose some control, and one weak point can expose many users.
- Defense is a **shared responsibility**: the provider secures the cloud itself; the customer secures its own data, accounts and settings.

### Common threats
| Threat | Meaning | Simple example |
|---|---|---|
| **Data loss / leakage** | Sensitive data exposed or lost | Customer records leaked from a third-party store |
| **Insecure APIs / hacker interference** | Public interfaces are the easiest way in | Weak API key lets attacker read data |
| **Account hijacking** | Stolen credentials give full control; GfG calls it the most serious issue | Phishing email steals admin password |
| **Denial of Service (DoS)** | Traffic flood makes service unavailable | Site down; recovery costs time and money |
| **Shared resources (multi-tenancy)** | One tenant's compromise can affect others | Weak isolation between customers |
| **Misconfiguration** | Wrong settings | Public storage bucket left open |
| **Insider threat** | Staff or provider misuses access | Employee copies data |
| **Vendor lock-in** | Hard to move away | Different formats and prices block migration |
| **Compliance and data location** | Laws differ by country | Data stored in another country |
| **Loss of control** | Third party holds your data | Unclear ownership and access |
| **Weak monitoring** | Late attack detection | Breach found after months |
| **Skill gap** | Too few trained staff | Wrong security setup |
| **Weak encryption** | Data in transit is protected but stored data is not | Unencrypted disk |
| **Incident response complexity** | Hard to investigate in distributed systems | Unclear who is responsible |
| **Backup and recovery risk** | Depending only on the provider | No independent copy during outage |
| **Social engineering / phishing** | Trick users into giving access | Fake login page |
| **IoT / edge growth** | More weak devices = more attack surface | Insecure sensor |
| **Ransomware** | Data encrypted, payment demanded (not from GfG) | Files locked |

### Privacy risks
- Data stored in other countries may fall under **foreign law**.
- Provider staff or other tenants might access data without permission.
- Data may remain after deletion if not wiped properly.
- Good privacy needs **encryption, access control, clear contracts and audits**.

### Defenses (prevention and detection)
| Defense | What it does |
|---|---|
| **Multi-factor authentication (MFA)** | Stops stolen passwords from being enough |
| **Encryption** at rest and in transit | Makes stolen data unreadable |
| **Least privilege / IAM** | Give each user only the access needed |
| **Monitoring, logging, SIEM** | Detect attacks early |
| **Offline / independent backups** | Recover from ransomware or outage |
| **Patching and configuration checks (CSPM)** | Fix and detect misconfiguration |
| **Security training** | Reduces phishing and social-engineering success |
| **Review provider certifications and SLA** | Check vendor security level |
| **DDoS protection and rate limiting** | Reduce effect of floods |

```mermaid
flowchart TD
  T["Threats"] --> D["Data loss / leakage"]
  T --> A["Account hijacking"]
  T --> P["DoS attacks"]
  T --> M["Misconfiguration"]
  T --> I["Insider misuse"]
```
Most cloud incidents come from people and settings, not from the cloud technology itself.

### Threat to defense map
```
Account hijacking   -> MFA, strong passwords, training
Data leakage        -> Encryption, access control
Insecure API        -> Authentication, rate limits, testing
DoS                 -> DDoS protection, scaling, load balancer
Misconfiguration    -> CSPM, configuration reviews
Insider threat      -> Least privilege, logging
Lock-in             -> Open standards, multi-cloud plan
```

### Common exam traps & quick MCQ facts
- Data loss is also called **data leakage**.
- Most serious issue per GfG: **account hijacking**.
- Easiest way to talk to the cloud (and attack it): **API**.
- DoS affects **availability**; data leakage affects **confidentiality**.
- Multi-tenancy risk = **shared resources**.
- Lock-in = difficulty switching **provider**.
- **MFA** and **encryption** are the two most-cited defenses.
- Cloud security is a **shared responsibility**.
- Misconfiguration (open bucket) is a customer-side error.
- Stored data needs encryption too, not only transmitted data.

### How to answer the previous questions
- **"Main threat of cloud-based provisioning"** -> data loss/leakage and account hijacking; add one line why.
- **"Write five threats of cloud computing"** -> pick data loss, insecure APIs, account hijacking, DoS, shared resources; one line each.
- **"How to protect cloud data?"** -> MFA, encryption, least privilege, monitoring, backups.
- **"Privacy issues in cloud"** -> data location, third-party access, compliance.
- **"Explain vendor lock-in"** -> migration difficulty, different technical approaches and pricing.

*Source (GfG): Security Issues in Cloud Computing; Cloud Security Architecture — https://www.geeksforgeeks.org/cloud-computing/security-issues-in-cloud-computing/ ; https://www.geeksforgeeks.org/devops/cloud-security-architecture/. The examples, privacy risks, shared-responsibility note, defense tables and ransomware row are not from GfG.*
