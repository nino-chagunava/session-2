const name = "ნინო";
const birthYear = 2000;
const isActive = true;
let rank = "შეგირდი";
let completedQuests = 3;

// ასაკის გამოთვლა
const currentYear = 2026;
const age = currentYear - birthYear;

// პირველი ბეჭედი
console.log(`შეგირდი: ${name}
დაბადების წელი: ${birthYear}
ასაკი: ${age}
აქტიური: ${isActive}
რანგი: ${rank}
ქვესტები: ${completedQuests}`);

// ცვლადების ტიპები
console.log(typeof name);
console.log(typeof birthYear);
console.log(typeof isActive);
console.log(typeof rank);
console.log(typeof completedQuests);

// რანგი და ქვესტების რაოდენობა შეიცვალა
rank = "უფროსი შეგირდი";
completedQuests = 5;

//საბოლოო შედეგი
console.log(`შეგირდი: ${name}
დაბადების წელი: ${birthYear}
ასაკი: ${age}
აქტიური: ${isActive}
რანგი: ${rank}
ქვესტები: ${completedQuests}`);


// ოსტატის შეფასება ერთი წინადადებით
const mentorNote = "შეგირდი სწრაფად ითვისებს წესებს.";

// 1) სრული ფორმატი
console.log(`==========
შეგირდი: ${name}
დაბადების წელი: ${birthYear}
ასაკი: ${age}
აქტიური: ${isActive}
რანგი: ${rank}
ქვესტები: ${completedQuests}
შეფასება: ${mentorNote}`);

// 2) მოკლე ფორმატი
console.log(`==========
${name}
რანგი: ${rank}
ქვესტები: ${completedQuests}`);

// 3) ერთხაზიანი ფორმატი
console.log(`==========
${name} · ${rank} · ${completedQuests} ქვესტი · აქტიური: ${isActive}`);