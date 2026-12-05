<!-- TOC START -->
**Table of Contents** — 1 subtopics · 29 questions

| # | Subtopic | Questions |
|---|---|---|
| 1 | [Machine Learning & AI Concepts](#machine-learning--ai-concepts-29) | 29 |

<!-- TOC END -->

---

## Machine Learning & AI Concepts (29)

1. **Which AI application involves teaching a computer to perform a task by example,rather than through explicit programming?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) Unsupervised learning  
   (b) Reinforced learning  
   (c) Supervised learning  
   (d)Machine vision

   answer: c — Supervised learning  
   explanation: Supervised learning (তত্ত্বাবধায়ক শিখন) হলো মেশিন লার্নিং এর এমন একটি পদ্ধতি যেখানে মডেলকে ইনপুট এবং আউটপুট (লেবেল করা ডেটা বা example) একসাথে দিয়ে ট্রেইন করানো হয় — অর্থাৎ এটি "উদাহরণের মাধ্যমে শেখে" এবং এটিই explicit programming ছাড়া কাজ করার মূল বৈশিষ্ট্য। উদাহরণস্বরূপ, বিড়াল ও কুকুরের হাজার হাজার লেবেলযুক্ত ছবি দেখিয়ে মডেলকে শেখানো হয় কোনটি বিড়াল, কোনটি কুকুর — পরে নতুন ছবি দিলে মডেল নিজে চিনতে পারে। অন্যদিকে Unsupervised learning এ কোনো লেবেল থাকে না (মডেল নিজে প্যাটার্ন খোঁজে), Reinforcement learning এ ট্রায়াল-এরর ও রিওয়ার্ড-পেনাল্টির মাধ্যমে শেখা হয়, এবং Machine vision হলো AI এর একটি application যা ছবি বা ভিডিও বিশ্লেষণ করে — কিন্তু এটি নিজে কোনো লার্নিং পদ্ধতি নয়।

2. **What is the main goal of reinforcement learning?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) To classify data into categories  
   (b) To optimize a system for maximum efficiency  
   (c) To make prediction based on historical data  
   (d) To learn optimal actions through trial and error

   answer: d — To learn optimal actions through trial and error  
   explanation: Reinforcement Learning (RL) এর মূল লক্ষ্য হলো 'trial and error' (চেষ্টা এবং ভুল) এর মাধ্যমে সবচেয়ে ভালো সিদ্ধান্ত (optimal action) নিতে শেখা। এই পদ্ধতিতে একটি 'Agent' পরিবেশের (Environment) সাথে ইন্টার‍্যাক্ট করে — সঠিক কাজের জন্য সে Reward পায় এবং ভুলের জন্য Penalty পায়; এভাবে সময়ের সাথে সে সর্বোচ্চ সঞ্চিত পুরস্কার পাওয়ার পথ (policy) শিখে নেয়। Data classification করা Supervised learning এর কাজ, historical data দিয়ে prediction করা Supervised/Regression এর কাজ, এবং maximum efficiency অপ্টিমাইজেশন RL এর একটি ফলাফল হতে পারে তবে এটি মূল সংজ্ঞা নয় — RL এর সংজ্ঞায়ন সবসময় trial-and-error interaction দিয়ে করা হয় (যেমন — AlphaGo গেম খেলে শেখা, রোবোটিক হাঁটা শেখা)।

3. **What does cross-validation mean in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) The process of validating the results of a neural network  
   (b) The process of training a model on multiple datasets  
   (c) The process of splitting data into training and testing sets  
   (d) The technique for evaluating model performance using multiple subsets of data

   answer: d — The technique for evaluating model performance using multiple subsets of data  
   explanation: Cross-validation হলো একটি মেশিন লার্নিং মডেল কতটা ভালোভাবে কাজ করবে তা নির্ভরযোগ্যভাবে মূল্যায়ন করার একটি কৌশল। এখানে মূল ডেটাসেটকে k-টি সমান ভাগে (folds) ভাগ করা হয়; প্রতিটি পুনরাবৃত্তিতে (k-1)টি fold দিয়ে training এবং বাকি ১টি fold দিয়ে testing করা হয়, এই প্রক্রিয়া k বার চলে। সবশেষে সব পুনরাবৃত্তির ফলাফল গড় করলে মডেলের একটি নির্ভরযোগ্য performance estimate পাওয়া যায় যা overfitting ধরতে সাহায্য করে। সাধারণ train-test split (option c) এক বারই করা হয় তাই কম নির্ভরযোগ্য; cross-validation multiple subsets ব্যবহার করে বলেই এটি সবচেয়ে কার্যকর।

