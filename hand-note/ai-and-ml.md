# AI & Machine Learning — Hand Note

Source: `all-previous-year-answer/written-answers/ai-and-ml.md` and `all-previous-year-answer/mcq-answers/ai-and-ml.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Supervised, Unsupervised & Reinforcement Learning (2, 10)](#supervised-unsupervised--reinforcement-learning-2-10)
2. [Neural Networks & Deep Learning (ANN, Activation, CNN, RNN, LSTM) (2, 9)](#neural-networks--deep-learning-ann-activation-cnn-rnn-lstm-2-9)
3. [AI Basics, History & Programming Languages (3, 7)](#ai-basics-history--programming-languages-3-7)
4. [Model Evaluation, Validation & Hyperparameters (2, 5)](#model-evaluation-validation--hyperparameters-2-5)
5. [Generative AI, GPT & Large Language Models (2, 4)](#generative-ai-gpt--large-language-models-2-4)
6. [Machine Learning Basics & Applications (2, 3)](#machine-learning-basics--applications-2-3)
7. [AI Search & Game Playing (Informed, Hill Climbing, Alpha-Beta) (1, 2)](#ai-search--game-playing-informed-hill-climbing-alpha-beta-1-2)
8. [Intelligent Agents & PEAS (0, 2)](#intelligent-agents--peas-0-2)
9. [Decision Tree (0, 2)](#decision-tree-0-2)
10. [Association Rule Learning (Market Basket, Apriori) (1, 1)](#association-rule-learning-market-basket-apriori-1-1)
11. [K-Nearest Neighbors (KNN) (1, 0)](#k-nearest-neighbors-knn-1-0)
12. [Genetic Algorithm (1, 0)](#genetic-algorithm-1-0)
13. [Dimensionality Reduction (PCA) (1, 0)](#dimensionality-reduction-pca-1-0)
14. [Overfitting & Underfitting (0, 1)](#overfitting--underfitting-0-1)
15. [Clustering (K-Means & Hierarchical) (0, 1)](#clustering-k-means--hierarchical-0-1)
16. [Ensemble Learning (Bagging, Boosting, Weak vs Strong Learner) (0, 1)](#ensemble-learning-bagging-boosting-weak-vs-strong-learner-0-1)

# TOPIC which may come in future exam

1. [Linear & Logistic Regression](#linear--logistic-regression-0-0)
2. [Expert Systems & Rule-Based Systems](#expert-systems--rule-based-systems-0-0)
3. [Natural Language Processing (NLP)](#natural-language-processing-nlp-0-0)
4. [Gradient Descent & Backpropagation](#gradient-descent--backpropagation-0-0)
5. [Bias–Variance Trade-off](#biasvariance-trade-off-0-0)
6. [Support Vector Machine (SVM)](#support-vector-machine-svm-0-0)
7. [Naive Bayes Classifier](#naive-bayes-classifier-0-0)
8. [Explainable AI (XAI) & the Black-Box Problem](#explainable-ai-xai--the-black-box-problem-0-0)
9. [Knowledge Representation & Logic in AI](#knowledge-representation--logic-in-ai-0-0)
10. [Computer Vision & CNN](#computer-vision--cnn-0-0)
11. [Feature Engineering & Data Preprocessing](#feature-engineering--data-preprocessing-0-0)
12. [AI Ethics, Bias & Fairness](#ai-ethics-bias--fairness-0-0)

---

## Supervised, Unsupervised & Reinforcement Learning (2, 10)

### What is machine learning learning from?
Machine learning (ML) is a part of AI. The system learns from data and makes decisions with little human help. The three main ways of learning are supervised, unsupervised and reinforcement learning.

### Supervised learning
- The model learns from **labelled data**. Every input already has the correct answer attached. It works like a teacher checking the student.
- The model learns a rule `y = f(x)` and then predicts the answer for new, unseen data.
- Two problem types:
  - **Classification:** the answer is a category (spam / not spam, diabetic / not diabetic).
  - **Regression:** the answer is a number (house price, stock price).
- Algorithms: Logistic Regression, Linear Regression, Decision Tree, Random Forest, KNN, Naive Bayes, SVM, Neural Networks.
- Examples: spam filter, medical diagnosis, fraud detection, stock forecast.
- Drawback: labelling large data costs time and money.
- **Exam trick:** "Given patient features with known diabetic / not-diabetic labels" → **supervised**, because labels exist and the output is a class.

### Unsupervised learning
- The data has **no labels**. The model finds hidden structure by itself. No teacher.
- Three types:
  - **Clustering:** group similar items (K-Means, DBSCAN, Hierarchical).
  - **Association rule learning:** find items that go together (Apriori, FP-Growth).
  - **Dimensionality reduction:** keep fewer features but the same information (PCA, ICA).
- Examples: customer segmentation, anomaly detection, market basket analysis.
- Drawback: results are hard to check because there is no "right answer".
- **Exam trick:** "class labels of the training set are unknown" → **clustering** (unsupervised).

### Reinforcement learning (RL)
- An **agent** acts in an **environment**. It gets a **reward** for good actions and a **penalty** for bad ones. It learns by **trial and error** to collect the maximum total reward.
- Main goal of RL: **learn the best actions by trial and error** to maximise long-term reward.
- Key terms:

| Term | Meaning |
|---|---|
| Agent | The decision maker |
| Environment | The world the agent lives in |
| State | Current situation |
| Action | A move the agent can make |
| Reward | Feedback after an action |
| Policy | Rule that maps state → action |
| Value function | Long-term benefit of a state |

- Working loop: observe state → choose action by policy → environment gives new state and reward → agent updates its knowledge → repeat. It must balance **exploration** (try new things) and **exploitation** (use what is known).
- The problem is modelled as a **Markov Decision Process (MDP)**.
- **Q-learning update:** `Q(s,a) = Q(s,a) + α [ r + γ · max Q(s',a') − Q(s,a) ]` where α = learning rate and γ = discount factor.
- Algorithms: Q-learning, SARSA, Deep Q-Network (DQN).
- Types of reinforcement: **positive** (add a reward) and **negative** (remove something unpleasant).
- Uses: games (chess, Go, AlphaGo), robots, self-driving cars, traffic-signal control.
- Weak points: needs lots of computing, reward design is hard, hard to debug.

### Full comparison

| Point | Supervised | Unsupervised | Reinforcement |
|---|---|---|---|
| Data | Labelled | Unlabelled | No fixed data; experience from environment |
| Feedback | Correct answer | None | Reward / penalty |
| Problem | Classification, regression | Clustering, association | Sequential decisions |
| Goal | Predict accurately | Find hidden patterns | Maximise total reward |
| Algorithms | SVM, Decision Tree, NN | K-Means, PCA | Q-learning, SARSA |
| Example | Spam filter | Customer groups | Robot, game AI |

### Two more learning types (good for "other" questions)
- **Semi-supervised:** small labelled data + large unlabelled data. Used when labelling is costly.
- **Self-supervised:** the model makes its own labels from raw data (BERT, GPT pre-training).

### Federated learning (from the RL / DL / FL question)
- Model is trained **on each user's device**. Only the model updates go to a central server. Raw data never leaves the device.
- Steps: (1) devices download the model, (2) train locally, (3) send encrypted updates, (4) server **aggregates** them into a better model.
- Good: privacy, less data transfer, uses diverse data. Bad: network delay, different devices, uneven data quality.
- Types: horizontal (same features, different samples) and vertical (same samples, different features). Example: Google keyboard (Gboard).
- **How the three differ (RL vs DL vs FL):** RL learns from rewards with no fixed dataset. DL learns with many-layer neural networks and backpropagation on a large central dataset. FL trains across many devices without moving the data.

```mermaid
flowchart TD
  ML["Machine Learning"] --> S["Supervised: labelled data"]
  ML --> U["Unsupervised: no labels"]
  ML --> R["Reinforcement: reward and penalty"]
  S --> S1["Classification / Regression"]
  U --> U1["Clustering / Association / Dim. reduction"]
  R --> R1["Agent + Environment loop"]
