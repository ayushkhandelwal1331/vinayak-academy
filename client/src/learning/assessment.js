// Original short practice checks. Topics are representative, not a complete syllabus.
const q=(topic,prompt,options,correct,explanation,practice)=>({topic,prompt,options,correct,explanation,practice});
export const assessmentGrades=[6,7,8];
export const assessmentSubjects=[{slug:'maths',name:'Maths'},{slug:'science',name:'Science'}];

export const questionBank={
  '6-maths':[
    q('Fractions','What is 3/4 + 1/8?',['4/12','7/8','1/2','5/8'],1,'Change 3/4 to 6/8. Then 6/8 + 1/8 = 7/8.','Use a common denominator before adding fractions.'),
    q('Factors and multiples','Two lights flash every 6 and 8 seconds. They flash together now. After how many seconds will they next flash together?',['14 seconds','12 seconds','48 seconds','24 seconds'],3,'The first positive number divisible by both 6 and 8 is 24.','List multiples and identify the least common multiple.'),
    q('Decimals','A bottle holds 1.5 litres. If 0.65 litres are poured out, how much is left?',['0.85 litres','0.95 litres','1.15 litres','2.15 litres'],0,'Write 1.50 − 0.65 = 0.85 litres.','Align decimal points when subtracting.'),
    q('Perimeter','A rectangle is 9 cm long and 4 cm wide. What is its perimeter?',['36 cm','13 cm','26 cm','18 cm'],2,'Perimeter = 2 × (9 + 4) = 26 cm.','Add all side lengths; area and perimeter measure different things.'),
    q('Ratio','A bag contains 8 red and 12 blue marbles. What is the ratio of red to blue in simplest form?',['3:2','2:3','4:6','2:5'],1,'8:12 simplifies to 2:3 when both terms are divided by 4.','Simplify a ratio by dividing both terms by their common factor.'),
  ],
  '7-maths':[
    q('Integers','What is −8 + 13 − 6?',['1','−1','−27','11'],1,'−8 + 13 = 5, then 5 − 6 = −1.','Use a number line to practise adding and subtracting signed numbers.'),
    q('Percentage','A ₹600 school bag is discounted by 15%. What is the selling price?',['₹585','₹90','₹690','₹510'],3,'15% of ₹600 is ₹90. Subtract it: ₹600 − ₹90 = ₹510.','Find a percentage of the original amount before applying discounts.'),
    q('Simple equations','If 3x + 5 = 23, what is x?',['6','9','18','7'],0,'Subtract 5 from both sides to get 3x = 18. Divide by 3: x = 6.','Solve equations by keeping both sides balanced.'),
    q('Area','A triangle has a base of 12 cm and a perpendicular height of 7 cm. What is its area?',['84 cm²','19 cm²','42 cm²','38 cm²'],2,'Area = 1/2 × base × height = 1/2 × 12 × 7 = 42 cm².','Draw a triangle and label its perpendicular height before calculating area.'),
    q('Data handling','The scores 7, 9, 11 and 13 have what arithmetic mean?',['9','10','11','40'],1,'Add the four scores to get 40, then divide by 4: 10.','Find the mean by dividing the sum by the number of values.'),
  ],
  '8-maths':[
    q('Rational numbers','What is −3/4 × 8/9?',['2/3','−1/3','−2/3','−3/2'],2,'Multiply numerators and denominators: −24/36 = −2/3.','Practise multiplying and simplifying signed fractions.'),
    q('Linear equations','Solve 5(x − 2) = 20.',['x = 6','x = 2','x = 4','x = 10'],0,'Divide both sides by 5: x − 2 = 4. Add 2: x = 6.','Use inverse operations and check by substitution.'),
    q('Exponents','What is 2³ × 2⁴?',['2¹²','4⁷','2¹','2⁷'],3,'For powers with the same nonzero base, add the exponents: 3 + 4 = 7.','Practise exponent laws using repeated multiplication.'),
    q('Mensuration','A rectangular box is 5 cm long, 4 cm wide and 3 cm high. What is its volume?',['12 cm³','60 cm³','47 cm³','94 cm³'],1,'Volume = length × width × height = 5 × 4 × 3 = 60 cm³.','Distinguish volume from surface area and use cubic units for volume.'),
    q('Comparing quantities','A notebook costs ₹80. Its price increases by 25%. What is the new price?',['₹85','₹105','₹100','₹60'],2,'25% of ₹80 is ₹20. Add it: ₹80 + ₹20 = ₹100.','Apply percentage increases to the original amount.'),
  ],
  '6-science':[
    q('Materials','Which material typically allows light to pass through clearly?',['Clear glass','Cardboard','Wood','An iron sheet'],0,'Clear glass is transparent: light passes through it so objects can be seen clearly.','Compare transparent, translucent and opaque materials using everyday objects.'),
    q('Living things','Which part of most plants absorbs water and mineral nutrients from the soil?',['Flower','Leaf','Stem','Root'],3,'Roots absorb water and minerals from soil and help anchor the plant.','Identify plant parts and describe their functions.'),
    q('Measurement','Which unit is most suitable for measuring the length of a classroom desk?',['Litre','Centimetre','Kilogram','Second'],1,'Centimetres measure short lengths. Litres measure volume, kilograms mass, and seconds time.','Match each physical quantity to a suitable unit.'),
    q('Changes in matter','What happens to liquid water when it freezes?',['It becomes a gas','It disappears','It becomes a solid','It becomes salt'],2,'Freezing changes liquid water into solid ice. It is a change of state, not a new substance.','Explain changes of state using heating and cooling examples.'),
    q('Food and nutrients','Which food is generally a good source of protein?',['Dal (lentils)','Table sugar','Butter','Plain cooking oil'],0,'Lentils contain protein, which the body uses for growth and repair.','Identify the major nutrients and common food sources.'),
  ],
  '7-science':[
    q('Heat transfer','Why does a metal spoon in hot soup become warm at the handle?',['Reflection','Conduction','Evaporation','Magnetism'],1,'Heat travels through the solid metal from the hotter end toward the cooler handle by conduction.','Compare conduction, convection and radiation in daily life.'),
    q('Plant nutrition','Which gas do green plants take in as a raw material for photosynthesis?',['Oxygen','Nitrogen','Hydrogen','Carbon dioxide'],3,'During photosynthesis, green plants use carbon dioxide and water with light energy to make sugars.','Describe the materials and conditions needed for photosynthesis.'),
    q('Acids and bases','What happens to blue litmus paper in an acidic solution?',['It turns red','It turns green','It remains blue','It becomes colourless'],0,'An acid turns blue litmus red. A base turns red litmus blue.','Practise identifying acids and bases using indicators.'),
    q('Physical and chemical changes','Which is a chemical change?',['Melting ice','Cutting paper','Rust forming on iron','Dissolving sugar in water'],2,'Rusting forms new substances from iron reacting with oxygen and moisture. It is a chemical change.','Look for new substances when distinguishing physical and chemical changes.'),
    q('Motion and time','A cyclist travels 120 metres in 20 seconds at constant speed. What is the speed?',['12 m/s','6 m/s','24 m/s','140 m/s'],1,'Speed = distance ÷ time = 120 ÷ 20 = 6 m/s.','Practise converting units and calculating speed from distance and time.'),
  ],
  '8-science':[
    q('Force and pressure','A force of 60 N acts uniformly on an area of 3 m². What pressure does it exert?',['180 Pa','63 Pa','20 Pa','57 Pa'],2,'Pressure = force ÷ area = 60 ÷ 3 = 20 pascals.','Relate pressure to force and contact area.'),
    q('Friction','Why do bicycle brake pads usually need friction to work?',['Friction opposes motion and helps slow the wheels','Friction creates fuel','Friction removes gravity','Friction always increases speed'],0,'Brake pads press against a moving surface. Friction opposes its motion and helps the bicycle slow down.','Describe useful and unwanted friction in everyday situations.'),
    q('Sound','Sound is produced by which process?',['Only heating objects','Only shining light','Only dissolving substances','Vibration of a source'],3,'Sound is produced by vibrations and needs a material medium to travel.','Connect vibrating objects with the sounds they produce.'),
    q('Microorganisms','Which organism is commonly used to make bread dough rise?',['A mosquito','Yeast','A fern','An earthworm'],1,'Yeast ferments sugars and releases carbon dioxide bubbles that help bread dough rise.','Explore helpful and harmful effects of microorganisms.'),
    q('Electricity','In a simple circuit, what happens when an ordinary switch is opened?',['Current doubles','The bulb becomes brighter','Current stops flowing through that path','The battery changes into a magnet'],2,'An open switch breaks the conducting path, so current cannot continue through that path.','Draw open and closed circuits and trace the current path.'),
  ],
};
export function getQuestions(grade,subject){return questionBank[grade+'-'+subject] ?? [];}
export function assess(questions,answers){
  const reviewed=questions.map((question,i)=>({...question,selected:answers[i],isCorrect:answers[i]===question.correct}));
  const score=reviewed.filter(item=>item.isCorrect).length;
  return {score,total:questions.length,reviewed,focus:reviewed.filter(item=>!item.isCorrect).map(({topic,practice})=>({topic,practice})),
    strengths:reviewed.filter(item=>item.isCorrect).map(({topic})=>topic)};
}