4. **What is the process of reducing the dimensionality of data while maintaining itsessential characteristics-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) Gradient Boosting oldeara  
   (b) k-means clustering  
   (c) Principal component Analysis  
   (d) Regression

   answer: c — Principal component Analysis  
   explanation: Principal Component Analysis (PCA) হলো একটি Dimensionality Reduction টেকনিক যা ডেটার মূল variance (তথ্যের সারাংশ) অক্ষুণ্ণ রেখে কম গুরুত্বপূর্ণ ফিচারগুলো বাদ দিয়ে ডেটার মাত্রা (dimension) কমিয়ে আনে। যেমন, ১০০টি ফিচার থাকলে PCA সেগুলোকে ২০টি Principal Component-এ সংকুচিত করতে পারে যা মূল তথ্যের ৯৫%+ ধারণ করে। এটি মূলত Unsupervised learning এর অংশ এবং visualization, noise reduction ও model speed বাড়াতে ব্যবহৃত হয়। K-means clustering ডেটাকে গ্রুপে ভাগ করে (dimensionality কমায় না), Gradient Boosting একটি ensemble learning method, এবং Regression একটি prediction technique — কোনোটিই dimensionality reduction নয়।

5. **What does the term 'hyperparameter' refer in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) Parameter learned by the model during training  
   (b) Parameter that define the structure of the model  
   (c) Parameter used to make prediction  
   (d) Parameter related to the loss function

   answer: b — Parameter that define the structure of the model  
   explanation: মেশিন লার্নিং এ Hyperparameter হলো এমন প্যারামিটার যার মান মডেল ট্রেইন করার আগেই মানুষ (developer) নির্ধারণ করে দেয় — এগুলো মডেলের গঠন (structure) ও শেখার প্রক্রিয়া নিয়ন্ত্রণ করে। উদাহরণ: neural network-এর layer সংখ্যা, প্রতিটি layer-এ neuron সংখ্যা, learning rate, k-NN এ k-এর মান, decision tree-তে max depth। অন্যদিকে সাধারণ Parameter (যেমন — weights, biases) মডেল নিজে ট্রেইনিং প্রক্রিয়ায় ডেটা থেকে শেখে। Hyperparameter tuning (সঠিক মান খোঁজা) মডেলের পারফরম্যান্সে বড় ভূমিকা রাখে এবং Grid Search, Random Search বা Bayesian Optimization দিয়ে করা হয়।

6. **GPT stands for-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 18 (ET: BIBM)]*  
   (a) General Pre-trained Transformer.  
   (b) Generative Program Technology.  
   (c) Generative Process Technology.  
   (d) Generative Pre-trained Transformer.

   answer: d — Generative Pre-trained Transformer  
   explanation: GPT-এর পূর্ণরূপ Generative Pre-trained Transformer — এটি OpenAI তৈরি একটি Large Language Model (LLM) যা তিনটি মূল বৈশিষ্ট্যের সমন্বয়: Generative মানে এটি নতুন টেক্সট, কোড, অনুবাদ ইত্যাদি তৈরি করতে পারে; Pre-trained মানে বিশাল পরিমাণ ইন্টারনেট টেক্সট দিয়ে আগেই শেখানো হয়েছে; Transformer মানে এটি Attention mechanism ভিত্তিক একটি ডিপ লার্নিং আর্কিটেকচার যা NLP-তে বিপ্লব এনেছে (2017 সালে Google এর "Attention is All You Need" পেপার থেকে)। ChatGPT, GPT-4 ইত্যাদি এই মডেলের ব্যবহারিক প্রয়োগ। এই ধরনের প্রশ্নে সবসময় "Generative" এবং "Pre-trained" শব্দ দুটো মনে রাখাই যথেষ্ট।

