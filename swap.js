let leftHand = "ხმალი";
let rightHand = "ფარი";

console.log(`მარცხენა: ${leftHand}, მარჯვენა: ${rightHand}`);

// temp დროებით ინახავს მარცხენა ხელში ხმალს
// პირდაპირ leftHand = rightHand რომ ყოფილიყო ორივე ხელში ფარს გამოიტანდა
let temp = leftHand;
leftHand = rightHand;
rightHand = temp;

console.log(`მარცხენა: ${leftHand}, მარჯვენა: ${rightHand}`);