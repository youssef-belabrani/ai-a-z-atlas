/* A–Z atlas of human progress in artificial intelligence.
   One entry per letter. Years are the moment the idea entered the world. */

window.AZ = {
  meta: {
    title: 'A to Z of Artificial Intelligence',
    subtitle: 'Twenty-six ideas that carried a species from syllogisms to self-play.',
    span: '350 BC — 2022',
    count: 26
  },

  eras: [
    { id: 'foundations', label: 'Foundations', color: '#c9a227', range: '350 BC – 1948' },
    { id: 'birth',       label: 'The Birth',   color: '#59b0a8', range: '1945 – 1966' },
    { id: 'winters',     label: 'Winters',     color: '#7a86b8', range: '1969 – 1974' },
    { id: 'statistical', label: 'Statistical', color: '#8f7fd4', range: '1949 – 2009' },
    { id: 'deep',        label: 'Deep Learning', color: '#d4735e', range: '2011 – 2013' },
    { id: 'generative',  label: 'Generative',  color: '#c95fa0', range: '2015 – 2022' }
  ],

  entries: [
    {
      letter: 'A', year: -350, yearLabel: '350 BC', era: 'foundations',
      title: 'Aristotle’s Logic',
      people: 'Aristotle',
      summary: 'The syllogism gave reasoning a written form: premises, a rule, a conclusion. For the first time, inference could be checked by anyone, not just trusted to a sage — the ancestor of every formal system a machine would later execute.',
      zh: '三段论让推理第一次可以被书写、被检验，是所有机器推理系统的远祖。',
      impact: 'Formal reasoning'
    },
    {
      letter: 'B', year: 1763, yearLabel: '1763', era: 'foundations',
      title: 'Bayes’ Theorem',
      people: 'Thomas Bayes · published by Richard Price',
      summary: 'A rule for updating belief when evidence arrives. It quietly became the mathematics of every system that must act under uncertainty — spam filters, medical diagnosis, and the posterior probabilities inside modern models.',
      zh: '证据到来时如何更新信念，这是所有不确定推理系统的数学底座。',
      impact: 'Reasoning under uncertainty'
    },
    {
      letter: 'C', year: 1948, yearLabel: '1948', era: 'foundations',
      title: 'Cybernetics',
      people: 'Norbert Wiener',
      summary: 'Wiener saw the same loop — sense, compare, correct — in thermostats, nervous systems and societies. Feedback became a universal language, and machines that adjust themselves stopped being fantasy.',
      zh: '感知—比较—纠正的反馈回路，让自我调节的机器不再只是幻想。',
      impact: 'Feedback & control'
    },
    {
      letter: 'D', year: 1956, yearLabel: '1956', era: 'birth',
      title: 'The Dartmouth Workshop',
      people: 'John McCarthy · Marvin Minsky · Claude Shannon · Nathaniel Rochester',
      summary: 'A summer project proposed on the guess that every feature of intelligence can be described precisely enough for a machine to simulate it. McCarthy coined “artificial intelligence” for the grant — and a field was named before it existed.',
      zh: '一个暑期项目的猜想，为整个学科取了名字：人工智能。',
      impact: 'The field is born'
    },
    {
      letter: 'E', year: 1966, yearLabel: '1966', era: 'birth',
      title: 'ELIZA',
      people: 'Joseph Weizenbaum',
      summary: 'A few hundred lines of pattern matching that reflected a therapist’s questions back at the user. People confided in it anyway. Weizenbaum spent the rest of his career warning about exactly that reflex.',
      zh: '几百行模式匹配程序，让人们第一次对机器倾诉，也让作者开始警惕这种投射。',
      impact: 'Human–machine illusion'
    },
    {
      letter: 'F', year: 1974, yearLabel: '1974', era: 'winters',
      title: 'The First AI Winter',
      people: 'Sir James Lighthill · DARPA · UK Science Research Council',
      summary: 'The Lighthill Report concluded that AI had failed to deliver on its promises, and funding froze in Britain and the United States. The lesson outlived the freeze: a field that overclaims will be judged on the claims, not the ambition.',
      zh: '莱特希尔报告之后经费冻结，过度承诺的代价第一次显现。',
      impact: 'Hype and its cost'
    },
    {
      letter: 'G', year: 2018, yearLabel: '2018', era: 'generative',
      title: 'GPT and the Generative Turn',
      people: 'OpenAI · Alec Radford · Ilya Sutskever',
      summary: 'Predict the next token, at enormous scale, and something like reasoning appears as a side effect. Generative pre-training turned language models from curiosities into general-purpose interfaces to knowledge.',
      zh: '在海量文本上预测下一个词，规模本身带来了类似推理的能力。',
      impact: 'Scaling language'
    },
    {
      letter: 'H', year: 1949, yearLabel: '1949', era: 'statistical',
      title: 'Hebbian Learning',
      people: 'Donald Hebb',
      summary: '“Neurons that fire together, wire together.” A one-line rule for how experience could physically change a network — the biological intuition that artificial neural networks would later formalise as weight updates.',
      zh: '“一起激发的神经元会连在一起”，经验改变网络的生物学直觉。',
      impact: 'Learning as connection'
    },
    {
      letter: 'I', year: 2009, yearLabel: '2009', era: 'statistical',
      title: 'ImageNet',
      people: 'Fei-Fei Li · Jia Deng · crowdsourced annotators',
      summary: 'Fourteen million labelled photographs, built when most researchers thought data mattered less than algorithms. It became the arena where deep learning proved itself in 2012, and the template for every benchmark since.',
      zh: '一千四百万张标注图片，成为深度学习证明自己的竞技场。',
      impact: 'Data as fuel'
    },
    {
      letter: 'J', year: 2011, yearLabel: '2011', era: 'deep',
      title: 'Watson Wins Jeopardy!',
      people: 'IBM · David Ferrucci',
      summary: 'A room-sized system beat the two greatest human champions at a game of puns, ambiguity and speed. It showed the public that machines could handle messy natural language — and that a demo could move a company’s share price.',
      zh: '在充满双关与歧义的问答比赛中击败人类冠军，向公众展示了机器的语言能力。',
      impact: 'NLP in public'
    },
    {
      letter: 'K', year: 2012, yearLabel: '2012', era: 'deep',
      title: 'AlexNet',
      people: 'Alex Krizhevsky · Ilya Sutskever · Geoffrey Hinton',
      summary: 'Two GPUs, eight layers, and a 15-point jump in ImageNet accuracy. The result was so far ahead that the field stopped debating whether deep networks worked and started buying graphics cards.',
      zh: '两块 GPU、八层网络，把错误率砍下一大截，整个领域从此转向深度学习。',
      impact: 'The deep learning boom'
    },
    {
      letter: 'L', year: 1958, yearLabel: '1958', era: 'birth',
      title: 'LISP',
      people: 'John McCarthy',
      summary: 'A language built for symbol manipulation, where code and data share one structure. For thirty years LISP was where AI was written — and its ideas (garbage collection, recursion, REPLs) leaked into every language you use now.',
      zh: '为符号操作而生的语言，代码即数据，AI 在此后三十年里用它书写。',
      impact: 'Symbolic programming'
    },
    {
      letter: 'M', year: 1969, yearLabel: '1969', era: 'winters',
      title: 'Perceptrons',
      people: 'Marvin Minsky · Seymour Papert',
      summary: 'A rigorous proof that a single-layer perceptron cannot compute XOR. The book was correct and the conclusion drawn from it was not — neural networks were pronounced dead for a decade over a limitation that multiple layers solve.',
      zh: '单层感知机无法计算异或，这一正确证明让神经网络被误判“死亡”十年。',
      impact: 'A costly misreading'
    },
    {
      letter: 'N', year: 1986, yearLabel: '1986', era: 'statistical',
      title: 'Backpropagation',
      people: 'David Rumelhart · Geoffrey Hinton · Ronald Williams',
      summary: 'A clean way to assign blame through a multi-layer network: send the error backwards, adjust every weight a little. It answered the XOR objection and made “deep” a meaningful word.',
      zh: '把误差反向传播、逐层调整权重，回答了多层网络如何学习的问题。',
      impact: 'Deep networks learn'
    },
    {
      letter: 'O', year: 2015, yearLabel: '2015', era: 'generative',
      title: 'OpenAI and the Scaling Bet',
      people: 'Sam Altman · Ilya Sutskever · Greg Brockman · Elon Musk',
      summary: 'A lab founded on the wager that capability would follow compute, and that safety had to be studied alongside it. Seven years later ChatGPT put a language model in front of a hundred million people in two months.',
      zh: '押注“算力带来能力”，七年后 ChatGPT 两个月内触达上亿人。',
      impact: 'Scaling and alignment'
    },
    {
      letter: 'P', year: 1958, yearLabel: '1958', era: 'birth',
      title: 'The Perceptron',
      people: 'Frank Rosenblatt',
      summary: 'A machine that learned a decision boundary from examples, with weights adjusted by error. The New York Times reported it as a computer that would walk, talk and see — a template for AI coverage that has never really changed.',
      zh: '第一个能从样本中学习权重的分类器，也是媒体夸大 AI 的最早模板。',
      impact: 'Learning from data'
    },
    {
      letter: 'Q', year: 1989, yearLabel: '1989', era: 'statistical',
      title: 'Q-Learning',
      people: 'Chris Watkins',
      summary: 'Learn the value of actions without a model of the world, purely from reward. The algorithm is a page of maths; it is also the seed of the systems that later mastered Atari and Go.',
      zh: '不需要世界模型，只靠奖励学习动作价值，后来支撑了 Atari 与围棋的突破。',
      impact: 'Reinforcement learning'
    },
    {
      letter: 'R', year: 2022, yearLabel: '2022', era: 'generative',
      title: 'RLHF',
      people: 'Paul Christiano · OpenAI · DeepMind',
      summary: 'Train a model to predict human preference, then optimise against that predictor. Reinforcement learning from human feedback is what turned a raw text predictor into something that follows instructions and refuses some of them.',
      zh: '用人类偏好做奖励，让语言模型从“续写文本”变成“听从指令”。',
      impact: 'Alignment in practice'
    },
    {
      letter: 'S', year: 1966, yearLabel: '1966', era: 'birth',
      title: 'Shakey the Robot',
      people: 'SRI International · Charles Rosen · Nils Nilsson',
      summary: 'The first mobile robot that could perceive a room, plan a route and act on the plan. Slow, fragile, and foundational — Shakey forced AI to confront the gap between reasoning on paper and acting in the world.',
      zh: '第一台能感知、规划并行动的移动机器人，逼着 AI 面对“纸上推理”与“真实世界”的差距。',
      impact: 'Embodied AI'
    },
    {
      letter: 'T', year: 1950, yearLabel: '1950', era: 'birth',
      title: 'The Turing Test',
      people: 'Alan Turing',
      summary: '“Can machines think?” Turing replaced an unanswerable question with an operational one: can a machine’s conversation be distinguished from a person’s? The test is a poor benchmark and a superb provocation — it framed the field’s public argument for seventy years.',
      zh: '把一个无法回答的问题换成可操作的问答游戏，框定了此后七十年的公共讨论。',
      impact: 'The definitional question'
    },
    {
      letter: 'U', year: 1989, yearLabel: '1989', era: 'statistical',
      title: 'Universal Approximation',
      people: 'Kurt Hornik · George Cybenko',
      summary: 'A proof that a network with enough hidden units can approximate any continuous function. It did not say the network would find those weights — but it removed the theoretical objection to neural networks for good.',
      zh: '证明足够宽的神经网络可以逼近任意连续函数，彻底移除了理论上的反对意见。',
      impact: 'Why nets can work'
    },
    {
      letter: 'V', year: 1945, yearLabel: '1945', era: 'birth',
      title: 'The Von Neumann Architecture',
      people: 'John von Neumann',
      summary: 'A program stored in the same memory as its data. Every general-purpose computer since — and therefore every model ever trained — runs on this idea. AI is, at bottom, a very elaborate use of the stored-program machine.',
      zh: '程序与数据同存于内存，此后所有通用计算机、所有模型都建立在这个架构上。',
      impact: 'The machine substrate'
    },
    {
      letter: 'W', year: 2013, yearLabel: '2013', era: 'deep',
      title: 'word2vec',
      people: 'Tomáš Mikolov · Ilya Sutskever · Kai Chen · Greg Corrado · Jeffrey Dean',
      summary: 'Words became vectors, and arithmetic on meaning started to work: king − man + woman ≈ queen. The demonstration that semantics could be geometry changed how the field thought about language.',
      zh: '词变成向量，语义可以做算术：国王 − 男人 + 女人 ≈ 女王。',
      impact: 'Meaning as geometry'
    },
    {
      letter: 'X', year: 1969, yearLabel: '1969', era: 'winters',
      title: 'The XOR Problem',
      people: 'Marvin Minsky · Seymour Papert',
      summary: 'The smallest dataset a linear classifier cannot solve. XOR became shorthand for everything single-layer models couldn’t do — a two-bit truth table that redirected a decade of research.',
      zh: '一个两行的真值表，暴露了线性模型的边界，改变了十年的研究方向。',
      impact: 'The limit that taught'
    },
    {
      letter: 'Y', year: 1989, yearLabel: '1989', era: 'statistical',
      title: 'LeNet and Convolution',
      people: 'Yann LeCun · Yoshua Bengio · Patrick Haffner',
      summary: 'Share weights across patches of an image, and recognition stops needing hand-written features. LeNet read handwritten cheques by the million — the first deep network most people had already used without knowing it.',
      zh: '卷积与权重共享让图像识别不再依赖手工特征，LeNet 曾每天读取百万张支票。',
      impact: 'Computer vision'
    },
    {
      letter: 'Z', year: 2017, yearLabel: '2017', era: 'generative',
      title: 'AlphaGo Zero',
      people: 'DeepMind · David Silver · Demis Hassabis',
      summary: 'Given only the rules of Go, it learned from self-play and beat the version that had beaten Lee Sedol — with no human games at all. The message was uncomfortable and thrilling: for some domains, human expertise can be skipped entirely.',
      zh: '只给规则、不学人类棋谱，靠自我对弈超越击败李世石的版本。',
      impact: 'Learning without us'
    }
  ]
};