```
ML has three main branches. The branch depends on what feedback the learner gets: answers, nothing, or rewards.

*Source (GfG): supervised-vs-reinforcement-vs-unsupervised, what-is-reinforcement-learning, types-of-machine-learning, collaborative-learning-federated-learning — https://www.geeksforgeeks.org/machine-learning/supervised-vs-reinforcement-vs-unsupervised/*

**Previous MCQ questions:**
- **What is the main goal of reinforcement learning?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **If the class levels of training data set are unknown in machine learning, then it is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*

**Previous Written questions:**
- **(a) Describe the following terms: 3** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 69]]*
- **What is the difference between Supervised and Unsupervised learning?** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 82]]*
- **(a) Describe the following terms:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
- **a) Define the term "Data Mining". Explain supervised and unsupervised classification with suitable example.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*
- **Briefly explain supervised learning, unsupervised learning & reinforcement learning.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1341 (ET: N/A)]*
- **(b) What is the difference between supervised and unsupervised learning? Explain with examples.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)], [SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)], [DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*
- **Given some features of diabetic patient dataset with some labeled data. From this it can be predict whether this patient is diabetic or not. Is this supervised learning or unsupervised learning problem. Explain in one sentence.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*
- **What is machine learning? Differentiate among supervised learning vs unsupervised learning vs reinforcement learning.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 339 (ET: BIBM)]*
- **Explain the concepts of Reinforcement Learning (RL), Deep Learning (DL), and Federated Learning (FL) in the context of Machine Learning. Briefly describe how each approach differs in its learning mechanism, data usage, and real-world applications.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1427 (ET: E-Zone)]*
- **Explain reinforcement learning in the field of Machine Learning?** *[BTCL Assistant Manager (Technical) 2023 compact it 593 (ET: BUET)]*

## Neural Networks & Deep Learning (ANN, Activation, CNN, RNN, LSTM) (2, 9)

### What is an Artificial Neural Network (ANN)?
An ANN is a computer model inspired by the human brain. It has many small units called **neurons** joined by **weights**. It learns patterns from data. ANNs are the base of deep learning.

### Structure of an ANN
- **Input layer:** receives raw data (pixels, numbers).
- **Hidden layer(s):** do the calculation. Each neuron takes inputs, multiplies by **weights**, adds a **bias**, and passes the sum through an **activation function**.
- **Output layer:** gives the final answer.
- **Weight:** strength of a connection. Learning means changing weights.
- **Bias:** a small shift added to the sum.
- **Single layer ANN (single perceptron):** inputs `x1, x2, x3` → weights `w1, w2, w3` → sum + bias → activation → output.
- **Biological link (not from GfG):** dendrites take input, the **axon** carries the neuron's output signal to other neurons. In an ANN the connection/output plays the axon's role: it passes the neuron's output to the neurons of the next layer.

### McCulloch–Pitts neuron (1943)
Weighted sum `y_in = Σ xi·wi`. If `y_in ≥ threshold Θ`, output 1, else 0. It can only solve **linearly separable** problems. Perceptron (1950s) had the same limit (fails on XOR). **Multi-layer perceptron (MLP)** added hidden layers and non-linear activation, and is trained by backpropagation.

### How an ANN learns (step by step)
1. Set random weights and bias; choose a learning rate α.
2. Feed the input.
3. **Forward propagation:** data moves input → hidden → output.
4. **Loss:** compare prediction with the true value (Mean Squared Error or Cross-Entropy).
5. **Backpropagation:** compute gradients and update `w = w − α × (∂Error/∂w)` (gradient descent).
6. Repeat for many **epochs**.
7. Test on new data.

### Activation function
- It is applied to the weighted sum of a neuron. **Usability:** it adds **non-linearity**. Without it, many layers collapse into one linear model and cannot learn curves, images or language.

| Function | Formula | Range | Use |
|---|---|---|---|
| Sigmoid | 1/(1+e^−x) | 0 to 1 | Binary output layer |
| Tanh | (e^x−e^−x)/(e^x+e^−x) | −1 to 1 | Hidden layers (zero-centred) |
| ReLU | max(0, x) | 0 to ∞ | Default for hidden layers, fast |
| Leaky ReLU | x, or 0.01x if x<0 | −∞ to ∞ | Fixes "dying ReLU" |
| Softmax | e^zi / Σe^zj | 0 to 1, sum = 1 | Multi-class output |

- Sigmoid and tanh suffer **vanishing gradient** in deep nets. ReLU avoids it but neurons can "die" (stuck at 0).

### Deep learning (DL)
- DL = neural networks with **many hidden layers**. It learns features **automatically** from raw data (images, audio, text).
- Needs big data and GPU/TPU. Works as a "black box" (hard to explain). Can overfit on small data.

| Point | Machine Learning | Deep Learning |
|---|---|---|
| Features | Chosen by hand | Learned automatically |
| Data | Small–medium | Very large |
| Hardware | CPU is enough | GPU / TPU |
| Training time | Short | Long |
| Best data | Structured (tables) | Unstructured (image, sound, text) |
| Interpretability | Easy | Hard |

### Types of neural networks

| Type | Idea | Use |
|---|---|---|
| Feedforward (FNN / MLP) | One-way flow | Basic classification, regression |
| CNN | Convolution + pooling + fully connected layers | Images, video |
| RNN | Loop keeps a memory of past input | Text, speech, time series |
| LSTM | RNN with gates and a cell state | Long sequences, translation |
| GRU | Simpler LSTM, fewer parameters | Speech, text |
| Autoencoder | Encoder compresses, decoder rebuilds | Compression, denoising |
| GAN | Generator vs Discriminator | Fake-but-real images |
| Transformer | Self-attention, parallel | GPT, BERT, translation |
| SOM | Unsupervised map of data | Clustering, visualisation |

- **Supervised or unsupervised?** MLP (backpropagation, labelled data) = **supervised**. Self-Organising Map is unsupervised (GfG). Hopfield network is also unsupervised (not from GfG).

### LSTM in detail
- **Why:** plain RNNs forget old information because of **vanishing gradients** (and sometimes exploding gradients).
- LSTM has a **cell state** (long-term memory) and **three gates**. Each gate uses a sigmoid (0 = block, 1 = pass):
  1. **Forget gate:** `f_t = σ(W_f·[h_{t−1}, x_t] + b_f)`. Decides what old information to throw away.
  2. **Input gate:** `i_t = σ(...)` picks what to add; a tanh layer makes candidate values `Ĉ_t`. New cell state `C_t = f_t ⊙ C_{t−1} + i_t ⊙ Ĉ_t`.
  3. **Output gate:** `o_t = σ(...)`, then `h_t = o_t ⊙ tanh(C_t)`. Decides what goes out as the hidden state.
- Uses: translation, speech-to-text, stock and weather forecast, fraud detection.
- Cost: higher computation than RNN.

### CNN in short
Convolution layers detect edges and patterns. Pooling shrinks the data. Fully connected layers decide the class. Uses: image classification, object detection, medical imaging, self-driving.

### Advantages and limits of ANN
- Good: handles noisy or incomplete data, fast after training, learns complex patterns.
- Bad: overfits, needs lots of data, slow and costly to train, hard to explain.

```mermaid
flowchart LR
  I["Input layer"] --> H1["Hidden layer 1"]
  H1 --> H2["Hidden layer 2"]
  H2 --> O["Output layer"]
  O --> L["Loss"]
  L -->|"backpropagation"| H2
```
Data goes forward to make a prediction. The error goes backward to fix the weights.

*Source (GfG): artificial-neural-networks-and-its-applications, types-of-neural-networks, activation-functions-neural-networks, deep-learning-introduction-to-long-short-term-memory, difference-between-machine-learning-and-deep-learning, introduction-deep-learning — https://www.geeksforgeeks.org/deep-learning/artificial-neural-networks-and-its-applications/*

**Previous MCQ questions:**
- **What s the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which of the following neural networks uses supervised learning?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*

**Previous Written questions:**
- **(c) What is activation function in Deep Neural Network? What is the usability of this?** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 70]]*
- **(c) What is activation function in Deep Neural Network? What is the usability of this?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
- **What does the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*
- **Write difference between machine learning and deep learning.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*
- **What is Deep learning?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **What is Artificial Neural Network (ANN)? Difference between deep learning technique and Traditional machine learning technique.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*
- **Write LSTM gates name in AI.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 858 (ET: N/A)]*
- **Draw the single layer of ANN.** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*
- **What is artificial Neural Network (ANN)? Based on ANN, describe input & hidden layer, weight and activation function.** *[ICT Ministry Assistant Programmer 2017 compact it 1237-1238 (ET: N/A)]*

## AI Basics, History & Programming Languages (3, 7)

### What is Artificial Intelligence?
AI is the technology that lets machines do tasks that normally need human intelligence: learning, reasoning, decision making, seeing, understanding language. In simple words: **making a machine intelligent** (this is the correct choice in the MCQ "What is AI?").

### Key ideas
- AI simulates human thinking by **learning** and **reasoning**.
- It finds patterns in large data and improves with experience and feedback.
- Example: a spam filter reads the email → compares with learned patterns → predicts spam or not → moves it to the right folder.

### How AI works (5 steps)
1. Collect data. 2. Learn patterns with algorithms. 3. Train a model (adjust parameters). 4. Decide on new inputs. 5. Improve with feedback (mainly in reinforcement learning).

### AI, ML, DL – how they relate
- **AI** is the big idea. **Machine learning** is a subset of AI. **Deep learning** is a subset of ML.
- **Generative AI** creates new text, images, audio. **NLP** understands human language.
- Warning for T/F: "Machine learning is a subset of *cloud computing*" is **false**. ML is a subset of AI.

### Types of AI
| By capability | Meaning |
|---|---|
| Narrow (weak) AI | One task only (speech recognition, recommendation). All real AI today. |
| General AI | Human-level ability in many areas. Only theory. |
| Super AI | Better than humans. Hypothetical. |

| By function | Meaning |
|---|---|
| Reactive machines | Only react to the present input, no memory |
| Limited memory | Use past data to decide |
| Theory of mind | Understands human emotions and beliefs (theory) |
| Self-aware | Has consciousness (hypothetical) |

### History of AI (timeline)
| Period | Event |
|---|---|
| 1943 | McCulloch–Pitts artificial neuron |
| 1950 | **Alan Turing** paper "Computing Machinery and Intelligence"; proposed the **Turing Test** |
| 1956 | **John McCarthy** coined "Artificial Intelligence" at the **Dartmouth Conference**. AI became a field |
| 1960s–70s | ELIZA chatbot, first industrial robot; limits led to the first **AI winter** |
| 1980s | **Expert systems**; backpropagation became popular |
| 1990s | Machine learning era (decision trees, SVM, neural nets). **IBM Deep Blue beat chess champion Garry Kasparov** |
| 2000s–2010s | **Deep learning** revolution |
| Recent | **Transformers**, large language models, ChatGPT |

- **Father of AI:** **John McCarthy** (coined the term; also invented **LISP** in 1958).
- **Turing Test:** a machine passes if a human judge cannot tell it from a human in conversation. Intelligence cannot be judged by one test alone, so "intelligence can only be measured by an intelligence test" is a weak claim (the T/F question says intelligence is linked to other fields, which is true).
- **Enigma (not from GfG):** **Alan Turing** is the person credited for breaking the German Enigma codes in World War II. His ideas are seen as a base of modern computing and AI.
- **Deep Blue:** an IBM chess-playing computer. Search + evaluation, not learning. (Deep Blue fact is from the GfG search summary.)

### Knowledge and its computer representation (Bangla question "Knowledge কী?")
- **Knowledge** = facts, rules and experience about a subject that lets an agent decide.
- Flow to put human knowledge into a computer: Human expert → **knowledge acquisition** → choose a representation (rules, semantic network, frames, logic) → store in **knowledge base** → **inference engine** reasons on it → answer to user.
- More on representation types is in the "Knowledge Representation" topic.

### Programming languages for AI
| Language | Why used |
|---|---|
| **Python** | Simple, huge libraries (NumPy, scikit-learn, TensorFlow). Most used today |
| **Prolog** | Logic programming. Pattern matching, tree structures, automatic **backtracking**. Expert systems, medical projects |
| **LISP** | Invented 1958 by John McCarthy. Symbolic processing, quick prototyping, garbage collection |
| **R** | Statistics and data analysis |
| **Java** | Search algorithms, neural networks, easy debugging, large projects |
- MCQ trap: if **Prolog** is in the options with C, Java, J2EE, the classic answer is **Prolog**. If Python is present with them, Python is the most used today.

### Advantages, applications, challenges
- Good: automates repeated work, faster decisions, personalised service, works 24/7.
- Uses: healthcare, retail, chatbots, manufacturing, finance (fraud detection).
- Challenges: data privacy, **bias** from bad data, lack of transparency, job loss, ethics.

```mermaid
flowchart TD
  AI["Artificial Intelligence"] --> ML["Machine Learning"]
  ML --> DL["Deep Learning"]
  DL --> GEN["Generative AI / LLM"]
  AI --> ES["Expert Systems"]
  AI --> NLP["NLP, Vision, Robotics"]
