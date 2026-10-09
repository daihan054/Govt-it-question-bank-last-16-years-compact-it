<!-- TOC START -->
**Table of Contents** — 1 subtopics · 18 questions

| # | Subtopic | Questions |
|---|---|---|
| 1 | [Machine Learning & AI Concepts](#machine-learning--ai-concepts-18) | 18 |

<!-- TOC END -->

---

## Machine Learning & AI Concepts (18)

1. **Which AI application involves teaching a computer to perform a task by example,rather than through explicit programming?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) Unsupervised learning  
   (b) Reinforced learning  
   (c) Supervised learning  
   (d)Machine vision

   answer: c — Supervised learning  
   explanation: Supervised learning (তত্ত্বাবধায়ক শিখন) হলো মেশিন লার্নিং এর এমন একটি পদ্ধতি যেখানে মডেলকে ইনপুট এবং আউটপুট (লেবেল করা ডেটা বা example) একসাথে দিয়ে ট্রেইন করানো হয়। অর্থাৎ, এটি উদাহরণের মাধ্যমে শেখে। উদাহরণস্বরূপ, বিড়াল এবং কুকুরের ছবি দিয়ে আগেই বলে দেওয়া হয় কোনটি বিড়াল আর কোনটি কুকুর। অন্যদিকে Unsupervised learning এ কোনো লেবেল থাকে না, আর Reinforcement learning ট্রায়াল এবং এরর (trial and error) এর মাধ্যমে শেখে।

2. **What is the main goal of reinforcement learning?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) To classify data into categories  
   (b) To optimize a system for maximum efficiency  
   (c) To make prediction based on historical data  
   (d) To learn optimal actions through trial and error

   answer: d — To learn optimal actions through trial and error  
   explanation: Reinforcement Learning (RL) এর মূল লক্ষ্য হলো 'trial and error' (চেষ্টা এবং ভুল) এর মাধ্যমে সবচেয়ে ভালো সিদ্ধান্ত নিতে শেখা। এই পদ্ধতিতে একটি 'Agent' পরিবেশের (environment) সাথে কাজ করে। সঠিক কাজের জন্য সে রিওয়ার্ড (reward) পায় এবং ভুলের জন্য পেনাল্টি (penalty) পায়। এর মাধ্যমে সে নিজে নিজেই সবচেয়ে লাভজনক পথটি খুঁজে বের করে (যেমন- গেম খেলা, রোবোটিক্স)।

3. **What does cross-validation mean in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) The process of validating the results of a neural network  
   (b) The process of training a model on multiple datasets  
   (c) The process of splitting data into training and testing sets  
   (d) The technique for evaluating model performance using multiple subsets of data

   answer: d — The technique for evaluating model performance using multiple subsets of data  
   explanation: Cross-validation হলো একটি মেশিন লার্নিং মডেল কতটা ভালোভাবে কাজ করবে তা মূল্যায়ন করার একটি কৌশল। এখানে মূল ডেটাসেটকে কয়েকটি ভাগে (subsets বা folds) ভাগ করা হয়। মডেলটিকে ডেটার একটি অংশ দিয়ে ট্রেইন করানো হয় এবং অন্য অংশ দিয়ে টেস্ট করা হয়। এই প্রক্রিয়াটি বিভিন্ন অংশের জন্য বারবার করা হয়, যাতে মডেলটি নতুন কোনো ডেটায় কেমন পারফর্ম করবে তার একটি নির্ভরযোগ্য ধারণা পাওয়া যায়।

4. **What is the process of reducing the dimensionality of data while maintaining itsessential characteristics-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) Gradient Boosting oldeara  
   (b) k-means clustering  
   (c) Principal component Analysis  
   (d) Regression

   answer: c — Principal component Analysis  
   explanation: Principal Component Analysis (PCA) হলো একটি Dimensionality Reduction টেকনিক। যখন ডেটাসেটে অনেক বেশি ভেরিয়েবল বা ফিচার থাকে, তখন মডেল ট্রেইন করা কঠিন হয়ে যায়। PCA ডেটার মূল বৈশিষ্ট্যগুলো (variance) অক্ষুণ্ণ রেখে অদরকারি বা কম গুরুত্বপূর্ণ ফিচারগুলো কমিয়ে ডেটার আকার ছোট করে আনে। এটি মূলত Unsupervised learning এর একটি অংশ।