7. **Which language uses in AI?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Prolog  
   (b) Python  
   (c) Java  
   (d) C

   answer: a — Prolog  
   explanation: Prolog (Programming in Logic) হলো আর্টিফিশিয়াল ইন্টেলিজেন্স (AI) এর জন্য বিশেষভাবে ডিজাইন করা একটি ক্লাসিক লজিক-প্রোগ্রামিং ল্যাঙ্গুয়েজ, যা ১৯৭০ এর দশকে তৈরি হয় এবং মূলত নলেজ রিপ্রেজেন্টেশন, এক্সপার্ট সিস্টেম, প্রাকৃতিক ভাষা প্রক্রিয়াকরণ (NLP) ও থিওরেম প্রুভিংয়ে ব্যবহৃত হতো। পরীক্ষায় এই প্রশ্নের উত্তর Prolog কারণ এটি traditional/classical AI-এর ভাষা এবং অপশনগুলোতে Python না থাকলে Prolog-ই সঠিক। যদিও বর্তমান সময়ে Python তার বিশাল library ecosystem (TensorFlow, PyTorch, scikit-learn) এর কারণে AI ও ML-এ সবচেয়ে জনপ্রিয়, কিন্তু traditional AI-এর ভাষা হিসেবে Prolog এবং LISP-কেই স্বীকৃতি দেওয়া হয়।

8. **What is ChatGPT?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*  
   Chatboot

   answer: ChatGPT is an AI chatbot  
   explanation: ChatGPT হলো OpenAI তৈরি একটি AI-চালিত conversational chatbot যা GPT (Generative Pre-trained Transformer) মডেলের উপর ভিত্তি করে কাজ করে এবং RLHF (Reinforcement Learning from Human Feedback) পদ্ধতিতে fine-tune করা হয়েছে। ইউজার যেকোনো প্রশ্ন বা নির্দেশ (prompt) দিলে এটি মানুষের মতো সাবলীল ভাষায় উত্তর, ব্যাখ্যা, কোড, অনুবাদ, সারাংশ ইত্যাদি তৈরি করতে পারে। এটি একটি "generative AI" এর উদাহরণ কারণ এটি নতুন কন্টেন্ট তৈরি করে। পরীক্ষায় "chatbot", "AI assistant", "LLM-based tool" — এই ধারণাগুলো ChatGPT-এর সাথে সম্পর্কিত।

9. **What s the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** The function of the axon to transmit information to different neurons.

   answer: The axon transmits the neuron's output signal to other neurons  
   explanation: বায়োলজিক্যাল নিউরনে Axon হলো সেই লম্বা তন্তু (fiber) যা নিউরনের body থেকে output সিগন্যাল বহন করে পরবর্তী নিউরনের Dendrite-এ পৌঁছে দেয়। Artificial Neural Network (ANN)-এ এই ধারণাটি অনুকরণ করা হয়েছে — একটি নিউরনের output পরবর্তী লেয়ারের নিউরনগুলোতে weighted connection-এর মাধ্যমে পৌঁছায়। অন্যদিকে Dendrites অন্য নিউরন থেকে input সংগ্রহ করে এবং Cell body (Soma) সিগন্যাল প্রক্রিয়া করে। পরীক্ষায় যদি জিজ্ঞেস করে "কোন অংশ signal receive করে?" — উত্তর Dendrite; "কোন অংশ signal transmit করে?" — উত্তর Axon।

10. **What is Artificial Intelligence?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
    (ক) Making a machine intelligent  
    (খ) Putting your intelligence into computer  
    (গ) Programming with you own intelligence  
    (ঘ) Putting more memory into computer

    answer: ক — Making a machine intelligent  
    explanation: Artificial Intelligence (AI) বা কৃত্রিম বুদ্ধিমত্তা হলো কম্পিউটার বিজ্ঞানের একটি শাখা যার লক্ষ্য হলো মেশিনকে এমনভাবে তৈরি করা যাতে সে মানুষের মতো বুদ্ধিবৃত্তিক কাজ — যেমন চিন্তাভাবনা, শেখা, সিদ্ধান্ত নেওয়া, ভাষা বোঝা, সমস্যা সমাধান করতে পারে। সহজ কথায়, একটি মেশিনকে intelligent করে তোলাই AI-এর মূল উদ্দেশ্য। option (খ) ভুল কারণ AI মানুষের মস্তিষ্ক computer-এ ঢোকানো নয়, বরং machine-এ intelligence তৈরি করা। ১৯৫৬ সালে John McCarthy প্রথম "Artificial Intelligence" শব্দটি ব্যবহার করেন।