```
Each inner box is a smaller part of the box that contains it.

*Source (GfG): artificial-intelligence-an-introduction, evolution-of-ai, top-programming-languages-for-artificial-intelligence — https://www.geeksforgeeks.org/artificial-intelligence-an-introduction/. Turing–Enigma point is not from GfG.*

**Previous MCQ questions:**
- **Which language uses in AI?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **What is Artificial Intelligence?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **Which programming language is used extensively for Artificial Intelligence (AI)?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*

**Previous Written questions:**
- **AI related Question [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*
- **ক) Deep Blue কী?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 331]]*
- **What is Artificial Intelligence?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*
- **Intelligence can not be measured only by intelligence test because it is related to other subjects. (True or False)** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*
- **What is the father of AI?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **(i) ‘Knowledge’ কী? Human Knowledge কে Computer এ প্রকাশ করার একটি flow diagram দেখান।** *[BPSC Assistant Network Engineer 2020 compact it 952 (ET: N/A)]*
- **Who is Largely credited for breaking the German Enigma codes that provided a foundation for artificial intelligence?** *[Sadharan Bima Corporation Programmer/ AP/AME 2020 compact it 1002 (ET: DU)]*

## Model Evaluation, Validation & Hyperparameters (2, 5)

### Train, validation and test sets
| Point | Training set | Validation set | Test set |
|---|---|---|---|
| Purpose | Learn patterns, fit weights | Tune hyperparameters, choose model | Final unbiased score |
| Weights updated? | Yes, many times | No | No |
| Used | Every epoch | Many times while experimenting | **Once** at the very end |
| Size | Largest (60–70%) | 15–20% | 15–20% |
| Risk if misused | Overfitting | Validation overfitting (leakage) | Fake high score |

**Role of the validation set:** it guides model choice and hyperparameter tuning (learning rate, tree depth), enables **early stopping**, and warns about overfitting, **without touching the test data**. A common split is 80/10/10 or 70/15/15.

**Test vs validation difference:** validation is used *during development* to make decisions. Test is used *after all decisions* only to report performance.

### Model parameters vs hyperparameters
| Point | Parameters | Hyperparameters |
|---|---|---|
| Set by | Learned from data | Set by human **before** training |
| Examples | Weights, bias, slope, intercept | Learning rate, epochs, number of layers, `k` in KNN/K-Means |
| Found by | Optimisation (gradient descent) | Tuning: **Grid search**, Random search, Bayesian |
- MCQ: "hyperparameter" = a value set before training that controls how the model is built/learned (the given answer: parameters that define the structure of the model). It is **not** learned by the model.

### Cross-validation
- Checks how a model performs on unseen data. Split data into parts, train on some, test on others, repeat and **average**.
- **Holdout:** one split (70/30, 80/20). Fast but can be unlucky.
- **K-fold:** `k` equal folds. Train on k−1, test on 1, repeat k times. Usually k = 5 or 10.
- **Stratified k-fold:** each fold keeps the same class ratio (for imbalanced data).
- **LOOCV (leave-one-out):** k = number of samples. Low bias, high variance, very slow.
- 5-fold example with 25 rows: test rows [0–4], then [5–9], [10–14], [15–19], [20–24]. Everything else trains each time.
- Good: reliable estimate, uses all data, reduces overfitting risk. Bad: slow. Too few folds → high bias, too many → high variance.
- **How to check reliability of a model:** hold-out test set, k-fold cross-validation, confusion-matrix metrics, compare train vs test scores (a big gap means overfit), tune with validation set.

### Confusion matrix (binary)
| | Predicted Positive | Predicted Negative |
|---|---|---|
| **Actual Positive** | TP | FN (Type II error) |
| **Actual Negative** | FP (Type I error) | TN |

| Metric | Formula | Meaning |
|---|---|---|
| Accuracy | (TP+TN)/(TP+TN+FP+FN) | Overall correct |
| Precision | TP/(TP+FP) | Of predicted positives, how many are right |
| Recall (Sensitivity) | TP/(TP+FN) | Of real positives, how many found |
| Specificity | TN/(TN+FP) | Real negatives found |
| F1 score | 2·P·R/(P+R) | Balance of precision and recall |

- Use **recall** when missing a positive is costly (cancer test). Use **precision** when a false alarm is costly (spam).
- Accuracy misleads on **imbalanced** data.

**Worked example (from the question):** TP=560, TN=330, FP=60, FN=50, total = 1000.
- Accuracy = 890/1000 = **0.89**
- Precision = 560/620 = **0.9032**
- Recall = 560/610 = **0.9180**
- F1 = 2×0.9032×0.9180 / (0.9032+0.9180) ≈ **0.9105**

### Loss / objective function for binary classification
- Model: `p = σ(w1·f1 + w2·f2 + w3·f3 + b)` (logistic regression, sigmoid).
- **Objective:** maximise the likelihood of the data. Same as minimising the **binary cross-entropy (log loss):**
  `L = −(1/n) Σ [ yi·ln(pi) + (1−yi)·ln(1−pi) ]`
- Minimise it with **gradient descent**. Gradient for each weight: `Σ (yi − pi)·xij` (with the sign for descent). Add L1/L2 regularisation if needed.

```mermaid
flowchart LR
  D["All data"] --> TR["Training set"]
  D --> VA["Validation set"]
  D --> TE["Test set"]
  TR --> M["Train model"]
  VA --> T["Tune hyperparameters"]
  T --> M
  M --> TE
```
Train to learn, validate to tune, test once to report the final score.

*Source (GfG): training-vs-testing-vs-validation-sets, difference-between-model-parameters-vs-hyperparameters, cross-validation-machine-learning, confusion-matrix-machine-learning, understanding-logistic-regression — https://www.geeksforgeeks.org/machine-learning/cross-validation-machine-learning/*

**Previous MCQ questions:**
- **What does cross-validation mean in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*
- **What does the term 'hyperparameter' refer in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*

**Previous Written questions:**
- **Write down the Role of Validation set in ML.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*
- **(b) Given following values:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
- **b) How can we validate and check reliability of a machine learning model?** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*
- **You are a designing a machine learning model for a binary classification problem. The model has three features: f1, f2, f3. Derive the objective and loss function for this problem.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 746 (ET: N/A)]*
- **Write down the difference between test set and validation set.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*

## Generative AI, GPT & Large Language Models (2, 4)

### Generative AI
- Generative AI creates **new content** (text, images, music, code, video) by learning patterns from data. **Discriminative** AI only classifies or predicts.
- Model types:
  - **Transformers / autoregressive** (GPT): predict the next token using **self-attention**.
  - **Diffusion models:** start from noise and remove it step by step to make an image.
  - **VAE:** encode data to a hidden space, then decode.
  - **GAN:** generator vs discriminator compete. Sharp images, unstable training.
  - **Encoder–decoder:** translation, summary, image captions.
- Adapting a model: **fine-tuning** (LoRA, QLoRA, PEFT), **RLHF** (reinforcement learning from human feedback), distillation.
- **RAG (Retrieval-Augmented Generation):** first fetch relevant documents, then answer using them. This reduces **hallucination** (made-up facts).
- Good: speeds up work, personal content, easy for non-experts. Bad: wrong or biased output, costly compute, deepfakes, privacy and copyright problems.

### Large Language Model (LLM)
- An LLM is a huge deep-learning model trained on lots of text. Core job: **predict the next token** from the previous tokens.
- Work in 5 steps: **tokenisation** → **embeddings** (numbers for tokens) → **Transformer blocks** with **self-attention** → next-token prediction → repeat until the reply is complete.
- Self-attention: lets the model see which words matter to each other (in "The animal crossed the road because it was tired", "it" points to "animal").
- LLM ⊂ Generative AI. LLM = text-focused.
- Examples: GPT (OpenAI), Gemini (Google), Claude (Anthropic), Llama (Meta).
- Skills: zero-shot and few-shot learning (do new tasks with no or few examples). Uses: chatbots, code help, translation, summary, Q&A.
- Limits: very costly to train (weeks or months), needs huge data, high energy use, can spread bias and false information.

### GPT and ChatGPT
- **GPT = Generative Pre-trained Transformer** (not "General Pre-trained…", not "Generative Program Technology"). *Generative* = creates text. *Pre-trained* = learned first on huge text. *Transformer* = the architecture.
- **ChatGPT** is an **AI chatbot** by **OpenAI**, built on GPT models. It answers a prompt with human-like text.
- **Pros of ChatGPT** *(not from GfG)*: fast answers, 24/7, helps writing, coding and learning, many languages, easy to use.
- **Cons of ChatGPT** *(not from GfG)*: can be wrong or invent facts (hallucination), may show bias, knowledge may be old or limited, privacy risk if you share secrets, can be used to cheat or spread misinformation.
- **LLM full form:** Large Language Model.

### Government citizen-service chatbot (scenario question)
How Generative AI can help: (1) answer citizen questions in natural language, (2) **summarise** long policy documents, (3) draft replies and forms, (4) translate between Bangla and English, (5) use **RAG** on official documents so answers are correct. Safety: human review, data privacy, no personal-data leaks, bias checks, log and audit answers, clear disclaimer.

```mermaid
flowchart LR
  P["User prompt"] --> T["Tokenise"]
  T --> E["Embeddings"]
  E --> X["Transformer blocks: self-attention"]
  X --> N["Predict next token"]
  N --> R["Reply text"]