5. **What does the term 'hyperparameter' refer in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) Parameter learned by the model during training  
   (b) Parameter that define the structure of the model  
   (c) Parameter used to make prediction  
   (d) Parameter related to the loss function

   answer: b — Parameter that define the structure of the model  
   explanation: মেশিন লার্নিং এ 'Hyperparameter' হলো এমন প্যারামিটার যার মান মডেল ট্রেইন করার আগেই নির্ধারণ করে দিতে হয়। এগুলো মডেলের গঠন (structure) এবং কীভাবে শিখবে তা নিয়ন্ত্রণ করে। যেমন- learning rate, neural network এর hidden layer এর সংখ্যা, বা k-NN অ্যালগরিদমের 'k' এর মান। অন্যদিকে সাধারণ 'Parameter' (যেমন- weights) মডেল নিজে নিজে ট্রেইনিংয়ের সময় শেখে।

6. **GPT stands for-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 18 (ET: BIBM)]*  
   (a) General Pre-trained Transformer.  
   (b) Generative Program Technology.  
   (c) Generative Process Technology.  
   (d) Generative Pre-trained Transformer.

   answer: d — Generative Pre-trained Transformer  
   explanation: GPT এর পূর্ণরূপ হলো Generative Pre-trained Transformer। এটি OpenAI দ্বারা তৈরি একটি লার্জ ল্যাঙ্গুয়েজ মডেল (LLM)। 
   - Generative: এটি নতুন টেক্সট বা উত্তর তৈরি করতে পারে। 
   - Pre-trained: এটিকে আগে থেকেই বিশাল পরিমাণ টেক্সট ডেটা দিয়ে শেখানো হয়েছে। 
   - Transformer: এটি একটি ডিপ লার্নিং আর্কিটেকচার যা ন্যাচারাল ল্যাঙ্গুয়েজ প্রসেসিং (NLP) এর জন্য ব্যবহৃত হয়।

7. **Which language uses in AI?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Prolog  
   (b) Python  
   (c) Java  
   (d) C

   answer: a — Prolog  
   explanation: Prolog (Programming in Logic) হলো আর্টিফিশিয়াল ইন্টেলিজেন্স (AI) এর জন্য ব্যবহৃত একটি ক্লাসিক লজিক-প্রোগ্রামিং ল্যাঙ্গুয়েজ। এটি মূলত নলেজ রিপ্রেজেন্টেশন, এক্সপার্ট সিস্টেম এবং ন্যাচারাল ল্যাঙ্গুয়েজ প্রসেসিং এ ব্যবহৃত হতো। যদিও বর্তমানে AI বা মেশিন লার্নিং এর জন্য Python সবচেয়ে বেশি জনপ্রিয়, তবে ঐতিহ্যগত AI ল্যাঙ্গুয়েজ হিসেবে Prolog ও LISP এর নাম উল্লেখযোগ্য।

8. **What is ChatGPT?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*  
   Chatboot

   answer: ChatGPT is an AI chatbot  
   explanation: ChatGPT হলো একটি আর্টিফিশিয়াল ইন্টেলিজেন্স নির্ভর চ্যাটবট, যা OpenAI তৈরি করেছে। এটি মূলত GPT (Generative Pre-trained Transformer) মডেলের ওপর ভিত্তি করে কাজ করে। ইউজার কোনো প্রশ্ন করলে বা প্রম্পট দিলে, এটি মানুষের মতো করে কথোপকথন করতে এবং বুদ্ধিমান উত্তর জেনারেট করতে পারে।

