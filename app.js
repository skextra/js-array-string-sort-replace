// ============================================================
// CHALLENGE 1: Array → String and String → Array
// ============================================================

// Convert Array to String WITHOUT .join()
function arrayToString(arr, delimiter = ",") {
  let result = "";
  for (let i = 0; i < arr.length; i++) {
    result += arr[i];
    if (i < arr.length - 1) {
      result += delimiter;
    }
  }
  return result;
}

// Convert String to Array WITHOUT .split()
function stringToArray(str, delimiter = ",") {
  const result = [];
  let current = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === delimiter) {
      result.push(current);
      current = "";
    } else {
      current += str[i];
    }
  }
  result.push(current); // push last segment
  return result;
}

// --- Test Challenge 1 ---
const inputArray = ["a", "b", "c"];
const outputString = arrayToString(inputArray);
console.log("Array → String");
console.log("Input:", inputArray);
console.log("Output:", outputString); // "a,b,c"

const inputString = "a,b,c";
const outputArray = stringToArray(inputString);
console.log("\nString → Array");
console.log("Input:", inputString);
console.log("Output:", outputArray); // ["a", "b", "c"]


// ============================================================
// CHALLENGE 2: Sort Array (Ascending & Descending)
// Using Bubble Sort — NO .sort()
// ============================================================

function sortAscending(arr) {
  const a = [...arr]; // copy to avoid mutation
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        // swap
        let temp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = temp;
      }
    }
  }
  return a;
}

function sortDescending(arr) {
  const a = [...arr]; // copy to avoid mutation
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] < a[j + 1]) {
        // swap
        let temp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = temp;
      }
    }
  }
  return a;
}

// --- Test Challenge 2 ---
const numbers = [5, 2, 9, 1];
console.log("\nSort Array");
console.log("Input:", numbers);
console.log("Ascending:", sortAscending(numbers));   // [1, 2, 5, 9]
console.log("Descending:", sortDescending(numbers)); // [9, 5, 2, 1]


// ============================================================
// CHALLENGE 3: Replace Word in String
// WITHOUT .replace() or .replaceAll()
// ============================================================

function replaceWord(str, target, replacement) {
  let result = "";
  let i = 0;

  while (i < str.length) {
    // Check if target word starts at position i
    let match = true;

    if (i + target.length > str.length) {
      match = false;
    } else {
      for (let j = 0; j < target.length; j++) {
        if (str[i + j] !== target[j]) {
          match = false;
          break;
        }
      }
    }

    // Ensure it's a whole-word match (check boundaries)
    if (match) {
      const before = i === 0 || !isLetter(str[i - 1]);
      const after =
        i + target.length === str.length ||
        !isLetter(str[i + target.length]);

      if (before && after) {
        result += replacement;
        i += target.length;
        continue;
      }
    }

    result += str[i];
    i++;
  }

  return result;
}

function isLetter(char) {
  return (
    (char >= "a" && char <= "z") ||
    (char >= "A" && char <= "Z")
  );
}

// --- Test Challenge 3 ---
const sentence = "My name is abdul. my abdul basit";
const replaced = replaceWord(sentence, "abdul", "Ali");
console.log("\nReplace Word in String");
console.log("Input:   ", sentence);
console.log("Output:  ", replaced); // "My name is Ali. my Ali basit"