```
An LLM turns text to numbers, understands context with attention, and builds the reply one token at a time.

*Source (GfG): what-is-generative-ai, large-language-model-llm, large-language-model-llm-tutorial (GPT/ChatGPT pros and cons not covered there — marked "not from GfG") — https://www.geeksforgeeks.org/artificial-intelligence/what-is-generative-ai/*

**Previous MCQ questions:**
- **GPT stands for-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 18 (ET: BIBM)]*
- **What is ChatGPT?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*

**Previous Written questions:**
- **Imagine a government agency is developing an AI-based citizen service chatbot that can automatically generate responses, summarize documents, and provide policy information to citizens. Explain how Generative AI can be used to power such a system, and how Explainable AI (XAI) techniques can ensure that its responses are transparent, reliable, and accountable.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1428 (ET: E-Zone)]*
- **b) Briefly discuss "Generative Artificial Intelligence (GAI)" & "Large Language Models (LLMs)".** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1346 (ET: N/A)]*
- **LLM stands for __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is ChatGPT? Write down the Pros and cons of ChatGPT.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 521 (ET: MIST)]*

## Machine Learning Basics & Applications (2, 3)

### What is machine learning?
Machine learning lets computers **learn from data** and make decisions **without being explicitly programmed** for every rule. It finds patterns in data and uses them to predict.
- **Teaching a computer by example** (not explicit code) = **supervised learning**.

### Why do we need ML?
1. Solve problems too hard for fixed rules (image, speech, translation).
2. Process very large data (fraud, traffic, demand forecast).
3. Automate boring work (spam filter, chatbot, invoices).
4. Personalise (music and product suggestions).

### The learning process (5 steps)
1. **Data:** collect good, relevant data.
2. **Algorithm:** choose one (classification, regression, clustering).
3. **Training:** the algorithm learns patterns and builds a **model**.
4. **Prediction:** the model works on new data.
5. **Evaluation:** test on unseen data.

- MCQ "Which is **not** part of the learning phase?" → **Model**. Collecting data, training data and the algorithm are steps; the **model is the output** of the learning phase.

### ML vs AI vs DL vs cloud
- AI ⊃ ML ⊃ DL. ML is **not** a subset of cloud computing (that T/F statement is false). Cloud can only host ML.

### Common applications (name three)
| Area | Use |
|---|---|
| Daily life | Netflix / YouTube recommendation, spam filter, voice assistant, face unlock |
| Healthcare | Disease detection from X-ray and scans |
| Banking | Fraud and unusual-spending detection |
| Transport | Self-driving cars, traffic optimisation |
| Shopping | Amazon product suggestions |
| Security | Phishing and malware detection |

### Advantages and challenges
- Good: automation, works on big data, personalisation.
- Challenges: poor or biased data, **overfitting**, privacy, hard to explain, needs computing power and upkeep.

### Types (short)
Supervised, Unsupervised, Reinforcement (and semi-supervised, self-supervised). See the first topic for details.

```mermaid
flowchart LR
  A["Collect data"] --> B["Choose algorithm"]
  B --> C["Train"]
  C --> D["Model"]
  D --> E["Predict on new data"]
  E --> F["Evaluate"]
```
Data goes through training to make a model. The model is then tested on new data.

*Source (GfG): introduction-machine-learning, types-of-machine-learning, applications-of-machine-learning (search summary) — https://www.geeksforgeeks.org/machine-learning/introduction-machine-learning/*

**Previous MCQ questions:**
- **Which AI application involves teaching a computer to perform a task by example,rather than through explicit programming?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **Which one is not part of learning phase of machine learning?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*

**Previous Written questions:**
- **Machine learning is a subset of cloud computing that can be built AI-Based. (True or False).** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **What do you mean by machine learning? Name three machine learning application in our daily life?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*
- **What is Machine Learning? Mention some real-life applications.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

## AI Search & Game Playing (Informed, Hill Climbing, Alpha-Beta) (1, 2)

### Uninformed vs informed search
- **Uninformed (blind) search:** uses only the problem definition. No hint about how close the goal is. Examples: **BFS, DFS, DLS (depth-limited), IDDFS, UCS (uniform cost)**.
- **Informed (heuristic) search:** uses a **heuristic** `h(n)`, an estimate of the distance to the goal. Examples: **A\*, Greedy Best-First Search**.

| Parameter | Informed | Uninformed |
|---|---|---|
| Extra knowledge | Heuristic / evaluation function | None |
| Strategy | Follows promising paths | Explores systematically |
| Speed | Faster | Slower on big spaces |
| Efficiency | Smaller search space | Explores many useless states |
| Optimality | Optimal with a good (admissible) heuristic | Some (BFS, UCS) are optimal |
| Memory | Often more (stores heuristic and queue) | Often less |
| Best for | Large, complex problems | Small, simple problems |

- Uses: GPS routing, game AI, robot path planning, puzzle solving (8-puzzle, Sudoku), scheduling.

### Hill climbing
- A **local search**, greedy algorithm. Start at any state, move to a **better neighbour**, stop when no neighbour is better.
- Steps: (1) start with a random solution, (2) find neighbours, (3) move if better, (4) stop when nothing is better.
- Variants: **Simple** (take the first better neighbour), **Steepest-ascent** (check all neighbours, take the best), **Stochastic** (pick a random neighbour and decide by chance).
- State-space terms: **local maximum** (better than neighbours but not best overall), **global maximum**, **plateau** (flat area), **ridge**, **shoulder**.
- **Main problem = getting stuck at a local maximum** (exam answer). Others: plateau, ridge, no backtracking, depends on the start point.
- Good: very little memory, fast when direction is clear, simple. Uses: scheduling, resource allocation, hyper-parameter search.
- Fixes: random restart, **simulated annealing**.

### Game playing: Minimax
- Two players: **MAX** (wants a high score) and **MIN** (wants a low score). The game is a tree. MAX levels take the largest child, MIN levels take the smallest child. Values go up from the leaves.
- Plain minimax checks **every** node.

### Alpha-beta pruning
- An optimisation of minimax. It **cuts branches that cannot change the final decision**.
- **α** = best value MAX can already guarantee. **β** = best value MIN can already guarantee. Start `α = −∞`, `β = +∞`.
- **Prune when α ≥ β.**
- At a MAX node: `α = max(α, child)`. At a MIN node: `β = min(β, child)`.
- **Example (GfG):** Root A (MAX) has B and C (MIN). B has leaves 3, 5, 6 → B = 3. C has leaves 9, 1, 2. After C sees 9 then 1, β = 1 ≤ α = 3 → the leaf 2 is **pruned**. Answer A = 3.
- **Why better than minimax:** same result, but fewer nodes are evaluated, so it is faster, uses less memory, and can search **deeper** in the same time.
- Best case (not from GfG): with good move ordering it needs about `b^(d/2)` nodes instead of `b^d`.
- Limits: still costly for huge trees; needs good move ordering and a good evaluation function.
- Uses: chess, checkers, Othello, tic-tac-toe.

```mermaid
flowchart TD
  S["Search algorithms"] --> U["Uninformed: BFS, DFS, UCS, IDDFS"]
  S --> I["Informed: A*, Greedy Best-First"]
  S --> L["Local: Hill Climbing"]
  S --> G["Game: Minimax + Alpha-Beta"]
```
Pick blind search when nothing is known, heuristic search when a distance estimate exists, local search for optimisation, and minimax for two-player games.

*Source (GfG): difference-between-informed-and-uninformed-search-in-ai, introduction-hill-climbing-artificial-intelligence, alpha-beta-pruning-in-adversarial-search-algorithms — https://www.geeksforgeeks.org/artificial-intelligence/difference-between-informed-and-uninformed-search-in-ai/. The `b^(d/2)` point is not from GfG.*

**Previous MCQ questions:**
- **Hill climbing search এর প্রধান সমস্যা কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*

**Previous Written questions:**
- **Write down the difference between informed and uninformed search algorithm.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*
- **How $\alpha$-$\beta$ pruning is better than minimax search in game planning?** *[ICT Ministry Assistant Programmer 2017 compact it 1243 (ET: N/A)]*

## Intelligent Agents & PEAS (0, 2)

### What is an agent?
An **agent** is anything that **senses** its environment through **sensors** and **acts** on it through **actuators**. An **intelligent agent** chooses actions to reach a goal. (The incomplete question "an artificial intelligence agent is an entity that continuously reviews its environment…" is describing exactly this: perceive → decide → act.)

### PEAS framework
PEAS describes the task of an agent:
- **P – Performance measure:** how success is judged.
- **E – Environment:** where the agent works.
- **A – Actuators:** what the agent uses to act.
- **S – Sensors:** what the agent uses to perceive.

| Agent | Performance | Environment | Actuators | Sensors |
|---|---|---|---|---|
| **Automated taxi** | Safe, fast, legal, comfortable trip, low fuel, profit | Roads, traffic, pedestrians, passengers | Steering, accelerator, brake, horn, signals, display | Cameras, GPS, speedometer, odometer, sonar / radar |
| **Automatic clinical test / medical diagnosis** | Correct diagnosis, healthy patient, low cost, fast report | Patient, hospital, lab, staff | Test-report display, prescription, diagnosis, alerts | Symptom inputs, patient answers, lab sensors, scans |
| Autonomous car (GfG) | Safety, comfort, efficiency | Roads, traffic | Steering, accelerator, brakes | Camera, GPS, odometer |
| Part-picking robot (GfG) | % parts placed correctly | Conveyor belt, bins | Arm, gripper | Camera, position sensors |

(The taxi and clinical-test rows are built by the same PEAS pattern; they are typical textbook answers — write them in your own words in the exam.)

### Types of agents
| Type | How it decides | Example |
|---|---|---|
| **Simple reflex** | Current input + IF-THEN rules, no memory | Traffic light |
| **Model-based reflex** | Keeps an internal model of the world (handles partly-seen worlds) | Robot vacuum |
| **Goal-based** | Plans actions to reach a goal | Delivery route planner |
| **Utility-based** | Picks the outcome with the highest "happiness" (utility) | Portfolio manager |
| **Learning agent** | Improves from experience | Chatbot that gets better |
| Multi-agent system | Many agents cooperate or compete | Warehouse robots |
| Hierarchical agent | High-level goals split to low-level tasks | Drone fleet |

### Environment properties (common exam add-on, not from GfG)
Fully vs partially observable, deterministic vs stochastic, episodic vs sequential, static vs dynamic, discrete vs continuous, single vs multi-agent.

```mermaid
flowchart LR
  ENV["Environment"] -->|"percepts via sensors"| AG["Agent (decides)"]
  AG -->|"actions via actuators"| ENV
```
The agent runs a loop: perceive, decide, act, and the environment changes.

*Source (GfG): types-of-agents-in-ai, understanding-peas-in-artificial-intelligence — https://www.geeksforgeeks.org/artificial-intelligence/types-of-agents-in-ai/. Taxi / clinical PEAS rows and the environment properties list are not from GfG.*

**Previous Written questions:**
- **An artificial intelligence is an agent is an entity that continuously revious its enviornment.....** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 449 (ET: BUET)]*
- **Write PEAS for (a) Auto taxi (b) Automatic clinical test.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 457 (ET: BUET)]*

## Decision Tree (0, 2)

### What is a decision tree?
A decision tree is a **supervised** learning algorithm for **classification and regression**. It works like a **flowchart**: each step asks a question about a feature until a final answer is reached.

### Parts of a tree
- **Root node:** the first question (the best feature).
- **Internal node:** a test on one attribute.
- **Branch:** one outcome of the test (an attribute value).
- **Leaf node:** the final answer (class label or number).

### How it is built
1. Put all training data at the root.
2. Choose the **best attribute** using a splitting measure.
3. Split the data into subsets by that attribute.
4. Repeat for each subset (**recursive splitting**).
5. Stop when a subset is pure (one class), no attributes remain (use majority vote), or no data remains (use parent's majority).

### Splitting measures
- **Entropy:** `H(S) = −Σ p(i)·log2 p(i)`. 0 = pure, highest when classes are equal.
- **Information Gain:** `Gain(S, A) = Entropy(S) − Σ (|Sv|/|S|)·Entropy(Sv)`. Pick the attribute with the **highest gain**.
- **Gini Index:** `Gini = 1 − Σ pi²`. 0 = pure, 0.5 = worst for two classes. Faster than entropy.
- **Worked entropy:** set {a,a,a,b,b,b,b,b} → p(a)=3/8, p(b)=5/8 → `H = −(0.375·log2 0.375 + 0.625·log2 0.625) = 0.954`.

### Example (weather → activity)
Root: Outlook. Sunny → ask Humidity (High → Swimming, Normal → Hiking). Cloudy → Hiking. Rainy → Stay inside. New day "Sunny + High humidity" → **Swimming**.

Another example: Income > 50k? → Age > 30? → Previous purchase? → Purchase / No purchase.

### Advantages
- Easy to read and explain (white-box).
- Handles classification and regression.
- Needs little data preparation (no scaling).

### Disadvantages
- Can **overfit** (grows too deep). Fix by **pruning** or limiting depth (not from GfG).
- Small data change can change the whole tree (unstable).
- Gini may favour equal-size splits.
- Many trees together (Random Forest) give better accuracy.

```mermaid
flowchart TD
  R["Outlook?"] -->|"Sunny"| H["Humidity?"]
  R -->|"Cloudy"| C["Hiking"]
  R -->|"Rainy"| Y["Stay inside"]
  H -->|"High"| S["Swimming"]
  H -->|"Normal"| K["Hiking"]