9. **What s the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** The function of the axon to transmit information to different neurons.

   answer: The axon transmits the neuron's output signal to other neurons  
   explanation: বায়োলজিক্যাল নিউরাল নেটওয়ার্কে বা কৃত্রিম নিউরাল নেটওয়ার্কে (ANN) Axon হলো নিউরনের এমন একটি অংশ যা সিগন্যাল বা তথ্যকে এক নিউরন থেকে অন্য নিউরনে বা পরবর্তী লেয়ারে পৌঁছে দেয়। অন্যদিকে Dendrites অন্য নিউরন থেকে তথ্য গ্রহণ করে।

10. **What is Artificial Intelligence?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) Making a machine intelligent  
   (খ) Putting your intelligence into computer  
   (গ) Programming with you own intelligence  
   (ঘ) Putting more memory into computer

   answer: ক — Making a machine intelligent  
   explanation: Artificial Intelligence (AI) বা কৃত্রিম বুদ্ধিমত্তা হলো কম্পিউটার বিজ্ঞানের এমন একটি শাখা, যার মাধ্যমে মেশিন বা কম্পিউটারকে মানুষের মতো চিন্তাভাবনা, শেখা, সিদ্ধান্ত নেওয়া এবং সমস্যা সমাধানের ক্ষমতা প্রদান করা হয়। অর্থাৎ, একটি মেশিনকে বুদ্ধিমত্তা প্রদান করাই হলো AI এর মূল কাজ।

11. **Which of the following neural networks uses supervised learning?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*  
   (a) Multilayer perceptron  
   (b) Self organizing feature map  
   (c) Hopfield network  
   (d) a and c

   answer: a — Multilayer perceptron  
   explanation: Multilayer Perceptron (MLP) হলো একটি ফিডফরোয়ার্ড আর্টিফিশিয়াল নিউরাল নেটওয়ার্ক, যা মূলত Supervised Learning (যেখানে ইনপুট এবং সঠিক আউটপুট লেবেল দেওয়া থাকে) ব্যবহার করে। এটি Backpropagation অ্যালগরিদম ব্যবহার করে ট্রেইন করা হয়। অন্যদিকে Self-organizing map (SOM) এবং Hopfield network মূলত Unsupervised learning এর উদাহরণ।

12. **Which one is not part of learning phase of machine learning?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*  
   A) Collect data  
   B) Training data  
   C) Algorithm  
   D) Model

   answer: D — Model  
   explanation: মেশিন লার্নিং এর লার্নিং ফেজ (Learning phase) বা ট্রেইনিং এর মূল ধাপগুলো হলো: ডেটা কালেকশন (Collect data), ডেটা প্রি-প্রসেসিং, অ্যালগরিদম নির্বাচন (Algorithm) এবং মডেলকে ট্রেইন করানো (Training data)। 'Model' কোনো ধাপ নয়, বরং এটি হলো ট্রেইনিং ফেজ সম্পন্ন হওয়ার পরের চূড়ান্ত ফলাফল (Result), যা দিয়ে পরবর্তীতে প্রেডিকশন করা হয়।

13. **Market basket analysis is part of:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*  
   A) Classification  
   B) Regression  
   C) Clustering  
   D) Association

   answer: D — Association  
   explanation: Market basket analysis হলো একটি ডেটা মাইনিং টেকনিক যা Association rule learning এর ওপর ভিত্তি করে কাজ করে। সুপারশপে ক্রেতারা কোন পণ্যের সাথে কোন পণ্য বেশি কেনে (যেমন- ব্রেড কিনলে বাটারও কেনে), তা বিশ্লেষণ করতে এটি ব্যবহৃত হয়। এর জনপ্রিয় অ্যালগরিদম হলো Apriori অ্যালগরিদম।