11. **Which of the following neural networks uses supervised learning?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*  
    (a) Multilayer perceptron  
    (b) Self organizing feature map  
    (c) Hopfield network  
    (d) a and c

    answer: a — Multilayer perceptron  
    explanation: Multilayer Perceptron (MLP) হলো একটি feedforward artificial neural network যা Input layer, একাধিক Hidden layer এবং Output layer নিয়ে গঠিত এবং এটি Supervised Learning (labeled data দিয়ে training) ব্যবহার করে — Backpropagation অ্যালগরিদমের মাধ্যমে weights আপডেট হয়। অন্যদিকে Self-Organizing Map (SOM) বা Kohonen Network হলো Unsupervised learning-এর উদাহরণ যা ডেটার ক্লাস্টার খোঁজে, আর Hopfield Network হলো Recurrent Network যা associative memory হিসেবে কাজ করে এবং এটিও unsupervised। পরীক্ষায় "supervised neural network" বললে MLP বা Perceptron মনে রাখবে।

12. **Which one is not part of learning phase of machine learning?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*  
    A) Collect data  
    B) Training data  
    C) Algorithm  
    D) Model

    answer: D — Model  
    explanation: মেশিন লার্নিং-এর Learning Phase (ট্রেইনিং ফেজ)-এ মূল ধাপগুলো হলো: (১) Data Collection — বিভিন্ন উৎস থেকে raw data সংগ্রহ, (২) Data Preprocessing — data পরিষ্কার করা ও রূপান্তর করা, (৩) Algorithm নির্বাচন — কোন learning algorithm ব্যবহার হবে তা ঠিক করা, (৪) Training — algorithm কে data দিয়ে শেখানো। 'Model' হলো এই সম্পূর্ণ learning phase-এর শেষ ফলাফল বা output — এটি কোনো ধাপ নয়, বরং ধাপগুলো সম্পন্ন হওয়ার পরে যা পাওয়া যায়। Trained model পরবর্তীতে নতুন data-তে prediction বা inference করার জন্য ব্যবহৃত হয়।

13. **Market basket analysis is part of:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*  
    A) Classification  
    B) Regression  
    C) Clustering  
    D) Association

    answer: D — Association  
    explanation: Market Basket Analysis হলো একটি ডেটা মাইনিং টেকনিক যা Association Rule Learning-এর উপর ভিত্তি করে কাজ করে — এটি বিশ্লেষণ করে কোন পণ্যগুলো একসাথে কেনা হওয়ার সম্ভাবনা বেশি (যেমন: যারা ব্রেড কেনে তারা ৭০% ক্ষেত্রে বাটারও কেনে)। এর জনপ্রিয় অ্যালগরিদম হলো Apriori এবং FP-Growth। এটি e-commerce recommendation (Amazon-এর "Customers who bought this also bought"), supermarket shelf arrangement-এ ব্যবহৃত হয়। Classification labeled data কে ভাগ করে, Regression সংখ্যাসূচক মান পূর্বাভাস দেয়, Clustering unlabeled data কে গ্রুপ করে — এগুলো Association এর কাজ নয়।

14. **Which programming language is used extensively for Artificial Intelligence (AI)?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*  
    A) C  
    B) Java  
    C) J2EE  
    D) Prolog

    answer: D — Prolog  
    explanation: Prolog (Programming in Logic) হলো ঐতিহ্যগতভাবে AI-এর জন্য ব্যাপকভাবে ব্যবহৃত একটি declarative logic programming language, যেখানে programmer facts ও rules সংজ্ঞায়িত করে এবং Prolog নিজে সমাধান খোঁজে। এটি Expert System (যেমন চিকিৎসা রোগ নির্ণয় সিস্টেম), natural language processing, theorem proving ইত্যাদিতে ব্যবহৃত হয়। J2EE হলো Java EE framework (web/enterprise), C ও Java general-purpose language। বর্তমানে Python ML/AI-এ সবচেয়ে বেশি ব্যবহৃত হলেও, এই অপশন সেটে Prolog-ই সঠিক কারণ এটি classical AI-এর জন্য specially designed।