```
Each question splits the data. Leaves hold the final decision.

*Source (GfG): decision-tree-introduction-example (and search summary of decision-tree-algorithms). Pruning point is not from GfG. — https://www.geeksforgeeks.org/machine-learning/decision-tree-introduction-example/*

**Previous Written questions:**
- **Decisiontree model in Machine Learning.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*
- **(ক) Decision Tree কী? উদাহরণসহ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 605 (ET: N/A)]*

## Association Rule Learning (Market Basket, Apriori) (1, 1)

### What is it?
Association rule learning is **unsupervised**. It finds items that **occur together** in many transactions. **Market basket analysis** is the classic use (customers who buy bread also buy butter). So market basket analysis belongs to **Association** (not classification, regression or clustering).

### Key measures
| Measure | Formula | Meaning |
|---|---|---|
| **Support** | count(X) / total transactions | How often the itemset appears |
| **Confidence** | support(X∪Y) / support(X) | If X is bought, chance Y is bought |
| **Lift** | confidence(X→Y) / support(Y) | >1 positive link, =1 no link, <1 negative |

### Apriori algorithm (the one for market basket)
Key rule (**Apriori property**): if an itemset is infrequent, **every bigger set that contains it is also infrequent**. So we can prune.

Steps:
1. Count each single item (1-itemsets). Keep those with support ≥ **minimum support**.
2. Join frequent items into 2-itemsets. Keep the frequent ones.
3. Grow to 3-itemsets, 4-itemsets… until none is frequent.
4. From frequent sets make **rules** and keep those with confidence ≥ minimum confidence.

### Worked example (GfG)
5 transactions, items Bread, Butter, Milk. Min support 50% (3 of 5), min confidence 70%.
- 1-itemsets: Bread 4 (80%), Butter 3 (60%), Milk 4 (80%) → all frequent.
- 2-itemsets: {Bread, Butter} 40% ✗, **{Bread, Milk} 60% ✓**, {Butter, Milk} 40% ✗.
- No 3-itemset possible.
- Rules: Bread→Butter 2/4 = 50% ✗. Butter→Bread 2/3 = 66.7% ✗. **Bread→Milk 3/4 = 75% ✓.**

### Other algorithms
FP-Growth, Eclat (also association mining).

### Uses
Store shelf layout and promotions, e-commerce "bought together", food-delivery combos (Zomato, Swiggy), streaming suggestions, web-usage mining, health (symptom–disease links).

```mermaid
flowchart LR
  T["Transactions"] --> F1["Frequent 1-itemsets"]
  F1 --> F2["Frequent 2-itemsets"]
  F2 --> FN["Larger itemsets"]
  FN --> R["Rules: support, confidence, lift"]
```
Apriori grows itemsets level by level and prunes the infrequent ones early.

*Source (GfG): apriori-algorithm, association-rule (search summary) — https://www.geeksforgeeks.org/machine-learning/apriori-algorithm/*

**Previous MCQ questions:**
- **Market basket analysis is part of:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*

**Previous Written questions:**
- **Which Machine Learning Algorithm is suitable for the case of Market - Basket Analysis? Explain the steps involved.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1364 (ET: BUET)]*

## K-Nearest Neighbors (KNN) (1, 0)

### What is KNN?
KNN is a **supervised** algorithm, mostly used for **classification** (also regression). A new point gets the class that most of its **K nearest neighbours** have. So KNN is a **classification algorithm** (not clustering, not association).

### Special features
- **Lazy learner:** no training step. It stores all data and works only when a prediction is asked.
- **Non-parametric:** makes no assumption about data shape.
- **Instance-based.**

### Steps
1. Choose K.
2. Compute the distance from the new point to every training point.
3. Pick the K smallest distances.
4. **Classification:** majority vote. **Regression:** average of the K values.

### Distance formulas
- **Euclidean:** `d = √Σ(xi − yi)²`
- **Manhattan:** `d = Σ|xi − yi|`
- **Minkowski:** `d = (Σ|xi − yi|^p)^(1/p)`. p = 2 → Euclidean, p = 1 → Manhattan.

### Small example
Training: (1,2)-A, (2,3)-A, (3,4)-A, (6,7)-B, (7,8)-B. New point (4,5), K = 3. Nearest three are (3,4), (2,3), (6,7). Votes: A, A, B → **A**.

### Choosing K
- Small K → noisy, **overfits**. Large K → smooth, may **underfit**.
- Use an **odd K** for two classes (avoids ties), **cross-validation** or the **elbow method**.

### Advantages / disadvantages
- Good: simple, no training, few settings, works for classification and regression.
- Bad: slow prediction on big data, hurt by many features (**curse of dimensionality**), needs feature scaling, sensitive to noise.
- Uses: recommendation, spam detection, customer segmentation, speech recognition.

```mermaid
flowchart LR
  N["New point"] --> D["Measure distance to all points"]
  D --> K["Take K nearest"]
  K --> V["Majority vote"]
  V --> C["Predicted class"]
```
KNN just asks its closest neighbours and copies the majority.

*Source (GfG): k-nearest-neighbours (plus search summary of how-to-find-the-optimal-value-of-k-in-knn) — https://www.geeksforgeeks.org/machine-learning/k-nearest-neighbours/. Feature scaling need is not from GfG.*

**Previous MCQ questions:**
- **K nearest neighbor algorithm is part of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*

## Genetic Algorithm (1, 0)

### What is it?
A genetic algorithm (GA) is a **population-based optimisation** method inspired by **natural selection**. Good solutions "survive" and mix to make better ones. It needs **no gradient**, so it works on non-linear and complex problems.

### Terms
| Term | Meaning |
|---|---|
| **Population** | A group of candidate solutions |
| **Chromosome / Individual** | One full encoded solution |
| **Gene** | One part (variable) of a chromosome |
| **Fitness function** | Scores how good a solution is |
| **Encoding** | Binary, real-valued, or permutation |

### Genetic operators (the exam answer: selection, crossover, mutation)
- **Selection:** choose the fittest as parents. Methods: **Roulette wheel**, **Tournament**, Stochastic universal sampling.
- **Crossover:** mix two parents to make children. Types: **one-point**, **multi-point**, **uniform**, Davis order (OX1).
- **Mutation:** small random change to keep variety and avoid getting stuck. Types: **bit-flip**, swap, scramble, inversion.
- **Not operators:** *Population, Gene, Individual* are data elements, not operators. In the MCQ, **Mutation** is the operator.

### Steps
1. Create a random **population**.
2. Compute **fitness** of each.
3. **Select** parents.
4. **Crossover**.
5. **Mutate**.
6. Replace the old generation.
7. Check the stop rule: max generations, target fitness reached, no improvement, or time limit.
8. Return the best solution.

### Uses
Travelling Salesman Problem, timetable and job scheduling, feature selection, tuning neural-network weights and hyper-parameters, function optimisation.

### GA vs hill climbing (not from GfG)
Hill climbing keeps one solution and can get trapped in a local maximum. GA keeps many solutions and uses mutation to explore, so it is less likely to get trapped.

```mermaid
flowchart TD
  P["Initial population"] --> F["Fitness"]
  F --> S["Selection"]
  S --> C["Crossover"]
  C --> M["Mutation"]
  M --> N["New generation"]
  N --> F
```
The loop repeats until a stop rule is met. Each generation is usually fitter.

*Source (GfG): genetic-algorithms (dsa), crossover-in-genetic-algorithm (search summary). The GA vs hill-climbing line is not from GfG. — https://www.geeksforgeeks.org/dsa/genetic-algorithms/*

**Previous MCQ questions:**
- **নিচের কোনটি Genetic algorithm এর একটি operator?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*

## Dimensionality Reduction (PCA) (1, 0)

### What is it?
Dimensionality reduction cuts the **number of features** but keeps the **important information**. The MCQ answer for "reducing dimensionality while keeping essential characteristics" is **Principal Component Analysis (PCA)**.

### Why do it?
- Faster training, less storage.
- Less overfitting (removes extra features).
- Easier visualisation (2D/3D).
- Fights the **curse of dimensionality**.

### Two families
| | Feature selection | Feature extraction |
|---|---|---|
| Idea | **Keep** the best original features | **Make new** features from the old ones |
| Methods | Filter, Wrapper, Embedded, Missing-value ratio, Backward elimination, Forward selection, Random-forest importance | **PCA**, Factor Analysis, **ICA** |

### PCA in simple steps
1. Standardise the data.
2. Compute the **covariance matrix**.
3. Find **eigenvectors and eigenvalues**.
4. Sort by eigenvalue (largest first). These are the **principal components** (directions with the most variance).
5. Keep the top k and project the data.
- Result: new features that are **uncorrelated**, ordered by importance. PCA was introduced by **Karl Pearson (1901)**.
- PCA is **unsupervised** and linear.

### Uses
Text classification, image compression and retrieval, gene-expression analysis, intrusion detection.

### Good and bad
- Good: less time, better generalisation, easy plots.
- Bad: some information is lost, hard to choose k, too much reduction hurts accuracy, new features are hard to interpret (interpretability point not from GfG).

```mermaid
flowchart LR
  H["High-dimensional data"] --> S["Standardise"]
  S --> C["Covariance matrix"]
  C --> E["Eigenvectors + eigenvalues"]
  E --> P["Keep top-k components"]
  P --> L["Low-dimensional data"]