14. **Which programming language is used extensively for Artificial Intelligence (AI)?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*  
   A) C  
   B) Java  
   C) J2EE  
   D) Prolog

   answer: D — Prolog  
   explanation: Prolog (Programming in Logic) হলো আর্টিফিশিয়াল ইন্টেলিজেন্সের জন্য ব্যাপকভাবে ব্যবহৃত একটি লজিক্যাল প্রোগ্রামিং ল্যাঙ্গুয়েজ। এক্সপার্ট সিস্টেম তৈরি, থিওরেম প্রুভিং এবং নলেজ রিপ্রেজেন্টেশনের জন্য এটি ব্যবহৃত হয়। (বর্তমান সময়ে যদিও পাইথন বেশি ব্যবহার হয়, তবে অপশনগুলোর মধ্যে Prolog হলো ক্লাসিক AI ল্যাঙ্গুয়েজ)।

15. **K nearest neighbor algorithm is part of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) Clustering algorithm  
   b) classification algorithm  
   c) association algorithm  
   d) None of these

   answer: b — classification algorithm  
   explanation: K-Nearest Neighbor (KNN) হলো একটি Supervised Machine Learning অ্যালগরিদম যা মূলত Classification (যেমন: কোনো ইমেইল স্প্যাম কি না তা নির্ণয়) এবং Regression এর কাজে ব্যবহৃত হয়। এটি একটি নতুন ডেটা পয়েন্টকে তার সবচেয়ে কাছের (nearest) 'K' সংখ্যক প্রতিবেশী ডেটার ওপর ভিত্তি করে ক্লাসিফাই করে।

16. **If the class levels of training data set are unknown in machine learning, then it is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) classification  
   b) clustering  
   c) association  
   d) reinforcement learning

   answer: b — clustering  
   explanation: যখন ট্রেইনিং ডেটাসেটে কোনো নির্দিষ্ট আউটপুট লেবেল বা ক্লাস লেবেল দেওয়া থাকে না, তখন তাকে Unsupervised Learning বলে। এই পদ্ধতিতে অ্যালগরিদম ডেটার মধ্যে থাকা প্যাটার্ন বা সাদৃশ্য খুঁজে বের করে ডেটাকে বিভিন্ন গ্রুপে ভাগ করে। এই গ্রুপ করার প্রক্রিয়াকেই Clustering বলা হয় (যেমন: K-Means Clustering)।

17. **Hill climbing search এর প্রধান সমস্যা কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Local Maxima  
   B) Infinite loop  
   C) No Solution  
   D) Slowness

   answer: A — Local Maxima  
   explanation: Hill climbing সার্চ অ্যালগরিদমের প্রধান সমস্যা হলো এটি প্রায়শই 'Local Maxima' (আশেপাশের মধ্যে সর্বোচ্চ বিন্দু কিন্তু সম্পূর্ণ গ্রাফের সর্বোচ্চ নয়) তে আটকে যায়। যেহেতু এটি সব সময় শুধু উপরের দিকে বা ভালো সমাধানের দিকে এগোতে চায়, তাই একবার Local Maxima তে পৌঁছে গেলে এটি আর অন্য কোনো পথে যেতে পারে না, ফলে আসল বা সেরা সমাধান (Global Maxima) আর খুঁজে পাওয়া যায় না।

18. **নিচের কোনটি Genetic algorithm এর একটি operator?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) Mutation  
   B) Population  
   C) Gene  
   D) Individual

   answer: A — Mutation  
   explanation: Genetic Algorithm (GA) ডারউইনের বিবর্তনবাদের (Theory of Evolution) ওপর ভিত্তি করে কাজ করে। এর প্রধান তিনটি অপারেটর (Operator) হলো: 
   ১. Selection (সবচেয়ে যোগ্য সমাধান বেছে নেওয়া) 
   ২. Crossover / Recombination (দুটি সমাধানকে মিলিয়ে নতুন সমাধান তৈরি) 
   ৩. Mutation (সমাধানের মধ্যে সামান্য র‍্যান্ডম পরিবর্তন আনা, যাতে বৈচিত্র্য বজায় থাকে)। 
   Population, Gene ইত্যাদি হলো এর উপাদান বা ডেটা।