15. **K nearest neighbor algorithm is part of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
    a) Clustering algorithm  
    b) classification algorithm  
    c) association algorithm  
    d) None of these

    answer: b — classification algorithm  
    explanation: K-Nearest Neighbor (KNN) হলো একটি simple কিন্তু কার্যকর Supervised Machine Learning অ্যালগরিদম যা Classification এবং Regression উভয় কাজে ব্যবহৃত হয়, তবে মূলত classification-এর জন্য পরিচিত। এটি কাজ করে এভাবে: একটি নতুন ডেটা পয়েন্ট আসলে training data-র মধ্যে সবচেয়ে কাছের K-টি প্রতিবেশী (neighbor) খোঁজে (Euclidean distance বা অন্য metric দিয়ে) এবং সেই K-টির মধ্যে সংখ্যাগরিষ্ঠ class-কে নতুন পয়েন্টের class হিসেবে নির্ধারণ করে। এটি "lazy learner" কারণ training-এ কোনো model তৈরি করে না, বরং সরাসরি data store করে রাখে।

16. **If the class levels of training data set are unknown in machine learning, then it is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
    a) classification  
    b) clustering  
    c) association  
    d) reinforcement learning

    answer: b — clustering  
    explanation: যখন training dataset-এ আউটপুট লেবেল বা class level জানা থাকে না (অর্থাৎ labeled data নেই), তখন তা Unsupervised Learning-এর আওতায় পড়ে এবং এই ধরনের task-কে Clustering বলা হয়। Clustering অ্যালগরিদম ডেটার মধ্যে স্বাভাবিক প্যাটার্ন ও সাদৃশ্য খুঁজে বের করে ডেটাকে অর্থবহ গ্রুপে (clusters) ভাগ করে — কোনো পূর্বনির্ধারিত লেবেল ছাড়াই। উদাহরণ: K-Means, DBSCAN, Hierarchical Clustering। Classification-এ লেবেল জানা থাকে (Supervised), Association পণ্য সম্পর্ক খোঁজে, Reinforcement Learning-এ reward system থাকে — কিন্তু unknown class level মানেই Clustering।

17. **Hill climbing search এর প্রধান সমস্যা কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
    A) Local Maxima  
    B) Infinite loop  
    C) No Solution  
    D) Slowness

    answer: A — Local Maxima  
    explanation: Hill Climbing হলো একটি heuristic search অ্যালগরিদম যা সবসময় বর্তমান অবস্থান থেকে সবচেয়ে ভালো পরবর্তী পদক্ষেপ নেয় (greedy approach)। এর প্রধান সমস্যা হলো Local Maxima — এমন একটি বিন্দু যেটি তার আশেপাশের বিন্দুগুলোর মধ্যে সর্বোচ্চ কিন্তু সম্পূর্ণ search space-এর সর্বোচ্চ (Global Maxima) নয়। একবার Local Maxima-তে পৌঁছালে অ্যালগরিদম আর এগোতে পারে না এবং সেখানেই আটকে যায়, ফলে optimal solution মিস হয়। এছাড়া Plateaus (সমতল অঞ্চল যেখানে সব দিকের মান সমান) এবং Ridges-ও সমস্যা তৈরি করে। এই সমস্যা সমাধানে Simulated Annealing বা Random Restart Hill Climbing ব্যবহার করা হয়।

18. **নিচের কোনটি Genetic algorithm এর একটি operator?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
    A) Mutation  
    B) Population  
    C) Gene  
    D) Individual

    answer: A — Mutation  
    explanation: Genetic Algorithm (GA) হলো ডারউইনের বিবর্তনবাদ (Theory of Evolution) থেকে অনুপ্রাণিত একটি optimization অ্যালগরিদম। এর তিনটি মূল Operator হলো: (১) Selection — সবচেয়ে যোগ্য সমাধান (fittest individuals) বেছে নেওয়া, (২) Crossover/Recombination — দুটি parent সমাধান মিলিয়ে নতুন offspring সমাধান তৈরি করা, (৩) Mutation — সমাধানের মধ্যে র‍্যান্ডম ছোট পরিবর্তন আনা যাতে diversity বজায় থাকে এবং local optima থেকে বের হওয়া যায়। Population (সমাধানের সমষ্টি), Gene (সমাধানের উপাদান), Individual (একটি সমাধান) হলো GA-র উপাদান বা terminology, কিন্তু operator নয় — Operator মানে যে কর্মকাণ্ড সম্পন্ন হয়।

19. **ChatGPT-এর তৈরീകারক প্রতিষ্ঠান কোনটি?** *[BPSC AP/AME 29-10-2026]*  
    ক) Google  
    খ) Microsoft  
    গ) Open AI  
    ঘ) Meta

    answer: গ — Open AI  
    explanation: ChatGPT তৈরি করেছে মার্কিন কৃত্রিম বুদ্ধিমত্তা গবেষণা প্রতিষ্ঠান OpenAI (নভেম্বর ২০২২-এ প্রথম প্রকাশিত হয়)।