```
PCA rotates the axes to the directions with the most variance and drops the weak ones.

*Source (GfG): dimensionality-reduction, principal-component-analysis-pca (search summary) — https://www.geeksforgeeks.org/machine-learning/dimensionality-reduction/*

**Previous MCQ questions:**
- **What is the process of reducing the dimensionality of data while maintaining itsessential characteristics-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*

## Overfitting & Underfitting (0, 1)

### The idea
A good model is **complex enough to learn real patterns** but **not so complex that it memorises noise**.

### Underfitting
- Model is too simple. Bad on **both training and test** data.
- **High bias, low variance.**
- Causes: too simple model, too much regularisation, weak features, too little training.
- Fixes: more complex model, add features, reduce regularisation, train longer, scale features.

### Overfitting
- Model learns the training data **too well, including noise**. Great on training data, **poor on test data**.
- **Low bias, high variance.**
- Causes: model too complex, too many features, too little data, no regularisation.
- Fixes: **more data**, simpler model, **regularisation (L1/L2)**, **dropout** (neural nets), **early stopping**, remove noisy data, **cross-validation**, ensembles.

### "What happens when a machine is highly trained vs slightly trained?" (the exam question)
- **Highly trained (too long / too complex):** it **overfits**. It memorises training data and fails on new data.
- **Slightly trained:** it **underfits**. It has not learned the pattern yet and is poor on both training and test data.
- Best model sits in the middle: **good generalisation**.

| Point | Underfitting | Overfitting |
|---|---|---|
| Training error | High | Very low |
| Test error | High | High |
| Bias / variance | High / low | Low / high |
| Cause | Too simple | Too complex |
| Fix | Add complexity | Regularise, more data |

```mermaid
flowchart LR
  A["Too simple: underfit (high bias)"] --> B["Just right: good fit"]
  B --> C["Too complex: overfit (high variance)"]
```
As model complexity grows, bias falls and variance rises. Aim for the balance point.

*Source (GfG): underfitting-and-overfitting-in-machine-learning — https://www.geeksforgeeks.org/machine-learning/underfitting-and-overfitting-in-machine-learning/*

**Previous Written questions:**
- **In machine learning. What will happen, when a machine is highly trained up a slight trained up?** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 395 (ET: BUET)]*

## Clustering (K-Means & Hierarchical) (0, 1)

### What is clustering?
Clustering is **unsupervised**. It groups similar data points together without labels. If class labels are unknown, the task is clustering.

### K-Means
1. Choose **K** (number of clusters).
2. Pick K random **centroids**.
3. **Assign** each point to the nearest centroid (Euclidean distance `d = √Σ(xi − ci)²`).
4. **Update** each centroid = mean of its points `cj = (1/|Cj|) Σ xi`.
5. Repeat 3–4 until centroids stop moving.
- Goal: minimise the sum of squared distances to the centroids.
- Choose K with the **Elbow method**.
- Weak points: must know K, sensitive to first centroids and outliers, assumes round, similar-size clusters.
- Uses: customer segmentation, image compression, anomaly detection, document grouping.

### Hierarchical clustering
- Builds a **tree of clusters**. **No need to give K first.** Shown as a **dendrogram** (shorter link = more similar).
- **Agglomerative (bottom-up):** every point starts alone → merge the two closest clusters → update distances → repeat till one cluster.
- **Divisive (top-down):** start with one cluster → split repeatedly.
- **Linkage (distance between clusters):**
  - **Single:** minimum distance between any two points (long, chain-like clusters; sensitive to outliers).
  - **Complete:** maximum distance.
  - **Average:** average of all pair distances.
  - **Ward:** smallest increase in squared error.
- Bad: heavy on big data, sensitive to outliers.

### Worked example (single linkage, five points)
Question: P1(0.07,0.83), P2(0.85,0.14), P3(0.66,0.89), P4(0.49,0.64), P5(0.80,0.46). Group the first two points.
- Under single linkage the first merge is simply the **closest pair of points**. Compute Euclidean distance for all pairs:
  - P1–P2 1.041, P1–P3 0.593, P1–P4 0.461, P1–P5 0.818, P2–P3 0.774, P2–P4 0.616, P2–P5 **0.324**, P3–P4 **0.302**, P3–P5 0.452, P4–P5 0.359.
- The **smallest distance is P3–P4 = 0.302**, so the first two points grouped are **P3 and P4**.
- Next smallest is P2–P5 = 0.324, which forms the second cluster.

| | K-Means | Hierarchical |
|---|---|---|
| Need K first? | Yes | No |
| Output | Flat clusters | Dendrogram (tree) |
| Speed | Fast on big data | Slow on big data |

```mermaid
flowchart TD
  A["Each point is a cluster"] --> B["Find two closest clusters"]
  B --> C["Merge them"]
  C --> D{"One cluster left?"}
  D -->|"No"| B
  D -->|"Yes"| E["Dendrogram"]
```
Agglomerative clustering keeps merging the closest pair until everything is one tree.

*Source (GfG): hierarchical-clustering, k-means-clustering-introduction, ml-types-of-linkages-in-clustering (search summary) — https://www.geeksforgeeks.org/machine-learning/hierarchical-clustering/*

**Previous Written questions:**
- **Consider the five points: P1 (0.07, 0.83), P2 (0.85, 0.14), P3 (0.66, 0.89), P4 (0.49, 0.64), and P5 (0.80, 0.46). Group first two points considering single-linkage hierarchical clustering technique.** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 473 (ET: N/A)]*

## Ensemble Learning (Bagging, Boosting, Weak vs Strong Learner) (0, 1)

### Idea
Ensemble learning combines **many models** to get a better and more stable prediction than one model. Each single model is a **weak learner** (only a little better than guessing). The combined result is a **strong learner**.

- **Weak learner:** a simple model with modest accuracy (e.g. a shallow decision tree / "stump").
- **Strong learner:** a model with high accuracy, built by combining many weak learners.

### Bagging (Bootstrap Aggregating)
- Train models **in parallel** on different random samples taken **with replacement** (bootstrap).
- Combine: **average** (regression) or **majority vote** (classification).
- Reduces **variance** (helps against overfitting).
- Example: **Random Forest** = many decision trees + random feature choice at each node.

### Boosting
- Train models **one after another**. Each new model **fixes the errors** of the previous ones. Wrong examples get more weight.
- Combine: weighted vote / weighted sum.
- Reduces **bias**.
- Examples: **AdaBoost**, **Gradient Boosting**, **XGBoost**.

### Stacking
Different model types make predictions. A **meta-model** learns how to combine them.

| Point | Bagging | Boosting |
|---|---|---|
| Training | Parallel, independent | Sequential, dependent |
| Reduces | Variance | Bias |
| Data samples | Random bootstrap | Reweighted to focus on errors |
| Example | Random Forest | AdaBoost, XGBoost |

- Good: higher accuracy, less overfitting. Bad: slower, harder to explain.

```mermaid
flowchart LR
  D["Training data"] --> W1["Weak learner 1"]
  D --> W2["Weak learner 2"]
  D --> W3["Weak learner 3"]
  W1 --> V["Vote / average"]
  W2 --> V
  W3 --> V
  V --> S["Strong learner output"]
```
Many small models vote together. The crowd is better than one member.

*Source (GfG): types-of-ensemble-learning, bagging-vs-boosting-in-machine-learning (search summary). Weak/strong-learner definitions were thin on the fetched page and are written from general knowledge (not from GfG). — https://www.geeksforgeeks.org/machine-learning/types-of-ensemble-learning/*

**Previous Written questions:**
- **Weak and strong learner ensemble learning in Machine learning.** *[GTCL Assistant Engineer (CSE) 2022 compact it 686 (ET: BUET)]*

## Linear & Logistic Regression (0, 0)

**Why it may come:** the paper already asks "classification vs regression" and loss functions. Regression is the first supervised algorithm every syllabus lists.

### Linear regression
- Supervised. Predicts a **continuous number** by fitting the **best straight line**.
- Line: `y = mx + b` (slope m, intercept b). Simple: `h(x) = β0 + β1x`. Multiple: `h = β0 + β1x1 + … + βkxk`.
- **Cost function (MSE):** `J = (1/n) Σ (ŷi − yi)²`. **Gradient descent** changes slope and intercept to reduce J.
- **Assumptions:** linear relation, independent errors, constant error variance (homoscedasticity), normal errors, no multicollinearity, no autocorrelation.
- **Metrics:** MSE, MAE, RMSE, R² (share of variance explained, 0–1), adjusted R².
- **Regularisation:** **Lasso (L1)**, **Ridge (L2)**, **Elastic Net** (both).
- Uses: house price, sales forecast, stock trends, crop yield.
- Good: simple, fast, easy to read. Bad: only linear patterns, hurt by outliers and multicollinearity.

### Logistic regression
- Supervised **classification** (despite the name). Outputs a **probability 0–1**.
- `z = w·X + b`, then **sigmoid** `σ(z) = 1/(1 + e^−z)`. Threshold usually 0.5.
- **Log-odds:** `log[p/(1−p)] = w·X + b`.
- Trained by **Maximum Likelihood** (equal to minimising log loss / cross-entropy).
- Types: **binomial** (2 classes), **multinomial** (3+ unordered, uses softmax), **ordinal** (3+ ordered).
- Metrics: accuracy, precision, recall, F1, AUC-ROC.

| Point | Linear | Logistic |
|---|---|---|
| Output | Continuous value | Probability / class |
| Problem | Regression | Classification |
| Curve | Straight line | S-curve |
| Method | Least squares | Maximum likelihood |
| Why not use linear for classes? | Output can go below 0 or above 1 | Sigmoid keeps it in 0–1 |

```mermaid
flowchart LR
  X["Features X"] --> Z["z = w.X + b"]
  Z --> S["Sigmoid"]
  S --> P["Probability"]
  P --> C["Class by threshold 0.5"]
