import { Chapter, Problem } from './types';

export const PROBLEMS: Problem[] = [
  // --- CHAPTER 1 ---
  {
    id: 'c1-1',
    chapter: Chapter.ONE,
    number: '1',
    question: 'Using the numbers 8, 7, 6, 5, 4, 3 once each, find the smallest possible difference.',
    hasImage: true,
    visualId: 'c1-1',
    imageDescription: 'Blank three-digit subtraction template'
  },
  {
    id: 'c1-2',
    chapter: Chapter.ONE,
    number: '2',
    question: 'Using the numbers 8, 7, 6, 5, and 4 once each, find the largest possible difference.',
    hasImage: true,
    visualId: 'c1-2',
    imageDescription: 'Blank three-digit minus two-digit template'
  },
  {
    id: 'c1-3',
    chapter: Chapter.ONE,
    number: '3',
    question: 'Solve the following problems:',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: 'The difference of two whole numbers is 8, and their product is 345. What is their sum?' },
      { label: 'b)', text: 'Together a mother and child weigh 229 pounds. The mother and father weigh 345 pounds. The child and father weigh 304 pounds. How much does each person weigh?' }
    ]
  },
  {
    id: 'c1-4',
    chapter: Chapter.ONE,
    number: '4',
    question: 'How many squares will be in the 6th figure if the pattern continues?',
    hasImage: true,
    visualId: 'c1-4',
    imageDescription: 'Growing square pattern, Figures 1–5'
  },
  {
    id: 'c1-5',
    chapter: Chapter.ONE,
    number: '5',
    question: 'Given the sequence of figures with cubes below, list the number of cubes in the next three figures. Then predict how many cubes there would be in the 100th figure.',
    hasImage: true,
    visualId: 'c1-5',
    imageDescription: 'Cube staircase sequence, fig. 1–3'
  },
  {
    id: 'c1-6',
    chapter: Chapter.ONE,
    number: '6',
    question: 'If fence posts are to be placed in a row 5 feet apart, how many posts are needed for 75 feet of fence?',
    hasImage: false,
  },
  {
    id: 'c1-7',
    chapter: Chapter.ONE,
    number: '7',
    question: 'A pair of pants and a t-shirt cost $31. If the pants cost $6.28 more than the shirt, how much did the pants cost?',
    hasImage: false,
  },
  {
    id: 'c1-8',
    chapter: Chapter.ONE,
    number: '8',
    question: 'Using the numbers 1, 2, 3, 4, and 5 only once, find the smallest and largest possible difference.',
    hasImage: true,
    visualId: 'c1-8',
    imageDescription: 'Blank subtraction template'
  },

  // --- CHAPTER 2 ---
  {
    id: 'c2-1',
    chapter: Chapter.TWO,
    number: '1',
    question: 'For X = {1, 2, 4, 8, 16}, Y = {1, 4, 9, 16, 25}, and Z = {2, 4, 6, 8, 10}, find (X ∩ Y) − Z.',
    hasImage: false,
  },
  {
    id: 'c2-2',
    chapter: Chapter.TWO,
    number: '2',
    question: 'Given A = {1, 3, 5, 7, …} and B = {6, 8, 10, 12, …}, find:',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: 'A ∩ B =' },
      { label: 'b)', text: 'A ∪ B =' }
    ],
    imageDescription: 'Then determine: Is Set A closed under addition? Explain.'
  },
  {
    id: 'c2-3',
    chapter: Chapter.TWO,
    number: '3',
    question: 'Draw a Venn diagram using all of this information:',
    hasImage: false,
    subQuestions: [
      { label: '', text: 'In a survey of 450 students: 300 like pizza, 180 like tacos, and 220 like sushi.' },
      { label: '', text: '100 like both pizza and tacos.' },
      { label: '', text: '120 like both pizza and sushi.' },
      { label: '', text: '90 like both tacos and sushi.' },
      { label: '', text: '60 like all three.' }
    ]
  },
  {
    id: 'c2-4',
    chapter: Chapter.TWO,
    number: '4',
    question: 'List the members in the set A ∪ (B ∩ C) given:',
    hasImage: false,
    subQuestions: [
      { label: '', text: 'A = even natural numbers less than 10' },
      { label: '', text: 'B = prime numbers greater than 5' },
      { label: '', text: 'C = square numbers less than 50' }
    ]
  },
  {
    id: 'c2-5',
    chapter: Chapter.TWO,
    number: '5',
    question: 'What is the correct set notation for the Venn diagram below?',
    hasImage: true,
    visualId: 'c2-5',
    imageDescription: 'Venn diagram with shaded region'
  },
  {
    id: 'c2-6',
    chapter: Chapter.TWO,
    number: '6',
    question: 'Convert the Mayan numerals into Base 10. Show your work.',
    hasImage: true,
    visualId: 'c2-6',
    imageDescription: 'Mayan numeral glyphs'
  },
  {
    id: 'c2-7',
    chapter: Chapter.TWO,
    number: '7',
    question: 'Convert the following numbers to base-10:',
    hasImage: false,
    subQuestions: [
      { label: '', text: '1043₅ =' },
      { label: '', text: '432₅ =' },
      { label: '', text: '100101₂ =' },
      { label: '', text: '11011₂ =' }
    ]
  },
  {
    id: 'c2-8',
    chapter: Chapter.TWO,
    number: '8',
    question: 'Shade in the Venn Diagrams to represent each of the indicated sets.',
    hasImage: true,
    visualId: 'c2-8',
    imageDescription: 'Six blank Venn diagram templates (A∪B, A∩B, Ā, Ā∩B̄, A−B, A−B̄)'
  },
  {
    id: 'c2-9',
    chapter: Chapter.TWO,
    number: '9',
    question: 'For the Venn diagram below, find the following:',
    hasImage: true,
    visualId: 'c2-9',
    imageDescription: 'Venn diagram with shapes',
    subQuestions: [
      { label: 'a)', text: 'A ∪ B =' },
      { label: 'b)', text: 'A − B̄\' =' },
      { label: 'c)', text: 'Ā ∩ B̄\' =' }
    ]
  },
  {
    id: 'c2-10',
    chapter: Chapter.TWO,
    number: '10',
    question: 'Change 273 to Roman numerals.',
    hasImage: true,
    visualId: 'c2-10',
    imageDescription: 'Reference: I=1, V=5, X=10, L=50, C=100, D=500, M=1000'
  },
  {
    id: 'c2-11',
    chapter: Chapter.TWO,
    number: '11',
    question: 'Change MCDLVI to Hindu-Arabic numerals.',
    hasImage: false,
  },
  {
    id: 'c2-12',
    chapter: Chapter.TWO,
    number: '12',
    question: 'Suppose U = {1,2,3,4,5,6,7,8,9,10}, A = {4,5,8,10}, and B = {2,3,4,5,8}. Find each:',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: 'Aᶜ ∩ B =' },
      { label: 'b)', text: '(A ∩ B)ᶜ =' },
      { label: 'c)', text: 'Aᶜ ∪ B =' }
    ]
  },
  {
    id: 'c2-13',
    chapter: Chapter.TWO,
    number: '13',
    question: 'Choose the answer that best describes the relationship between {y} and {2, B, y}:',
    hasImage: false,
    choices: [
      'a) {y} ⊂ {2, B, y}',
      'b) {y} ⊆ {2, B, y}',
      'c) Both a and b',
      'd) Neither a nor b'
    ]
  },
  {
    id: 'c2-14',
    chapter: Chapter.TWO,
    number: '14',
    question: 'Use the three-circle Venn diagram (Math / History / Science) to answer the following:',
    hasImage: true,
    visualId: 'c2-14',
    imageDescription: 'Three-circle Venn diagram (Math/History/Science with values 18, 19, 6, 17, 8, 5, 3, 9)',
    subQuestions: [
      { label: 'a)', text: 'How many students are taking math?' },
      { label: 'b)', text: 'How many students are taking science and history?' },
      { label: 'c)', text: 'How many students are taking math and science, but NOT history?' }
    ]
  },
  {
    id: 'c2-15',
    chapter: Chapter.TWO,
    number: '15',
    question: 'Which of the sets below are equal to {1, 3, 5, 7, 9}? Select all that apply.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '{5, 1, 3, 1, 7, 1, 9, 1}' },
      { label: '', text: '{2, 3, 5, 7, 9}' },
      { label: '', text: '{1, 3, 5, 1, 7, 9}' },
      { label: '', text: '{1, 7, 9, 5, 3}' }
    ],
    imageDescription: 'Which of the sets above are equivalent to {1, 3, 5, 7, 9}?'
  },

  // --- CHAPTER 3 ---
  {
    id: 'c3-1',
    chapter: Chapter.THREE,
    number: '1',
    question: 'Use any method to find:',
    hasImage: false,
    subQuestions: [
      { label: '', text: 'Sum: 14₅ + 23₅ =' },
      { label: '', text: 'Difference: 42₅ − 24₅ =' }
    ]
  },
  {
    id: 'c3-2',
    chapter: Chapter.THREE,
    number: '2',
    question: 'Find the quotient and remainder using repeated subtraction: 17 ÷ 5',
    hasImage: false,
  },
  {
    id: 'c3-3',
    chapter: Chapter.THREE,
    number: '3',
    question: 'Calculate mentally. Show all steps for full credit: 12 × 14 =',
    hasImage: false,
  },
  {
    id: 'c3-4',
    chapter: Chapter.THREE,
    number: '4',
    question: 'Calculate mentally. Describe your method for each.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '0.5 × (327 × 4)' },
      { label: 'b)', text: '6.5 × 28' },
      { label: 'c)', text: '5 × 1.6 + 2.4 × 5' },
      { label: 'd)', text: '23.21 − 9.98' }
    ]
  },
  {
    id: 'c3-5',
    chapter: Chapter.THREE,
    number: '5',
    question: 'What mathematical operation do you complete first to correctly evaluate each expression?',
    hasImage: false,
    subQuestions: [
      { label: '', text: '3² · 2 − 2(3 − 2)⁴' },
      { label: '', text: '3² · 2 − 2 + 4' },
      { label: '', text: '2 − 2 + 4(3)²' }
    ]
  },
  {
    id: 'c3-6',
    chapter: Chapter.THREE,
    number: '6',
    question: 'Fill in the addition and multiplication tables in base five.',
    hasImage: true,
    visualId: 'c3-6',
    imageDescription: 'Base-five multiplication table (5×5, rows and columns 0–4)'
  },
  {
    id: 'c3-7',
    chapter: Chapter.THREE,
    number: '7',
    question: 'Use the properties of exponents to order from smallest to largest: 4³⁰, 32¹⁰, 8²⁰',
    hasImage: false,
  },
  {
    id: 'c3-8',
    chapter: Chapter.THREE,
    number: '8',
    question: 'Write as a single exponent:',
    hasImage: false,
    subQuestions: [
      { label: '', text: '3² · 7² =' },
      { label: '', text: '27 · 3⁷ =' },
      { label: '', text: '9² ÷ 81 =' },
      { label: '', text: '4⁴ ÷ 2⁵ =' },
      { label: '', text: '4² · 100 · 5⁴ =' },
      { label: '', text: '4⁰ ÷ 9⁰ =' }
    ]
  },
  {
    id: 'c3-9',
    chapter: Chapter.THREE,
    number: '9',
    question: 'For what value of x is the equation true? 27 · 3ˣ = 9³',
    hasImage: false,
  },
  {
    id: 'c3-10',
    chapter: Chapter.THREE,
    number: '10',
    question: 'Which one of the following sets is closed under subtraction? Under addition?',
    hasImage: false,
    subQuestions: [
      { label: 'Set 1', text: '{0}' },
      { label: 'Set 2', text: '{1}' },
      { label: 'Set 3', text: '{10, 20, 30, …}' },
      { label: 'Set 4', text: '{Numbers less than 10}' }
    ]
  },
  {
    id: 'c3-11',
    chapter: Chapter.THREE,
    number: '11',
    question: 'Which best describes the model shown in the image?',
    hasImage: true,
    visualId: 'c3-11',
    imageDescription: 'Number line with arrows showing 2, then 5'
  },
  {
    id: 'c3-12',
    chapter: Chapter.THREE,
    number: '12',
    question: 'Find the nonzero whole number n in the definition of "less than" that verifies: 1 < 8',
    hasImage: false,
  },
  {
    id: 'c3-13',
    chapter: Chapter.THREE,
    number: '13',
    question: 'Use the missing addend approach to rewrite: 43 − 26 = 17. Also, identify the Associative Property of Addition.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '2 + 7 = 7 + 2' },
      { label: 'b)', text: '2 + 0 = 2' },
      { label: 'c)', text: '(2 + 7) + 5 = 2 + (7 + 5)' }
    ]
  },
  {
    id: 'c3-14',
    chapter: Chapter.THREE,
    number: '14',
    question: 'Write two subtraction statements equivalent to: 18 + 16 = 34. Also, write a multiplication problem for the circle-pair diagram.',
    hasImage: true,
    visualId: 'c3-14',
    imageDescription: 'Four groups of two circles in a 2×2 array'
  },
  {
    id: 'c3-15',
    chapter: Chapter.THREE,
    number: '15',
    question: 'Which multiplication model/approach is suggested by the diagram?',
    hasImage: true,
    visualId: 'c3-14', // Reusing visualId
    choices: [
      'a) Measurement Model; rectangular array approach',
      'b) Measurement Model; repeated-addition approach',
      'c) Set Model; rectangular array approach',
      'd) Set Model; repeated-addition approach'
    ]
  },
  {
    id: 'c3-16',
    chapter: Chapter.THREE,
    number: '16',
    question: 'Trevon has a muffin recipe that calls for 4 cups of flour. How many batches can he make if he has 32 cups of flour available? Which model of division is being used — Sharing or Measurement?',
    hasImage: false,
  },
  {
    id: 'c3-17',
    chapter: Chapter.THREE,
    number: '17',
    question: 'Identify those sets that are closed under multiplication:',
    hasImage: false,
    subQuestions: [
      { label: 'Set 1', text: '{0}' },
      { label: 'Set 2', text: '{1}' },
      { label: 'Set 3', text: '{10, 20, 30, …}' },
      { label: 'Set 4', text: '{Numbers less than 10}' }
    ]
  },

  // --- CHAPTER 4 ---
  {
    id: 'c4-1',
    chapter: Chapter.FOUR,
    number: '1',
    question: 'Use the Scaffold Method (partial quotients) to find the quotient for 567 ÷ 13.',
    hasImage: false,
  },
  {
    id: 'c4-2',
    chapter: Chapter.FOUR,
    number: '2',
    question: 'In the division problem below, what number does the shaded box represent?',
    hasImage: true,
    visualId: 'c4-2',
    imageDescription: 'Division problem: 10 ) ░░░ = 12 remainder 4'
  },
  {
    id: 'c4-3',
    chapter: Chapter.FOUR,
    number: '3',
    question: 'Model the product using a rectangular array model: 15 × 24',
    hasImage: false,
  },
  {
    id: 'c4-4',
    chapter: Chapter.FOUR,
    number: '4',
    question: 'Find the difference: 243₅ − 34₅ =',
    hasImage: false,
  },
  {
    id: 'c4-5',
    chapter: Chapter.FOUR,
    number: '5',
    question: 'Find the product: (23₅)(41₅) =',
    hasImage: false,
  },
  {
    id: 'c4-6',
    chapter: Chapter.FOUR,
    number: '6',
    question: 'Use rounding to mentally estimate each (try two ways — no calculators!):',
    hasImage: false,
    subQuestions: [
      { label: '', text: '9846 + 3460 ≈' },
      { label: '', text: '5656 − 1234 ≈' }
    ]
  },
  {
    id: 'c4-7',
    chapter: Chapter.FOUR,
    number: '7',
    question: 'Use thinking strategies (compatible numbers) to compute the exact value:',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '6 + 57 + 4 =' },
      { label: 'b)', text: '57 − 5 − 15 =' },
      { label: 'c)', text: '17 × 4 × 25 =' },
      { label: 'd)', text: '189 ÷ 3 =' }
    ]
  },
  {
    id: 'c4-8',
    chapter: Chapter.FOUR,
    number: '8',
    question: 'Find the answer using an alternative algorithm: 521 − 263 =',
    hasImage: false,
  },
  {
    id: 'c4-9',
    chapter: Chapter.FOUR,
    number: '9',
    question: 'Calculate using the method indicated:',
    hasImage: false,
    subQuestions: [
      { label: 'Additive compensation', text: '48 + 39 =' },
      { label: 'Multiplicative compensation', text: '68 × 5 =' },
      { label: 'Special product', text: '25 × 24 =' },
      { label: 'Special product', text: '5 × 46 =' },
      { label: 'Special product', text: '80 × 99 =' }
    ]
  },
  {
    id: 'c4-10',
    chapter: Chapter.FOUR,
    number: '10',
    question: 'Use the lattice method to find the sum (527 + 374) and the product (429 × 31).',
    hasImage: true,
    visualId: 'c4-10',
    imageDescription: 'Blank lattice addition grid for 527 + 374 and blank lattice multiplication grid for 429 × 31'
  },
  {
    id: 'c4-11',
    chapter: Chapter.FOUR,
    number: '11',
    question: 'Give the range estimate for the answer using only leading digits and find the range estimate for the product.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '295 + 32 is between ____ and ____' },
      { label: '', text: '3714 × 54 is between ____ and ____' }
    ]
  },
  {
    id: 'c4-12',
    chapter: Chapter.FOUR,
    number: '12',
    question: 'Use the Intermediate Algorithm to multiply: 67 × 45 =. Also, use the Scaffold Method (partial quotients) to divide: 1891 ÷ 9 =',
    hasImage: false,
  },
  {
    id: 'c4-13',
    chapter: Chapter.FOUR,
    number: '13',
    question: 'Compute each using base-5:',
    hasImage: false,
    subQuestions: [
      { label: '', text: '431₅ − 24₅ =' },
      { label: '', text: '(143₅)(3₅) =' },
      { label: '', text: '123₅ + 104₅ =' }
    ]
  },
  // --- CHAPTER 5 ---
  {
    id: 'c5-1',
    chapter: Chapter.FIVE,
    number: '1',
    question: 'Which of the following true statements proves that 119 is not a prime number? Explain why you chose your answer.',
    hasImage: false,
    choices: [
      'A. 17 x 7 = 119',
      'B. 119 x 1 = 119',
      'C. 119 is greater than 100.',
      'D. 119 is an odd number.',
      'E. 119 is not divisible by 3.'
    ]
  },
  {
    id: 'c5-2',
    chapter: Chapter.FIVE,
    number: '2',
    question: 'Use at least TWO different methods to find the following: GCF(60, 84) and LCM(15, 18).',
    hasImage: false,
  },
  {
    id: 'c5-3',
    chapter: Chapter.FIVE,
    number: '3',
    question: 'Use at least TWO different methods to find the following: GCF(144, 250) and LCM(150, 220).',
    hasImage: false,
  },
  {
    id: 'c5-4',
    chapter: Chapter.FIVE,
    number: '4',
    question: 'A certain even number is divisible by 9. This number is between 100 and 120. What is the number?',
    hasImage: false,
  },
  {
    id: 'c5-5',
    chapter: Chapter.FIVE,
    number: '5',
    question: 'Give the prime factorization of 212.',
    hasImage: false,
  },
  {
    id: 'c5-6',
    chapter: Chapter.FIVE,
    number: '6',
    question: 'What is the smallest counting number divisible by 2, 4, 5, 6?',
    hasImage: false,
  },
  {
    id: 'c5-7',
    chapter: Chapter.FIVE,
    number: '7',
    question: 'Determine the number of factors for 1620.',
    hasImage: false,
  },
  {
    id: 'c5-8',
    chapter: Chapter.FIVE,
    number: '8',
    question: 'Use the Prime Factor Test to determine if 217 is a prime number.',
    hasImage: false,
  },
  {
    id: 'c5-9',
    chapter: Chapter.FIVE,
    number: '9',
    question: 'Determine if the following is True or False. Support your answer using the appropriate divisibility test. Show all work.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '2 | 7,534' },
      { label: '', text: '4 | 83,756,356' },
      { label: '', text: '8 | 373,400,328' }
    ]
  },
  {
    id: 'c5-10',
    chapter: Chapter.FIVE,
    number: '10',
    question: 'Determine if the following is True or False. Support your answer using the appropriate divisibility test for 3, 5, 9, and 10.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '3 | 23,787' },
      { label: '', text: '5 | 45,675' },
      { label: '', text: '9 | 33,581,025' },
      { label: '', text: '10 | 754,381,884' }
    ]
  },
  {
    id: 'c5-11',
    chapter: Chapter.FIVE,
    number: '11',
    question: 'Determine the number of factors in each.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '212' },
      { label: 'b)', text: '3⁴ • 5²' }
    ]
  },
  {
    id: 'c5-12',
    chapter: Chapter.FIVE,
    number: '12',
    question: 'List all the numbers in order between 10 and 25 that have exactly two factors.',
    hasImage: false,
  },
  {
    id: 'c5-13',
    chapter: Chapter.FIVE,
    number: '13',
    question: 'Use the Euclidean Algorithm to compute the greatest common factor of the numbers given. Include all steps.',
    hasImage: false,
    subQuestions: [
      { label: '', text: 'GCF(154, 91)' }
    ]
  },
  {
    id: 'c5-14',
    chapter: Chapter.FIVE,
    number: '14',
    question: 'Penny and Sheldon are assembling hair clips. Penny can assemble a hair clip in 6 minutes and Sheldon can assemble a hair clip in 7 minutes.',
    hasImage: false,
    subQuestions: [
      { label: 'Part 1', text: 'If they start making the hair clips at the same time, what is the least amount of minutes it will take for them to finish a hair clip at the same time?' },
      { label: 'Part 2', text: 'After this amount of minutes, how many hair clips will Penny have made?' },
      { label: 'Part 3', text: 'After this amount of minutes, how many hair clips will Sheldon have made?' }
    ]
  },

  // --- CHAPTER 6 ---
  {
    id: 'c6-1',
    chapter: Chapter.SIX,
    number: '1',
    question: 'Creating Equivalent Fractions. Use the image below to answer the following questions. Note: One circle is the unit.',
    hasImage: true,
    visualId: 'c6-1',
    imageDescription: 'Image shows two circles divided into 8 sections. First circle is fully shaded. Second circle has 5 of 8 sections shaded.',
    subQuestions: [
      { label: '1', text: 'Determine the improper fraction that represents the shaded portion of the circles.' },
      { label: '2', text: 'Write an improper fraction with a denominator of 32 that is equivalent to the shaded portion of the circles.' },
      { label: '3', text: 'Write a mixed number that represents the shaded portion of the circles.' }
    ]
  },
  {
    id: 'c6-2',
    chapter: Chapter.SIX,
    number: '2',
    question: 'Identify the fractions labeled with the letters A and B on the scale below.',
    hasImage: true,
    visualId: 'c6-2',
    imageDescription: 'A number line starting at 0 and ending at 1. There are 7 equal intervals. Point A is at the 1st mark. Point B is at the 3rd mark.',
  },
  {
    id: 'c6-3',
    chapter: Chapter.SIX,
    number: '3',
    question: 'Use the methods learned in class to put the fractions in order from smallest to largest.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '5/6, 5/8, 5/9, 5/10, and 5/11' }
    ]
  },
  {
    id: 'c6-4',
    chapter: Chapter.SIX,
    number: '4',
    question: 'How would you interpret 3/5 in terms of “copies of”?',
    hasImage: false,
    choices: [
      '3 copies of 1/5',
      '3 copies of 5',
      '5 copies of 3',
      '5 copies of 1/3'
    ]
  },
  {
    id: 'c6-5',
    chapter: Chapter.SIX,
    number: '5',
    question: 'Compute and show all of your work.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '3/8 + 1/4 - 1/3' },
      { label: 'b)', text: '2/30 × 6/9 × 4/8' }
    ]
  },
  {
    id: 'c6-6',
    chapter: Chapter.SIX,
    number: '6',
    question: 'Express the following fraction in simplest form:',
    hasImage: false,
    subQuestions: [
      { label: '', text: '52/88' }
    ]
  },
  {
    id: 'c6-7',
    chapter: Chapter.SIX,
    number: '7',
    question: 'In the past year and a half, Alfred’s dog gained an average of 2/5 pound each month. Today, Alfred’s dog weighs 75.5 pounds. How much did the dog weigh a year and a half ago?',
    hasImage: false,
  },
  {
    id: 'c6-8',
    chapter: Chapter.SIX,
    number: '8',
    question: 'Use visual representation to compute.',
    hasImage: false,
    subQuestions: [
      { label: 'a.', text: '2/3 * 5/7' },
      { label: 'b.', text: '6/7 ÷ 2/7' }
    ]
  },
  {
    id: 'c6-9',
    chapter: Chapter.SIX,
    number: '9',
    question: 'Use three different denominators to find the sum. Then verify they are the same sum.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '2/3 + 5/6' }
    ]
  },
  {
    id: 'c6-10',
    chapter: Chapter.SIX,
    number: '10',
    question: 'Find the difference in two different ways.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '2 1/3 - 2/3' }
    ]
  },
  {
    id: 'c6-11',
    chapter: Chapter.SIX,
    number: '11',
    question: 'Add the numbers.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '1/5, 1/50, 1/500' },
      { label: 'b)', text: '5/10, 5/100, 5/1000' }
    ]
  },
  {
    id: 'c6-12',
    chapter: Chapter.SIX,
    number: '12',
    question: 'By looking at the final drawing someone made to model a multiplication of two fractions, determine which multiplication was performed.',
    hasImage: true,
    visualId: 'c6-12',
    imageDescription: 'A rectangular area model with dots. It shows a grid with rows and columns selected, representing a fraction multiplication.'
  },
  {
    id: 'c6-13',
    chapter: Chapter.SIX,
    number: '13',
    question: 'Show visually the quotient for 3 ÷ 2/5. Then compute the quotient using the standard algorithm and by complex fractions.',
    hasImage: true,
    visualId: 'c6-13',
    imageDescription: 'Three rectangular boxes, likely representing 3 wholes.'
  },
  {
    id: 'c6-14',
    chapter: Chapter.SIX,
    number: '14',
    question: 'Order the following fractions from least to greatest. Clearly show your steps.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '8/17, 10/21, 6/11' }
    ]
  },
  {
    id: 'c6-15',
    chapter: Chapter.SIX,
    number: '15',
    question: 'Find a fraction greater than 17/33, but less than 69/132. Clearly show how you derived your answer.',
    hasImage: false,
  },
  {
    id: 'c6-16',
    chapter: Chapter.SIX,
    number: '16',
    question: 'Mario has 1/3 of a pizza. He will split the pizza evenly between his 4 children. What fraction of the entire pizza will each child be given?',
    hasImage: false,
  },
  {
    id: 'c6-17',
    chapter: Chapter.SIX,
    number: '17',
    question: 'Your student tells you that one-half of the vehicles in the teacher’s parking lot are automobiles, one-third are trucks and three are motorcycles. How many vehicles are in the teacher’s parking lot?',
    hasImage: false,
  },
  {
    id: 'c6-18',
    chapter: Chapter.SIX,
    number: '18',
    question: 'Find the sum and difference (first mixed number minus the second mixed number) for the following pair of mixed numbers. The answer should be written as a mixed number.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '6 4/5, 2 1/10' }
    ]
  },
  {
    id: 'c6-19',
    chapter: Chapter.SIX,
    number: '19',
    question: 'One evening, Kathleen devoted 2/5 of her study time to mathematics, 3/20 of her time to Spanish, 1/3 of her time to biology, and the remaining 35 minutes to English. How much time, in minutes, did she spend studying Spanish?',
    hasImage: false,
  },
  {
    id: 'c6-20',
    chapter: Chapter.SIX,
    number: '20',
    question: 'Express 23/4 as a mixed number. (Do this two different ways)',
    hasImage: false,
  },
  {
    id: 'c6-21',
    chapter: Chapter.SIX,
    number: '21',
    question: 'Divide two different ways. Write your answer in lowest terms.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '3 2/3 ÷ 5/6' }
    ]
  },
  {
    id: 'c6-22',
    chapter: Chapter.SIX,
    number: '22',
    question: 'What is the multiplicative inverse for the following:',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '1/3' },
      { label: 'b)', text: '3 2/3' },
      { label: 'c)', text: '7/5' }
    ]
  },

  // --- CHAPTER 7 ---
  {
    id: 'c7-1',
    chapter: Chapter.SEVEN,
    number: '1',
    question: 'On the number line above, the arrow is pointing to a number that is closest to which of the following? Explain how you arrived at your answer.',
    hasImage: true,
    visualId: 'c7-1',
    imageDescription: 'A number line from -2 to 2 with ticks at every 0.5. An arrow points to 0.37.',
    choices: [
      'A. 0.20',
      'B. 0.37',
      'C. 0.62',
      'D. 0.75',
      'E. 1.62'
    ]
  },
  {
    id: 'c7-2',
    chapter: Chapter.SEVEN,
    number: '2',
    question: 'Write the decimals in numbers.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: 'two hundred fifty three and eighty six hundredths' },
      { label: 'b)', text: 'eighty-nine and seventy-one hundredths' },
      { label: 'c)', text: 'ninety seven hundredths' }
    ]
  },
  {
    id: 'c7-3',
    chapter: Chapter.SEVEN,
    number: '3',
    question: 'Identify the decimals labeled A, B, C.',
    hasImage: true,
    visualId: 'c7-3',
    imageDescription: 'Number line with points C, A, B at 7.07, 7.13, 7.21 respectively. Blue tick marks at 7.1 and 7.2.'
  },
  {
    id: 'c7-4',
    chapter: Chapter.SEVEN,
    number: '4',
    question: 'Arrange the numbers given below from least to greatest.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '4.07, 7.404, 0.74, 0.704' }
    ]
  },
  {
    id: 'c7-5',
    chapter: Chapter.SEVEN,
    number: '5',
    question: 'Rima and Eric have earned a total of 135 tokens to buy items at the school store. The ratio of the number of tokens that Rima has to the number of tokens that Eric has is 8 to 7. How many tokens does Rima have?',
    hasImage: false,
  },
  {
    id: 'c7-5b',
    chapter: Chapter.SEVEN,
    number: '5 (Part 2)',
    question: 'The ratio of boys to girls to adults at a school party was 6:5:2. There were 78 people at the party. How many of them were adults?',
    hasImage: false,
  },
  {
    id: 'c7-6',
    chapter: Chapter.SEVEN,
    number: '6',
    question: 'Add the numbers and write this sum as a decimal.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '7/10, 7/100, and 7/1000' }
    ]
  },
  {
    id: 'c7-7',
    chapter: Chapter.SEVEN,
    number: '7',
    question: 'What number is represented by point A on the number line below? Show how you got your answer.',
    hasImage: true,
    visualId: 'c7-7',
    imageDescription: 'Number line showing values 0.005 and 0.006. Point A is exactly in the middle between them.'
  },
  {
    id: 'c7-8',
    chapter: Chapter.SEVEN,
    number: '8',
    question: 'What percent of 175 is 7.5?',
    hasImage: false,
  },
  {
    id: 'c7-9',
    chapter: Chapter.SEVEN,
    number: '9',
    question: 'Arrange the following from smallest to largest.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '1/3, 0.3, 3%, 2/7' }
    ]
  },
  {
    id: 'c7-10',
    chapter: Chapter.SEVEN,
    number: '10',
    question: 'Stacie rides her bike 3 miles in 12 minutes. At this rate, how long will it take her to ride her bike 7 miles? Solve these two different ways.',
    hasImage: false,
  },
  {
    id: 'c7-11',
    chapter: Chapter.SEVEN,
    number: '11',
    question: 'If Nicole walks 4 miles in 40 minutes, then Nicole will walk how far in 100 minutes if she walks at the same speed the whole time? If necessary, round your answer to the nearest tenth of a mile.',
    hasImage: false,
  },
  {
    id: 'c7-12',
    chapter: Chapter.SEVEN,
    number: '12',
    question: 'Use fractions to show the following calculations:',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '0.0024 + 21.26 + 2.03' },
      { label: 'b)', text: '1.26 * 2.03' }
    ]
  },
  {
    id: 'c7-13',
    chapter: Chapter.SEVEN,
    number: '13',
    question: 'Express .25 (bar over 25) in its fractional form.',
    hasImage: false,
  },
  {
    id: 'c7-14',
    chapter: Chapter.SEVEN,
    number: '14',
    question: 'Write a fraction in the simplest form that is equivalent to each ratio.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '12 to 48' },
      { label: 'b)', text: '2.5 to 7.5' }
    ]
  },
  {
    id: 'c7-15',
    chapter: Chapter.SEVEN,
    number: '15',
    question: 'Joshua noticed that 50% of the animals at the shelter were dogs and so he concluded that the ratio of dogs to other animals was 1:2. Is he correct? Explain.',
    hasImage: false,
  },
  {
    id: 'c7-16',
    chapter: Chapter.SEVEN,
    number: '16',
    question: 'In class 1 the ratio of girls to boys is 6:4. In class 2 the ratio of girls to boys is 1.5:1. Suppose that each class has 30 students. Do these ratios represent the same relative amounts? Explain your answer.',
    hasImage: false,
  },
  {
    id: 'c7-17',
    chapter: Chapter.SEVEN,
    number: '17',
    question: 'Round 47.34956 to the nearest:',
    hasImage: false,
    subQuestions: [
      { label: '(a)', text: 'tenth' },
      { label: '(b)', text: 'hundredth' },
      { label: '(c)', text: 'thousandth' },
      { label: '(d)', text: 'ten thousandth' }
    ]
  },
  {
    id: 'c7-18',
    chapter: Chapter.SEVEN,
    number: '18',
    question: 'Decide whether the following fractions terminate in their decimal form. If a fraction terminates, tell in how many places and explain how you can tell from the fraction form.',
    hasImage: false,
    subQuestions: [
      { label: '(a)', text: '9/21' },
      { label: '(b)', text: '15/40' }
    ]
  },
  {
    id: 'c7-19',
    chapter: Chapter.SEVEN,
    number: '19',
    question: 'Write each decimal in its expanded form and as a fraction in simplified form.',
    hasImage: false,
    subQuestions: [
      { label: '(a)', text: '0.875' },
      { label: '(b)', text: '5.1234' }
    ]
  },
  {
    id: 'c7-20',
    chapter: Chapter.SEVEN,
    number: '20',
    question: 'Washer and dryer were purchased and a 8.5% sales tax was added to the purchase price. If the total bill was $1410.49, how much did the washer and dryer cost?',
    hasImage: false,
  },
  {
    id: 'c7-21',
    chapter: Chapter.SEVEN,
    number: '21',
    question: 'Tracey paid $135 for an item that was originally priced at $340. What percent of the original price did Tracey pay? Round to the nearest tenth of a percent.',
    hasImage: false,
  },
  {
    id: 'c7-22',
    chapter: Chapter.SEVEN,
    number: '22',
    question: 'Find the following decimal in scientific notation.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '23000000' },
      { label: 'b)', text: '734000' }
    ]
  },
  {
    id: 'c7-23',
    chapter: Chapter.SEVEN,
    number: '23',
    question: 'Rewrite this number in decimal notation.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '3.14 x 10⁸' },
      { label: 'b)', text: '2.718 x 10⁹' }
    ]
  },
  {
    id: 'c7-24',
    chapter: Chapter.SEVEN,
    number: '24',
    question: 'Amy can ride her bike 4 miles in 30 minutes. Steven can ride his bike 3 miles in 24 minutes. If they both live three miles from school, and they start riding at the same time and ride at their current rates, how long will one have to wait for the other to arrive?',
    hasImage: false,
  },
  {
    id: 'c7-25',
    chapter: Chapter.SEVEN,
    number: '25',
    question: 'Write 42.905 in expanded form and as a fraction in simplified form.',
    hasImage: false,
  },

  // --- CHAPTER 8 ---
  {
    id: 'c8-1',
    chapter: Chapter.EIGHT,
    number: '1',
    question: 'Use the definition [ a – b = a + (-b) ] for integers to find the following differences. Show your work.',
    hasImage: false,
    subQuestions: [
      { label: '(a)', text: '(-8) – 3 – (-4) =' },
      { label: '(b)', text: '4 – 5 – (-5) =' }
    ]
  },
  {
    id: 'c8-2',
    chapter: Chapter.EIGHT,
    number: '2',
    question: 'Use chip pictures or + and – signs to calculate the following without converting signs.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '6 - 2' },
      { label: 'b)', text: '-4 - (-1)' },
      { label: 'c)', text: '-2 - 3' },
      { label: 'd)', text: '-3 + 5' }
    ]
  },
  {
    id: 'c8-3',
    chapter: Chapter.EIGHT,
    number: '3',
    question: 'Write and evaluate an integer expression for the following story problems.',
    hasImage: false,
    subQuestions: [
      { label: '(a)', text: 'If it is 5º outside and the temperature will drop 17º in the next six hours, how cold will it get?' },
      { label: '(b)', text: 'A scuba diver swam 96 feet beneath the surface of the lake. He then climbs up 49 feet. What is his depth now?' },
      { label: '(c)', text: 'Sonny has $75 to spend. The purchase he wants to make requires $93. If he borrows the extra money that he needs, how much does he need to borrow?' }
    ]
  },
  {
    id: 'c8-4',
    chapter: Chapter.EIGHT,
    number: '4',
    question: 'Suppose you want to subtract: 1 - 14. Re-write this subtraction as an ADDITION of signed numbers.',
    hasImage: false,
  },
  {
    id: 'c8-5',
    chapter: Chapter.EIGHT,
    number: '5',
    question: 'Suppose you want to subtract: 1 - (-14). Re-write this subtraction as an ADDITION of signed numbers.',
    hasImage: false,
  },
  {
    id: 'c8-6',
    chapter: Chapter.EIGHT,
    number: '6',
    question: 'Which of the following statements are TRUE? Select ALL true statements. (HINT: try different numbers to check each statement.)',
    hasImage: false,
    choices: [
      'A positive number minus a negative number is always a positive number.',
      'Zero minus a number is the same as a number minus zero.',
      'The difference of a number and its opposite gives you zero.',
      'Subtracting a - b is the same as adding a + (-b).',
      'Subtracting two negative numbers always gives you a negative number.',
      'Subtracting a positive number from a negative number always gives you a negative number.'
    ]
  },
  {
    id: 'c8-7',
    chapter: Chapter.EIGHT,
    number: '7',
    question: 'Find the following decimal in scientific notation.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '0.00023' },
      { label: 'b)', text: '0.00000734' }
    ]
  },
  {
    id: 'c8-8',
    chapter: Chapter.EIGHT,
    number: '8',
    question: 'Rewrite this number in decimal notation.',
    hasImage: false,
    subQuestions: [
      { label: 'a)', text: '3.14 x 10⁻⁷' },
      { label: 'b)', text: '2.718 x 10⁻⁶' }
    ]
  },
  {
    id: 'c8-9',
    chapter: Chapter.EIGHT,
    number: '9',
    question: 'Use the definition of integer exponents and properties of exponents to write each of the following without exponents.',
    hasImage: false,
    subQuestions: [
      { label: '', text: '3⁻² • 3⁴' },
      { label: '', text: '4⁻⁴ ÷ 2⁴' },
      { label: '', text: '27 • 3⁻³' },
      { label: '', text: '(5⁻¹)⁻²' }
    ]
  }
];