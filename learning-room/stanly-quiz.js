(() => {
  const root = document.getElementById('stanly-learning-room');
  const get = name => root.querySelector('.pq-' + name);
  const frame = window.frameElement;
  if (frame && frame.classList.contains('study-quiz-frame')) {
    document.body.classList.add('inside-learning-room');
    const sizeFrame = () => { frame.style.height = Math.ceil(root.getBoundingClientRect().height) + 'px'; };
    new ResizeObserver(sizeFrame).observe(root);
    sizeFrame();
  }
  const questions = [
    {
      "context": "In 1619, sailors from the White Lion and the Treasurer attacked a slave ship. They forced dozens of captive Africans onto their own ships and sailed for Virginia.",
      "q": "Where was the slave ship originally headed?",
      "a": [
        "Virginia",
        "Mexico",
        "Brazil",
        "England"
      ],
      "key": 1,
      "why": "Mexico. After the attack, the São João Bautista continued on to Veracruz, in what’s now Mexico.",
      "chapter": "Part 1 · The White Lion Arrives",
      "art": "luanda"
    },
    {
      "context": "The White Lion reached Point Comfort with more than 20 captive Africans aboard. John Rolfe wrote that Virginia’s governor and chief merchant bought them.",
      "q": "What did they give the crew in exchange?",
      "a": [
        "Gold and silver",
        "Land in Virginia",
        "Food and supplies",
        "Tobacco"
      ],
      "key": 2,
      "why": "Food and supplies. Rolfe used the word “victualls,” meaning food. The Treasurer arrived a few days later with more captives, including a woman we know as Angela.",
      "chapter": "Part 1 · The White Lion Arrives",
      "art": "arrival"
    },
    {
      "context": "Two years later, a ship called the James brought Anthony Johnson to Virginia. He was forced to work on a tobacco plantation. A year later, Mary, his future wife, came to work there, too. In time, they both gained their freedom.",
      "q": "What did Anthony go on to do?",
      "a": [
        "He became a landowner and slaveholder.",
        "He returned to Africa.",
        "He became a Virginia lawmaker.",
        "He bought a farm in England."
      ],
      "key": 0,
      "why": "Virginia granted Johnson 250 acres on the Eastern Shore. He and Mary raised cattle there. Johnson also held a Black man named John Casor in slavery.",
      "chapter": "Part 2 · Freedom and Bondage in Early Virginia",
      "art": "field"
    },
    {
      "context": "John Casor said he’d agreed to work for seven or eight years. He said Johnson kept him seven years past the end of that contract. When Casor went to work for a neighbor, Johnson sued the neighbor to get Casor back.",
      "q": "What did the court decide?",
      "a": [
        "Johnson owed Casor land for the extra years.",
        "Casor could stay with the neighbor.",
        "Casor could buy his freedom.",
        "Casor had to return to Johnson."
      ],
      "key": 3,
      "why": "Johnson said Casor had to serve him for life. In 1655, the court sided with Johnson and ordered Casor to return.",
      "chapter": "Part 2 · Freedom and Bondage in Early Virginia",
      "art": "studio"
    },
    {
      "context": "Fourteen years before the ruling in Casor’s case, a Virginia father named John Graweere found a way to buy his young child’s freedom. Graweere himself was still in bondage.",
      "q": "How did Graweere earn the money?",
      "a": [
        "He grew tobacco.",
        "He raised hogs.",
        "He repaired wagons.",
        "He rented out a piece of land."
      ],
      "key": 1,
      "why": "Graweere got to keep half the piglets he raised. In 1641, the court confirmed that his child was free and could be raised by Graweere and the child’s godfather.",
      "chapter": "Part 2 · Freedom and Bondage in Early Virginia",
      "art": "field"
    },
    {
      "context": "A year earlier, in 1640, John Punch, a Black man, ran away to Maryland with Victor, a Dutchman, and James Gregory, a Scotsman. Back in Virginia, a court sentenced all three to 30 lashes.",
      "q": "What else did the court order?",
      "a": [
        "Punch had to serve four more years. The others went to jail.",
        "All three men had to serve for life.",
        "Punch had to serve for life. The others got four extra years.",
        "All three men had to serve four extra years."
      ],
      "key": 2,
      "why": "Victor and James owed one extra year to the man they’d run from and three to the colony. Only Punch had to serve for the rest of his life.",
      "chapter": "Part 2 · Freedom and Bondage in Early Virginia",
      "art": "punch"
    },
    {
      "context": "A year after the court sent Casor back to Johnson, Elizabeth Key fought for her freedom. Her father had arranged for her to serve nine years. Nearly 20 years later, Elizabeth and her little boy appeared on a list of a Virginia planter’s property.",
      "q": "Besides the extra years she’d worked, what helped Elizabeth win?",
      "a": [
        "Her father was a free Englishman.",
        "Her mother was free when Elizabeth was born.",
        "She’d paid for her freedom.",
        "The man who held her had freed her in his will."
      ],
      "key": 0,
      "why": "Elizabeth’s father was free. Lawmakers also considered her baptism and the extra years she’d worked. In 1656, a court recognized her freedom. Six years later, in 1662, Virginia passed a law saying that a mother’s status determined whether her child was born free or enslaved.",
      "chapter": "Part 3 · Elizabeth Key and the Changing Law",
      "art": "court"
    },
    {
      "context": "Six years after Elizabeth won, Virginia changed the law. Suppose a baby was born to parents like hers. The father was free and the mother was enslaved.",
      "q": "Under the new law, what decided whether that baby was free?",
      "a": [
        "Whether the father was free",
        "Where the baby was born",
        "Whether the baby was baptized",
        "Whether the mother was free"
      ],
      "key": 3,
      "why": "The baby would be born enslaved, just like the mother. Under Virginia’s 1662 law, a free mother’s child was born free even if the father was enslaved.",
      "chapter": "Part 3 · Elizabeth Key and the Changing Law",
      "art": "mother"
    },
    {
      "context": "Elizabeth’s baptism had helped her case, too. In 1667, Virginia lawmakers took up a question about children born into slavery.",
      "q": "If a child was baptized, did that make the child free?",
      "a": [
        "Yes, as soon as the child was baptized.",
        "No, the child remained enslaved.",
        "Yes, once the child turned 18.",
        "Only if both parents were baptized, too."
      ],
      "key": 1,
      "why": "The law said baptism didn’t change whether someone was free or enslaved. That applied to adults as well as children.",
      "chapter": "Part 3 · Elizabeth Key and the Changing Law",
      "art": "baptism"
    },
    {
      "context": "In Virginia, someone could buy the years of work left on a servant’s contract. Imagine a white Christian servant with three years left to serve in 1705.",
      "q": "What happened if a free Black person bought that contract?",
      "a": [
        "The servant had to work for the buyer for life.",
        "The servant owed the three years to the colony.",
        "The servant went free right away.",
        "The servant worked for the buyer for three years."
      ],
      "key": 2,
      "why": "Virginia’s law freed the servant on the spot. The same law still allowed free Black people to buy and enslave other Black people.",
      "chapter": "Part 3 · Elizabeth Key and the Changing Law",
      "art": "harvest"
    },
    {
      "context": "Remember when the White Lion reached Virginia in 1619? Just a month later, an English farmer named Robert Coopy signed a contract. He agreed to work in Virginia for three years, starting the day he landed.",
      "q": "What did the men who hired him agree to pay for?",
      "a": [
        "His trip across the Atlantic",
        "A farm he could own in Virginia",
        "His wife’s trip to join him",
        "A ship to take him home each winter"
      ],
      "key": 0,
      "why": "Coopy traded three years of work for his passage. His contract also promised food and clothing for him and regular payments to his wife back in England.",
      "chapter": "Part 4 · Indentured Servants and Forced Passage",
      "art": "studio",
      "revealArt": "contract"
    },
    {
      "context": "Coopy got to decide whether to go. In 1650, Scottish soldiers fought the English at the Battle of Dunbar. Some of those soldiers ended up working at an ironworks in Massachusetts.",
      "q": "How did those men get to Massachusetts?",
      "a": [
        "They signed up for better wages.",
        "They went to learn a trade.",
        "They went to join relatives.",
        "They were sent there as prisoners of war."
      ],
      "key": 3,
      "why": "English forces captured them in battle and sent them across the Atlantic. Most of the prisoners had to work for seven years. Other Europeans were sent by courts or kidnapped.",
      "chapter": "Part 4 · Indentured Servants and Forced Passage",
      "art": "dunbar",
      "revealArt": "crossing"
    },
    {
      "context": "William Downing and Philip Welch said they’d been taken from Ireland by force as boys. After seven years in Massachusetts, they refused to keep working for Samuel Symonds. He took them to court.",
      "q": "What did the court tell them in 1661?",
      "a": [
        "Symonds had to send them home.",
        "They had to keep working for Symonds.",
        "They were free to leave that day.",
        "Symonds owed them seven years of wages."
      ],
      "key": 1,
      "why": "The court upheld the deal the ship’s captain had made with Symonds. It ordered William and Philip to work until May 1663. They appealed.",
      "chapter": "Part 5 · Kidnapped and Sold into Service",
      "art": "ireland"
    },
    {
      "context": "William and Philip refused to keep working. Others ran away. Imagine you’re a servant in Virginia in 1643. You run away, and a week later you’re caught.",
      "q": "How much time could the law add to your contract for that one week?",
      "a": [
        "None once you came back",
        "One day",
        "Two weeks, sometimes even more",
        "Exactly one week"
      ],
      "key": 2,
      "why": "The law doubled the time missed and let officials add more. A servant could also face physical punishment.",
      "chapter": "Part 6 · Life Under an Indenture",
      "art": "harvest"
    },
    {
      "context": "William Buckland came to Virginia as a carpenter on a four-year contract. After his term ended, he went on to design the Hammond-Harwood House in Annapolis.",
      "q": "What was one big difference between a contract like his and slavery?",
      "a": [
        "The contract usually had an end date. Slavery could last for life.",
        "Servants could leave whenever they wanted.",
        "Servants always earned a weekly wage.",
        "The law protected every servant from being whipped."
      ],
      "key": 0,
      "why": "Buckland could work for himself once his term was up. Most enslaved people had no such end date, and children born to enslaved mothers could be held for life, too.",
      "chapter": "Part 6 · Life Under an Indenture",
      "art": "carpenter"
    },
    {
      "context": "Robert Coopy signed up for the trip. The Scottish soldiers came as prisoners. Historian Aaron Spencer Fogleman looked at both groups when he studied Europeans who came to America as servants or prisoners.",
      "q": "About how many came that way between 1607 and 1819?",
      "a": [
        "25,000",
        "75,000",
        "150,000",
        "287,000"
      ],
      "key": 3,
      "why": "About 287,000. Fogleman estimated that 231,900 came as indentured servants and 55,500 as convicts or prisoners.",
      "chapter": "Part 6 · Life Under an Indenture",
      "art": "harbor"
    },
    {
      "context": "Remember Angela, who came to Virginia on the Treasurer? She was one of many Africans forced across the Atlantic to what’s now the United States. Some came straight from Africa. Others were brought here through the Caribbean.",
      "q": "By 1820, about how many enslaved people had been brought here?",
      "a": [
        "100,000",
        "460,000",
        "2 million",
        "5 million"
      ],
      "key": 1,
      "why": "About 460,000, based on historian J. David Hacker’s estimates. That figure counts people brought here. It leaves out the children born into slavery here.",
      "chapter": "Part 6 · Life Under an Indenture",
      "art": "arrival"
    },
    {
      "context": "One of those children was our guest, John Carruthers Stanly. He was born enslaved in New Bern, North Carolina. Before he was free, local merchants and planters were already coming to his shop.",
      "q": "What did Stanly do for a living?",
      "a": [
        "He was a carpenter.",
        "He was a blacksmith.",
        "He was a barber.",
        "He was a tailor."
      ],
      "key": 2,
      "why": "They came to Stanly for a shave or a trim. He was still enslaved when he built up his business as a barber.",
      "chapter": "Part 7 · John Stanly in New Bern",
      "art": "studio",
      "revealArt": "barber"
    },
    {
      "context": "In 1795, Alexander and Lydia Stewart got the county court’s permission to free Stanly. They signed his freedom papers. Three years later, he asked North Carolina lawmakers to put his freedom into state law.",
      "q": "Why take that extra step?",
      "a": [
        "He was afraid he might lose his only proof of freedom.",
        "He wanted to run for office.",
        "He needed permission to leave North Carolina.",
        "He wanted wages for his years in slavery."
      ],
      "key": 0,
      "why": "If his papers went missing, his freedom and the property he’d worked for could be at risk. In 1798, lawmakers granted his request.",
      "chapter": "Part 7 · John Stanly in New Bern",
      "art": "street"
    },
    {
      "context": "Stanly went on to enslave people himself. One of them was Edmond Pasteur. In 1827, Edmond asked a judge to free his wife, Dinah, and their children. By then, Edmond was already free.",
      "q": "How had Edmond gained his own freedom?",
      "a": [
        "He escaped to the North.",
        "Stanly freed him in his will.",
        "He sued Stanly and won.",
        "He paid Stanly for his freedom."
      ],
      "key": 3,
      "why": "Edmond paid Stanly $500. He saved up again to buy Dinah and their baby, Sarah. When his son Richard was about to be taken out of state, Edmond bought him, too.",
      "chapter": "Part 7 · John Stanly in New Bern",
      "art": "freedom"
    },
    {
      "context": "In 1829, Stanly signed a mortgage. Among the names on the document were Jerry, age 13, and Henry, age 12.",
      "q": "Why were two boys listed on a loan?",
      "a": [
        "They were going to inherit the land.",
        "They could be sold if Stanly didn’t repay the loan.",
        "The loan was meant to buy their freedom.",
        "The money would pay for their schooling."
      ],
      "key": 1,
      "why": "Stanly used people he enslaved as collateral. If he didn’t repay the money, the lender could have the boys sold to cover his debt.",
      "chapter": "Part 7 · John Stanly in New Bern",
      "art": "mortgage"
    },
    {
      "context": "The year after Stanly signed that mortgage, census takers went from house to house. Historian R. Halliburton Jr. later studied their records from across the country.",
      "q": "About how many free Black slaveholders did he count across the U.S. in 1830?",
      "a": [
        "380",
        "1,000",
        "3,800",
        "38,000"
      ],
      "key": 2,
      "why": "About 3,800. Halliburton counted 3,775. The numbers alone can’t tell us who bought relatives to keep their families together and who bought people to work on plantations.",
      "chapter": "Part 8 · Slaveholding and the 1830 Census",
      "art": "farmhouse"
    },
    {
      "context": "That year, just over two million people were enslaved in the United States. The census also recorded how many enslaved people lived in each household.",
      "q": "Of those two million people, what percentage were held by free Black slaveholders?",
      "a": [
        "Less than 1%",
        "About 10%",
        "About 25%",
        "About 50%"
      ],
      "key": 0,
      "why": "Less than 1%. Halliburton counted 12,760 people held by free Black slaveholders. That works out to about 6 out of every 1,000 people enslaved in the country.",
      "chapter": "Part 8 · Slaveholding and the 1830 Census",
      "art": "records"
    },
    {
      "context": "Two years after that census, a man named Kelso took Stanly to court. Stanly held him in slavery, but Kelso said he’d been free from the day he was born.",
      "q": "What proved Kelso was right?",
      "a": [
        "Stanly owed him wages.",
        "He’d finished his time as a servant.",
        "He’d bought his freedom from someone else.",
        "His mother, Amy, was free when he was born."
      ],
      "key": 3,
      "why": "Lydia Stewart, who’d helped free Stanly, had also freed Amy before Kelso was born. In 1832, the court recognized that Kelso was free.",
      "chapter": "Part 8 · Slaveholding and the 1830 Census",
      "art": "studio"
    },
    {
      "context": "In 1835, Andrew Durnford, a free Black sugar planter, wrote about a family of six he was considering buying in Virginia. His letter went to John McDonogh, a white slaveholder in New Orleans.",
      "q": "How had McDonogh helped Durnford buy his Louisiana plantation?",
      "a": [
        "He left it to Durnford in his will.",
        "He let Durnford pay for it over time.",
        "He gave it to Durnford as a gift.",
        "He paid Durnford’s share of the purchase price."
      ],
      "key": 1,
      "why": "McDonogh sold Durnford the plantation on credit. The two men kept doing business together for years.",
      "chapter": "Part 9 · Wealth Without Equal Rights",
      "art": "sugar"
    },
    {
      "context": "We’ve met Stanly, Durnford and McDonogh. In the 1830s, the U.S. government forced Native American families from their homes in the Southeast. Some of those families took enslaved Black people west with them.",
      "q": "So who held people in slavery in the South before the Civil War?",
      "a": [
        "Only white Americans",
        "Only white Americans and white immigrants",
        "Some white families, free Black families and Native American families",
        "Only white and free Black landowners"
      ],
      "key": 2,
      "why": "White slaveholders held most of the people enslaved in the South. Some free Black Americans and some members of the Cherokee and Choctaw nations also held people in slavery.",
      "chapter": "Part 9 · Wealth Without Equal Rights",
      "art": "studio"
    },
    {
      "context": "In 1835, North Carolina changed its constitution. Free Black men lost a right they’d had for years. A man like Stanly could still run a business, own land and hold people in slavery.",
      "q": "What could he no longer do?",
      "a": [
        "Vote",
        "Pass property on to his children",
        "Buy more land",
        "Borrow from a bank"
      ],
      "key": 0,
      "why": "Before 1835, free Black men could vote if they met the same requirements as white men. The new rule took the vote away from them, no matter how much land they owned.",
      "chapter": "Part 9 · Wealth Without Equal Rights",
      "art": "street",
      "revealArt": "voters"
    },
    {
      "context": "Jehu Jones and his wife, Abigail, ran a hotel in Charleston. Jones wanted to visit his family in New York, but he needed permission to come back home. South Carolina’s governor, John L. Wilson, asked lawmakers to let him return.",
      "q": "What other connection did the governor have to Jones?",
      "a": [
        "He was Jones’s business partner.",
        "He was Jones’s landlord.",
        "He managed the hotel while Jones was away.",
        "He was Jones’s legal guardian."
      ],
      "key": 3,
      "why": "South Carolina’s 1822 law required free Black men and boys over 15 to have a white guardian. Even a grown man running a hotel had to have one.",
      "chapter": "Part 9 · Wealth Without Equal Rights",
      "art": "charleston"
    },
    {
      "context": "In South Carolina, historian Larry Koger counted 450 Black slaveholders in 1830 and 454 in 1840. The Civil War was still two decades away.",
      "q": "By 1860, how had the count changed since 1830?",
      "a": [
        "It had doubled.",
        "It had dropped by more than half.",
        "It was about the same.",
        "It had gone up every decade."
      ],
      "key": 1,
      "why": "Koger counted 297 in 1850 and 171 in 1860. So the count fell by more than half, even though it had risen a little at first.",
      "chapter": "Part 10 · Black Slaveholders on the Eve of War",
      "art": "records"
    },
    {
      "context": "By the time the Civil War began, nearly four million people were enslaved in the United States. In 1862, President Abraham Lincoln tried to persuade states to end slavery gradually.",
      "q": "What did he offer states that agreed?",
      "a": [
        "Free land out West",
        "A permanent break from federal taxes",
        "Money from the federal government",
        "Extra seats in Congress"
      ],
      "key": 2,
      "why": "Congress backed Lincoln’s offer of federal money. No state accepted it. A separate law freed enslaved people in Washington, D.C., and paid slaveholders who’d stayed loyal to the Union.",
      "chapter": "Part 11 · The Road to Emancipation",
      "art": "proposal"
    },
    {
      "context": "Lincoln issued the Emancipation Proclamation on New Year’s Day in 1863. Just across the border from Washington, D.C., people in Maryland were still enslaved the next morning.",
      "q": "Why didn’t the proclamation free them?",
      "a": [
        "It covered only areas Lincoln named as being in rebellion.",
        "It freed only people living in the North.",
        "Maryland had a year to put it into effect.",
        "Maryland’s governor had to sign it first."
      ],
      "key": 0,
      "why": "Lincoln issued the order as commander in chief during the war. Maryland had stayed in the Union, so the order didn’t apply there.",
      "chapter": "Part 11 · The Road to Emancipation",
      "art": "lincoln"
    },
    {
      "context": "Maryland ended slavery in 1864. Missouri followed in January 1865. That same month, Congress sent the states a proposal to end slavery across the country.",
      "q": "Which amendment did the states approve that December?",
      "a": [
        "The 10th Amendment",
        "The 12th Amendment",
        "The 14th Amendment",
        "The 13th Amendment"
      ],
      "key": 3,
      "why": "The 13th Amendment abolished slavery and involuntary servitude nationwide. It made one exception for punishment after a person has been convicted of a crime.",
      "chapter": "Part 11 · The Road to Emancipation",
      "art": "studio"
    },
    {
      "context": "Remember how the government paid some slaveholders in Washington, D.C., when it freed the people they’d enslaved? After the war, Congress had to decide whether former slaveholders could claim money for people freed elsewhere.",
      "q": "What did the 14th Amendment say about those claims?",
      "a": [
        "All former slaveholders could collect.",
        "Neither the states nor the federal government could pay those claims.",
        "Only those who’d stayed loyal to the Union could collect.",
        "Each state could decide for itself."
      ],
      "key": 1,
      "why": "Section 4 barred both state and federal governments from paying those claims. That rule became part of the Constitution in 1868.",
      "chapter": "Part 11 · The Road to Emancipation",
      "art": "records"
    },
    {
      "context": "Long before the Civil War, John Stanly faced a question about his own family. He was a free man, but two of his little boys were enslaved. He bought them both.",
      "q": "Did that make his sons free?",
      "a": [
        "Yes, because he was their father.",
        "Yes, because he was a free Black man.",
        "No. The law now treated him as their owner.",
        "No. Only the federal government could free them."
      ],
      "key": 2,
      "why": "Stanly asked North Carolina lawmakers to free the boys. In 1802, they did. One of those boys, John Stewart, grew up to run a school for free Black children in New Bern.",
      "chapter": "Part 12 · A Divided Family Legacy",
      "art": "sons"
    },
    {
      "context": "John Stewart’s daughter Sara Griffith Stanley went to her father’s school in New Bern. Her aunt Catherine, John Stanly’s daughter, ran a dressmaking shop in town.",
      "q": "Which of the two women fought to end slavery?",
      "a": [
        "Sara did. Catherine held people in slavery.",
        "Neither. Both ran plantations with enslaved workers.",
        "Both women helped start groups to end slavery.",
        "Catherine did. Sara held people in slavery."
      ],
      "key": 0,
      "why": "The 1860 census listed seven people enslaved by Catherine. Sara became an abolitionist and went south to teach people who’d been enslaved. By April 1864, she had 60 students in Norfolk, Virginia.",
      "chapter": "Part 12 · A Divided Family Legacy",
      "art": "seamstresses"
    }
  ];
  const illustrations = {
    "arrival": "stanly-arrival.webp",
    "baptism": "stanly-baptism.webp",
    "barber": "stanly-barber.webp",
    "carpenter": "stanly-carpenter.webp",
    "charleston": "stanly-charleston.webp",
    "contract": "stanly-contract.webp",
    "court": "stanly-court.webp",
    "crossing": "stanly-crossing.webp",
    "dunbar": "stanly-dunbar.webp",
    "farmhouse": "stanly-farmhouse.webp",
    "field": "stanly-field.webp",
    "freedom": "stanly-freedom.webp",
    "harbor": "stanly-harbor.webp",
    "harvest": "stanly-harvest.webp",
    "ireland": "stanly-ireland.webp",
    "lincoln": "stanly-lincoln.webp",
    "luanda": "stanly-luanda.webp",
    "mortgage": "stanly-mortgage.webp",
    "mother": "stanly-mother.webp",
    "proposal": "stanly-proposal.webp",
    "punch": "stanly-punch.webp",
    "records": "stanly-records.webp",
    "seamstresses": "stanly-seamstresses.webp",
    "sons": "stanly-sons.webp",
    "street": "stanly-street.webp",
    "sugar": "stanly-sugar.webp",
    "voters": "stanly-voters.webp"
  };
  const soundBytes = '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qqqqqqqqqqqqqqqqqqqqqqoBhGSC5KTEIiGRskFyUiKqNwg0hLF0BoUiIsXKIzB8lCwKgeKCcwaJSIhGg8TniZCsmouu5EhSXciQqpJqNuNCkRHEaBtzREGEgZD/+4RE6I/ir1o84GEfQlmKh8IwQ7hAAAGkAAAAITcOHwhTCalaJI0pyik0Ti4uaZ2eNRJGlxcbNScVZkFhYXM//UzULmRjaQkJAKFBYSAUKmgACQABATsCRMqFiJlramoHtoAooSNRUka6BVIzqF+pn/4pxVv///FEf25kJUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4Rku4/zvjuygSkz8CwgFxoEIwAAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+4RkaY/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=';
  const soundButton = get('sound');
  const next = get('next');
  const feedback = get('feedback');
  let position = 0, firstTry = 0, missed = false, answered = false, muted = false;
  let context, jingle, playing;
  let soundGeneration = 0;
  function stopSound() {
    soundGeneration++;
    if (playing) { try { playing.stop(); } catch {} playing = null; }
  }
  function readyAudio() {
    if (muted) return;
    try {
      const AudioEngine = window.AudioContext || window.webkitAudioContext;
      if (!AudioEngine) return;
      if (!context) context = new AudioEngine();
      if (context.state !== 'running') context.resume().catch(() => {});
      if (!jingle) {
        const data = Uint8Array.from(atob(soundBytes), c => c.charCodeAt(0));
        jingle = new Promise(resolve => context.decodeAudioData(data.buffer, resolve, () => resolve(null)));
      }
    } catch {}
  }
  function playSound(right) {
    stopSound();
    if (muted) return;
    readyAudio();
    if (!context) return;
    if (right) {
      const generation = soundGeneration;
      if (jingle) jingle.then(buffer => {
        if (!buffer || muted || generation !== soundGeneration) return;
        const source = context.createBufferSource(), gain = context.createGain();
        gain.gain.value = 0.55; source.buffer = buffer;
        source.connect(gain); gain.connect(context.destination); source.start(); playing = source;
      });
    } else {
      const oscillator = context.createOscillator(), gain = context.createGain(), t = context.currentTime;
      oscillator.type = 'sawtooth'; oscillator.frequency.setValueAtTime(128,t); oscillator.frequency.exponentialRampToValueAtTime(86,t+0.17);
      gain.gain.setValueAtTime(0.0001,t); gain.gain.exponentialRampToValueAtTime(0.075,t+0.016); gain.gain.exponentialRampToValueAtTime(0.0001,t+0.19);
      oscillator.connect(gain); gain.connect(context.destination); oscillator.start(t); oscillator.stop(t+0.2); playing = oscillator;
    }
  }
  function showTop() {
    const target = frame || root;
    if (target.getBoundingClientRect().top < -8) target.scrollIntoView({block:'start'});
  }
  function selectView(name) {
    ['cover','quiz','end','list'].forEach(view => get(view).hidden = name !== view);
  }
  function setArt(name) { get('illustration').src = name === 'studio' ? get('cover-art').src : illustrations[name]; }
  function reply(index, button) {
    if (answered || button.disabled) return;
    const card = questions[position], right = index === card.key;
    playSound(right);
    const heading = document.createElement('strong');
    if (!right) {
      missed = true; button.disabled = true; button.dataset.result = 'wrong';
      button.querySelector('.pq-letter').textContent = '×';
      heading.className = 'pq-wrong'; heading.textContent = 'Try again.';
      feedback.replaceChildren(heading); return;
    }
    answered = true; if (!missed) firstTry++;
    button.dataset.result = 'right'; button.querySelector('.pq-letter').textContent = '✓';
    Array.from(get('options').children).forEach(choice => choice.disabled = true);
    heading.textContent = 'Correct!';
    feedback.replaceChildren(heading,document.createTextNode(card.why));
    if (card.revealArt) setArt(card.revealArt);
    next.textContent = position === questions.length-1 ? 'See my score' : 'Next card';
    next.hidden = false;
  }
  function renderCard() {
    const card = questions[position];
    missed = false; answered = false; next.hidden = true; feedback.replaceChildren();
    get('chapter').textContent = card.chapter;
    get('count').textContent = 'Card ' + (position+1) + ' of ' + questions.length;
    get('progress').style.width = ((position+1)/questions.length*100) + '%';
    get('context').textContent = card.context;
    get('question').textContent = card.q; setArt(card.art); get('options').replaceChildren();
    card.a.forEach((answer,i) => {
      const button = document.createElement('button'), letter = document.createElement('span');
      button.type = 'button'; button.className = 'pq-option';
      letter.className = 'pq-letter'; letter.textContent = 'ABCD'[i]; letter.setAttribute('aria-hidden','true');
      button.append(letter,document.createTextNode(answer)); button.addEventListener('click',() => reply(i,button));
      get('options').append(button);
    });
    get('question').focus({preventScroll:true});
    showTop();
  }
  function browse() {
    stopSound(); selectView('list');
    if (!get('cards').children.length) questions.forEach((card,i) => {
      const details = document.createElement('details'), summary = document.createElement('summary'), options = document.createElement('ol'), note = document.createElement('p');
      summary.textContent = (i+1) + '. ' + card.q; options.type = 'A';
      card.a.forEach(s => { const li=document.createElement('li'); li.textContent=s; options.append(li); });
      note.textContent = 'Answer ' + 'ABCD'[card.key] + '. ' + card.why;
      const lead = document.createElement('p');
      lead.className = 'pq-context';
      lead.textContent = card.context;
      details.append(summary,lead,options,note); get('cards').append(details);
    });
    get('list').querySelector('h2').focus({preventScroll:true});
    showTop();
  }
  root.querySelectorAll('[data-action="start"]').forEach(button => button.addEventListener('click',() => {
    stopSound(); readyAudio(); position=0; firstTry=0; selectView('quiz'); renderCard();
  }));
  root.querySelectorAll('[data-action="browse"]').forEach(button => button.addEventListener('click',browse));
  next.addEventListener('click',() => {
    if (!answered) return;
    stopSound();
    if (position < questions.length-1) { position++; renderCard(); return; }
    selectView('end'); get('score').textContent = 'You answered ' + firstTry + ' of ' + questions.length + ' correctly on your first try.';
    get('end').querySelector('h2').focus({preventScroll:true});
    showTop();
  });
  soundButton.addEventListener('click',() => {
    muted = !muted; soundButton.setAttribute('aria-pressed', String(!muted)); soundButton.textContent = muted ? 'Sound off' : 'Sound on';
    if (muted) stopSound(); else readyAudio();
  });
})();