```
Logistic regression is a linear model followed by a sigmoid that turns the score into a probability.

*Source (GfG): ml-linear-regression, understanding-logistic-regression, ml-linear-regression-vs-logistic-regression (search summary) — https://www.geeksforgeeks.org/machine-learning/ml-linear-regression/*

## Expert Systems & Rule-Based Systems (0, 0)

**Why it may come:** the "AI & Expert Systems" section of the question bank exists, and forward/backward chaining and MYCIN are classic AI exam items.

### Definition
An expert system is an AI program that **imitates a human expert** in one field. It stores knowledge and applies rules to give advice (diagnosis, troubleshooting, planning).

### Four main components
| Component | Job |
|---|---|
| **Knowledge base** | Facts, IF-THEN rules and relationships from experts. The most important part |
| **Inference engine** | The reasoner. Matches facts with rules to derive conclusions |
| **User interface** | Lets the user enter symptoms/data and see advice |
| **Explanation module** | Shows *why* a question was asked and *how* the answer was reached |

### Inference strategies
| Strategy | Direction | Best for |
|---|---|---|
| **Forward chaining** | Data-driven: start from facts, fire rules | All input data known |
| **Backward chaining** | Goal-driven: start from a hypothesis, look for proof | Diagnosis, verification |

### Working steps
User gives input → stored as facts in working memory → inference engine finds matching rules → new facts derived → repeat until conclusion → explanation module shows reasoning.

### Famous systems
**MYCIN** (bacterial infections, 1970s), **DENDRAL** (chemical structure), **XCON** (computer configuration).

### Types by knowledge form
Rule-based (IF-THEN), frame-based, fuzzy logic, neural-network based, neuro-fuzzy.

### Expert system vs machine learning
| Point | Expert system | ML |
|---|---|---|
| Knowledge from | Human experts | Data |
| Learns by itself? | No | Yes |
| Explanation | Easy (rules) | Often black box |

### Good and uses
- Good: 24/7 expert advice, consistent, saves cost, keeps expert knowledge, works in risky places.
- Uses: medical diagnosis, fraud and credit scoring, tech support, production planning, tutoring.
- Weak: no automatic learning (see table above), needs regular knowledge updates.

```mermaid
flowchart LR
  U["User"] --> UI["User interface"]
  UI --> IE["Inference engine"]
  KB["Knowledge base"] --> IE
  IE --> EX["Explanation module"]
  IE --> UI
```
The inference engine combines the user's facts with the knowledge base and can explain its answer.

*Source (GfG): expert-systems, what-are-the-different-components-of-an-expert-system (search summary) — https://www.geeksforgeeks.org/artificial-intelligence/expert-systems/*

## Natural Language Processing (NLP) (0, 0)

**Why it may come:** chatbots and LLM questions are frequent. NLP is the natural next question ("how does a computer understand language?").

### Definition
NLP helps computers **understand, interpret and produce human language** (text and speech). It is a branch of AI.

### Steps (pipeline)
1. **Input:** text, or speech converted to text.
2. **Pre-processing:** normalisation, **tokenisation** (split into words), case folding, **stop-word removal** ("is", "the"), **lemmatisation** (back to base word).
3. **Language analysis:** part-of-speech tags, syntax, word-sense disambiguation, **named entity recognition**, sentiment.
4. **Text representation:** turn words into numbers. Counts/importance scores, **word embeddings**, **contextual embeddings**.
5. **Model training:** modern systems use neural networks.
6. **Output:** reply, translation, summary, prediction.

### Common tasks
Text classification, sentiment analysis, machine translation, NER, summarisation, question answering.

### NLU vs NLG
- **NLU** (understanding): read and get meaning. **NLG** (generation): write text. (Simple definitions; GfG page names them without detail.)

### Applications
Voice assistants (Siri, Alexa), chatbots, spam filters, auto-correct, translation, social-media sentiment, document search.

### Why NLP is hard
Ambiguity (one word, many meanings), context, sarcasm, many languages (general knowledge point, not from GfG).

```mermaid
flowchart LR
  A["Raw text / speech"] --> B["Pre-processing"]
  B --> C["Analysis: POS, NER"]
  C --> D["Embeddings"]
  D --> E["Model"]
  E --> F["Output: translation, reply"]
```
Text is cleaned, understood, turned into numbers, processed by a model, and turned back into useful output.

*Source (GfG): introduction-to-natural-language-processing-nlp — https://www.geeksforgeeks.org/nlp/introduction-to-natural-language-processing-nlp/. NLU/NLG definitions and the "hard because" line are not from GfG.*

## Gradient Descent & Backpropagation (0, 0)

**Why it may come:** questions on ANN, activation functions and loss already appear. The next step is "how does the network learn?".

### Gradient descent
- An optimisation algorithm. It **minimises the loss** by moving parameters in the direction that lowers the loss.
- **Update rule:** `w = w − α · ∂L/∂w`, `b = b − α · ∂L/∂b` (α = learning rate).
- Big α → jumps around and may not converge. Small α → very slow.

| Variant | Data per update | Speed / memory | Behaviour |
|---|---|---|---|
| **Batch** | All samples | Slow, high memory | Stable |
| **Stochastic (SGD)** | 1 sample | Fast, low memory | Noisy |
| **Mini-batch** | Small group (e.g. 64) | Balanced | Balanced |

- Problems: local minima, choice of learning rate, needs feature scaling.
- Better optimisers: **Adam**, **RMSprop**.

### Backpropagation
- The method to **compute the gradient of the loss for every weight** using the **chain rule**. Then gradient descent uses these gradients to update the weights.
- **Forward pass:** input → weighted sum + bias → activation → output. Error = (predicted − actual)².
- **Backward pass:** go from output layer to input layer, compute each weight's gradient and update it.
- **Mini example (GfG):** sigmoid, target 0.5, learning rate 1. Forward gives output 0.67, error −0.17. After one backprop update, the output improves to 0.61 (error −0.11).
- Output delta for sigmoid: `δ = y(1 − y)(target − y)` (sign conventions vary by book).

### Problems
- **Vanishing gradient:** gradients become tiny in deep nets, learning stalls.
- **Exploding gradient:** gradients grow too big, training blows up.
- **Overfitting.**

| | Backpropagation | Gradient descent |
|---|---|---|
| Job | Finds the gradients | Uses gradients to update weights |

```mermaid
flowchart LR
  F["Forward pass"] --> L["Compute loss"]
  L --> B["Backward pass: gradients"]
  B --> U["Gradient descent: update weights"]
  U --> F
```
Every training loop does: predict, measure error, find gradients, update, repeat.

*Source (GfG): gradient-descent-algorithm-and-its-variants, backpropagation-in-neural-network, how-does-gradient-descent-and-backpropagation-work-together (search summary) — https://www.geeksforgeeks.org/machine-learning/backpropagation-in-neural-network/*

## Bias–Variance Trade-off (0, 0)

**Why it may come:** underfitting/overfitting is asked already. Bias and variance are the standard theory behind it.

### Definitions
- **Bias:** error from **too-simple assumptions**. Leads to **underfitting**.
- **Variance:** error from being **too sensitive to training data**. Leads to **overfitting**.
- **Irreducible error:** random noise. Cannot be removed.
- **Total error = Bias² + Variance + Irreducible error.**

### The trade-off
| Model | Bias | Variance | Problem |
|---|---|---|---|
| Simple | High | Low | Underfit |
| Complex | Low | High | Overfit |
Making the model more complex lowers bias but raises variance, and the reverse. The goal is the balance where the total error is smallest.

### How to balance
- **Cross-validation** for stable checking.
- **Regularisation** (L1 Lasso, L2 Ridge) to punish large parameters.
- **Feature selection** to remove useless features.
- **Ensemble methods:** bagging and random forest reduce variance, boosting reduces bias.
- More training data helps reduce variance.

```mermaid
flowchart LR
  A["Simple model: high bias, low variance"] --> B["Balanced: lowest total error"]
  B --> C["Complex model: low bias, high variance"]
```
Move along this line until the total error is minimum.

*Source (GfG): ml-bias-variance-trade-off, underfitting-and-overfitting-in-machine-learning — https://www.geeksforgeeks.org/machine-learning/ml-bias-variance-trade-off/*

## Support Vector Machine (SVM) (0, 0)

**Why it may come:** SVM is one of the top supervised algorithms. It is listed next to Decision Tree and KNN in many papers.

### Idea
SVM finds the **best boundary (hyperplane)** that separates classes with the **largest margin**. A larger margin gives better results on new data.

### Key terms
- **Hyperplane:** decision boundary `w·x + b = 0`.
- **Support vectors:** the points **closest** to the hyperplane. They alone decide the boundary.
- **Margin:** distance between the hyperplane and the support vectors. SVM **maximises** it.
- **Hard margin:** no mistakes allowed. Only for perfectly separable data.
- **Soft margin:** allows some mistakes using **slack variables**; parameter **C** trades margin width against errors (high C = strict).

### Maths (short)
- Hard margin: minimise `½‖w‖²` subject to `yi(w·xi + b) ≥ 1`.
- Soft margin: minimise `½‖w‖² + C Σ ζi`.
- **Hinge loss:** 0 if a point is correct and outside the margin; grows if it is wrong or inside.

### Non-linear data: the kernel trick
A **kernel** maps data to a higher dimension **without computing the new coordinates**, so a straight boundary can separate it. Kernels: **Linear**, **Polynomial**, **RBF**.

### Good and bad
- Good: works in high dimensions, non-linear via kernels, handles outliers with soft margin, memory-light (uses support vectors).
- Bad: slow on huge data, hard to tune kernel and C, weak with noise/overlap, hard to interpret, needs feature scaling.
- Uses: image classification, gene expression, spam vs not spam.

```mermaid
flowchart LR
  D["Labelled data"] --> H["Find hyperplane"]
  H --> M["Maximise margin using support vectors"]
  M --> K["Kernel for non-linear data"]
  K --> P["Predict class"]
```
SVM draws the widest possible street between two classes.

*Source (GfG): support-vector-machine-algorithm — https://www.geeksforgeeks.org/machine-learning/support-vector-machine-algorithm/*

## Naive Bayes Classifier (0, 0)

**Why it may come:** it is a common supervised classifier for spam and text, and it tests Bayes' theorem.

### Idea
A **probabilistic classifier** based on **Bayes' theorem**. "Naive" means it **assumes all features are independent** of each other.

### Formula
`P(y|X) = P(X|y) · P(y) / P(X)`
- P(y|X) posterior, P(X|y) likelihood, P(y) prior, P(X) evidence.
- Naive assumption: `P(x1,…,xn | y) = P(x1|y) · P(x2|y) · … · P(xn|y)`.
- Predict the class with the **highest posterior**.

### Worked example (GfG)
Golf. Today = (Sunny, Hot, Normal, No wind). Result: P(Yes) ≈ 0.673, P(No) ≈ 0.327 → predict **Yes (play)**.

### Types
| Type | Data |
|---|---|
| **Gaussian** | Continuous, bell-shaped |
| **Multinomial** | Counts, e.g. word frequency (text) |
| **Bernoulli** | Binary yes/no features |

### Good and bad
- Good: simple, fast, needs little data, many features OK, good with categories.
- Bad: independence rarely true, irrelevant attributes hurt, a **zero probability** for an unseen value ruins the product (fixed by Laplace smoothing — not from GfG).
- Uses: spam filter, sentiment and topic classification, disease prediction, credit scoring, weather classes.

```mermaid
flowchart LR
  F["Features"] --> L["Likelihood P(X|y)"]
  Pr["Prior P(y)"] --> Po["Posterior"]
  L --> Po
  Po --> C["Pick highest class"]