20. **If a machine learning model shows 56% and 48% training and test accuracies respectively, it has:** *[BPSC AP/AME 29-10-2026]*  
    ক) Low bias and low variance  
    খ) High bias and high variance  
    গ) Low bias and high variance  
    ঘ) High bias and low variance

    answer: ঘ — High bias and low variance  
    explanation: মডেলটির training accuracy (56%) ও test accuracy (48%) উভয়ই কম (underfitting), অর্থাৎ এটির **High bias** রয়েছে; কিন্তু training ও test accuracy-র পার্থক্য কম হওয়ায় **Low variance** রয়েছে।

21. **Which one is an example of ensemble machine learning model?** *[BPSC AP/AME 29-10-2026]*  
    ক) Ada Boost  
    খ) SVM  
    গ) Linear Regression  
    ঘ) Logistic Regression

    answer: ক — Ada Boost  
    explanation: `AdaBoost` (Adaptive Boosting) হলো একটি ensemble machine learning মডেল যা একাধিক দুর্বল learner-কে একত্রিত করে শক্তিশালী মডেল তৈরি করে।

22. **Which one is an example of deep-learning model?** *[BPSC AP/AME 29-10-2026]*  
    ক) SVM  
    খ) Naive Bayes  
    গ) Linear Regression  
    ঘ) CNN

    answer: ঘ — CNN  
    explanation: `CNN` (Convolutional Neural Network) হলো একটি deep-learning মডেল, যা মূলত ইমেজ প্রসেসিং ও কম্পিউটার ভিশনে ব্যবহৃত হয়।

23. **Which one is a hyperparameter of linear regression?** *[BPSC AP/AME 29-10-2026]*  
    ক) Learning rate  
    খ) Alpha(\alpha)  
    গ) Number of neighbors  
    ঘ) L1/L2 regularization

    answer: ক — Learning rate  
    explanation: Gradient Descent-এর মাধ্যমে Linear Regression মডেল প্রশিক্ষণের ক্ষেত্রে `Learning rate` একটি গুরুত্বপূর্ণ hyperparameter যা প্রতিটি ধাপে weight আপডেটের পরিমাণ নির্ধারণ করে।

24. **Which one is an unsupervised learning model?** *[BPSC AP/AME 29-10-2026]*  
    ক) SVM  
    খ) KNN  
    গ) Linear Regression  
    ঘ) K-means clustering

    answer: ঘ — K-means clustering  
    explanation: `K-means clustering` হলো একটি unsupervised learning মডেল যা লেবেলবিহীন ডেটাকে সাদৃশ্যের ভিত্তিতে ক্লাস্টারে ভাগ করে। SVM, KNN ও Linear Regression হলো supervised learning মডেল।

25. **Which one is a dummy classifier?** *[BPSC AP/AME 29-10-2026]*  
    ক) Linear Regression  
    খ) KNN  
    গ) SVM  
    ঘ) Zero-R

    answer: ঘ — Zero-R  
    explanation: `Zero-R` (Zero Rule) হলো একটি সহজতম baseline বা dummy classifier যা ইনপুট ফিচার উপেক্ষা করে কেবল সবচেয়ে ঘন ঘন আসা (majority) শ্রেণিটি predict করে।

26. **Which metric is the harmonic mean of precision and recall?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ROC  
   B) AUC  
   C) F1-score  
   D) MSE

   answer: C — F1-score  
   explanation: F1 = 2 × (precision × recall) / (precision + recall).

27. **Which model architecture is the foundation of modern large language models?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Decision Tree  
   B) CNN  
   C) Transformer  
   D) K-means

   answer: C — Transformer  
   explanation: Transformers use attention mechanisms to process relationships among tokens and are the basis of most modern LLMs.

28. **Which decoding parameter generally controls the randomness of LLM output?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Epoch  
   B) Batch size  
   C) Temperature  
   D) Learning rate

   answer: C — Temperature  
   explanation: Higher temperature generally makes output more varied; lower temperature makes it more predictable.

29. **What is a major security risk when using LLMs with external tools?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Data normalization  
   B) Model quantization  
   C) Prompt injection  
   D) Tokenization

   answer: C — Prompt injection  
   explanation: Malicious instructions in user input or retrieved content may manipulate a model into unintended behavior or tool use.