```
Multiply the prior with each feature's likelihood, then choose the most likely class.

*Source (GfG): naive-bayes-classifiers — https://www.geeksforgeeks.org/machine-learning/naive-bayes-classifiers/. Laplace smoothing is not from GfG.*

## Explainable AI (XAI) & the Black-Box Problem (0, 0)

**Why it may come:** the question bank already has "Generative AI & Explainable AI" as a group name, and banks and government want AI decisions to be explained.

### Definition
XAI = methods that make ML results **understandable and trustworthy** to humans. It attacks the **black-box problem**: deep models give answers but cannot show why.

### Three principles
1. **Transparency:** show which factors drive a prediction.
2. **Interpretability:** explain results in clear terms.
3. **Accountability:** support ethics and regulation.

### Components
The ML model + an **explanation algorithm** (feature importance, attribution, visualisation) + a **user interface** (dashboard).

### Techniques
| Technique | Idea |
|---|---|
| **LIME** | Explains one prediction with a simple local model (works on any model) |
| **SHAP** | Uses game theory **Shapley values** to score each feature's contribution |
| **ELI5** | Simple, plain-language explanations |

### Uses
Medical imaging (which region shows disease), NLP (which words made the sentiment), computer vision, loan approval, legal decisions.

### Limits
Heavy computation, model-specific, no common standard.

```mermaid
flowchart LR
  M["Black-box model"] --> P["Prediction"]
  M --> X["Explanation algorithm: LIME / SHAP"]
  X --> U["Human-readable reason"]
```
XAI adds a layer that tells the user why the model decided that way.

*Source (GfG): explainable-artificial-intelligencexai — https://www.geeksforgeeks.org/artificial-intelligence/explainable-artificial-intelligencexai/*

## Knowledge Representation & Logic in AI (0, 0)

**Why it may come:** the paper already asks "What is Knowledge? Show a flow diagram to put human knowledge in a computer". Types of representation are the natural follow-up.

### What is knowledge representation (KR)?
How a machine **stores and organises real-world information** so it can reason and decide.

### Kinds of knowledge
| Kind | Meaning | Example |
|---|---|---|
| Declarative | Facts: "what" | Paris is the capital of France |
| Procedural | "How" | Steps of a sorting algorithm |
| Meta | Knowledge about knowledge | Which rule fits which problem |
| Heuristic | Experience rules | Doctor's judgement |
| Structural | Relations | A car is a vehicle |

### Techniques
| Technique | Idea | Good | Bad |
|---|---|---|---|
| **Logical** (propositional, first-order) | Formal logic | Sound reasoning | Hard to read, can be slow |
| **Semantic network** | Graph: nodes = concepts, arcs = relations (IS-A) | Simple to see | Big networks slow to search |
| **Frames** | Slots and values (Book: title, author) | Groups related facts | Reasoning not always efficient |
| **Production rules** | IF–THEN | Modular, easy | Does not learn; many active rules slow it |

- **Propositional logic:** true/false statements joined by AND, OR, NOT. Simple but limited. **First-order logic (predicate logic)** adds **variables, quantifiers and predicates** to express objects and relations.

### Uses and challenges
Uses: expert systems, chatbots, robot navigation, semantic web. Challenges: complexity, ambiguity, scale, getting knowledge from experts.

```mermaid
flowchart LR
  H["Human expert knowledge"] --> A["Knowledge acquisition"]
  A --> R["Representation: rules / frames / logic"]
  R --> K["Knowledge base"]
  K --> I["Inference engine"]
  I --> O["Answer"]
```
Human knowledge is collected, written in a formal form, stored, and used by a reasoner.

*Source (GfG): knowledge-representation-in-ai, propositional-logic and first-order-logic pages (search summary) — https://www.geeksforgeeks.org/knowledge-representation-in-ai/*

## Computer Vision & CNN (0, 0)

**Why it may come:** the paper already has "machine vision" as an option and CNN in neural-network questions.

### Definition
Computer vision (CV) lets machines **understand images and videos**: detect objects, recognise patterns and decide.

### How it works
1. **Image acquisition** (camera/sensor). 2. **Pre-processing** (noise removal, brightness, sharpening). 3. **Feature detection** (edges, shapes, textures). 4. **Pattern recognition** with an ML model. 5. **Decision**.

### Main tasks
Object detection (bounding boxes), face recognition, image classification, **image segmentation**, **OCR**, pose estimation, medical image analysis.

### CNN – the main tool
- **Convolution layers** slide small filters to find edges and patterns.
- **Pooling layers** shrink the data.
- **Fully connected layers** give the final class.

### Uses and limits
- Uses: medical imaging, self-driving cars, surveillance, farming, factory inspection.
- Good: fast, tireless, accurate.
- Limits: bad light, hidden objects, cluttered backgrounds, needs large labelled data, fails on very different images.

```mermaid
flowchart LR
  I["Image"] --> P["Pre-process"]
  P --> F["Convolution + Pooling"]
  F --> D["Fully connected"]
  D --> O["Class / objects"]
```
A CNN reads an image layer by layer, from edges to whole objects.

*Source (GfG): computer-vision-introduction, convolutional-neural-network-cnn-in-machine-learning (search summary) — https://www.geeksforgeeks.org/computer-vision/computer-vision-introduction/*

## Feature Engineering & Data Preprocessing (0, 0)

**Why it may come:** "data", "training data" and "learning phase" questions exist. Data preparation is the base of every ML project.

### Definition
Feature engineering = **selecting, creating or changing input variables** so a model learns better.

### Why
Better accuracy, less overfitting, easier to explain, faster training.

### Five core processes
| Process | What |
|---|---|
| **Creation** | Make new features (e.g. age from birth date) |
| **Transformation** | Normalise, scale, **encode** categories, log transform |
| **Extraction** | Reduce to fewer informative features (PCA) |
| **Selection** | Keep useful features: filter, wrapper, embedded |
| **Scaling** | **Min-Max** (0–1) or **standardisation** (mean 0, variance 1) |

### Steps
Clean data → transform → extract → select → iterate.

### Common techniques
**One-hot encoding** (category → binary columns), **binning**, **feature splitting**, text pre-processing (stop-words, stemming, vectorising). Handling **missing values** is also part of preprocessing.

### Handling missing values (the three types)

Before fixing missing data, first work out **why** it is missing — the right fix depends entirely on the pattern:
```
MCAR (Missing Completely At Random)  : the missingness has NOTHING to do
    with any variable, observed or not — pure chance. Safest case: almost
    any imputation method works without introducing bias.
MAR (Missing At Random)                : the missingness depends on
    ANOTHER observed column, but not on the missing value itself
    e.g. younger survey respondents are more likely to skip a question
    -> age (observed) explains the pattern, not the hidden answer itself
MNAR (Missing Not At Random)             : the missingness depends on the
    MISSING VALUE itself
    e.g. high-income people are less likely to report their income
    -> the hardest case; plain imputation can seriously bias the result
```

### Fixing missing values

```
Deletion             : drop the ROW if only a few rows are affected, or
                       drop the whole COLUMN if most of it is empty —
                       simple, but throws away data (best only for MCAR
                       with a small missing proportion)
Mean/Median imputation : fill numeric gaps with the column's mean or
                       median — MEDIAN is safer, since outliers pull the
                       mean away from a "typical" value
Mode imputation          : fill categorical gaps with the most frequent
                       category
Forward-fill/interpolation : for time-series data, carry the last known
                       value forward, or estimate a point between two
                       known values
KNN / regression imputation  : predict the missing value from other,
                       similar rows — more accurate than mean/median,
                       but slower and more complex
```

### Fixing noise (bad/extreme values)

```
Outlier detection   : the IQR rule (values far below Q1 or above Q3) or
                     a Z-score above ~3 flags likely errors or extremes
Binning               : replace each value with its BIN's mean/median,
                     smoothing out small random fluctuations
Log transform           : compresses very large values, reducing the
                     effect of extreme outliers on the whole distribution
```

### A critical leakage rule

Any imputer or scaler must be **fit only on the training data**, then applied unchanged to the validation/test data. Fitting it on the whole dataset (train + test combined) lets information from the test set leak into training, giving an overly optimistic — and wrong — accuracy estimate.

```mermaid
flowchart LR
  R["Raw data"] --> C["Clean"]
  C --> T["Transform / scale"]
  T --> S["Select / extract"]
  S --> M["Model"]
```
Good features make a simple model strong.

*Source (GfG): what-is-feature-engineering, Handling Missing Values in Machine Learning, Types of Missing Data in Machine Learning (search summary) — https://www.geeksforgeeks.org/machine-learning/what-is-feature-engineering/, https://www.geeksforgeeks.org/data-analysis/handling-missing-values-machine-learning/, https://www.geeksforgeeks.org/machine-learning/types-of-missing-data-in-machine-learning/*

## AI Ethics, Bias & Fairness (0, 0)

**Why it may come:** the paper has "AI skill and ethics" as an essay and asks about AI risks. Government exams like ethics questions.

### What is AI ethics?
Guidelines to keep AI **reliable, responsible and safe**.

### Core principles
Guiding principles, responsible behaviour, **fair outcomes**, **transparency**, and awareness of **societal impact** (jobs, culture, human rights).

### AI bias
- AI learns from data. **Biased or unrepresentative data → biased AI**, which can discriminate.
- Example (GfG search): a hiring AI tool that appeared biased against women was stopped.
- Reduce bias: diverse data, regular audits, fairness metrics before launch, diverse teams.

### Main concerns
Privacy, **lack of transparency (black box)**, accountability, job loss, misinformation, deepfakes, security.

### Good practice
- **Data stewardship**: diverse, audited datasets.
- **Explainability** (see XAI).
- **Privacy protection**: anonymise, encrypt, differential privacy.
- **Human oversight** for critical decisions.

| Domain | Ethical use |
|---|---|
| Healthcare | Fair diagnosis advice |
| Finance | Unbiased loan approval |
| Hiring | Fair candidate checking |
| Transport | Safe autonomous vehicles |

### Limits
Fairness vs accuracy trade-off, cost, different rules in different countries.

```mermaid
flowchart LR
  D["Diverse data"] --> M["Model"]
  M --> A["Audit and fairness check"]
  A --> H["Human oversight"]
  H --> U["Trusted AI"]
```
Fair AI needs good data, checking, and humans in the loop.

*Source (GfG): ai-ethics, bias-and-ethical-concerns-in-machine-learning (search summary) — https://www.geeksforgeeks.org/artificial-intelligence/ai-ethics/*
