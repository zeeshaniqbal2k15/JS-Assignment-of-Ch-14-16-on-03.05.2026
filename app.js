// 1. Declare an empty array using JS (literal) notation to store student names in future.

// var students = [];

// 2. Declare an empty array using JS (object) notation to store student names in future.

// var studentsObj = new Array();

// // 3. Declare and initialize a strings array with using of Join & Split Methods

// var strings = ["SMIT", "Auto Bhan", "Hyderabad,", "Sindh."];
// var str= strings.join(" ")

// document.write("Declare and initialize a strings array using Join Method : " + str)


// var strings = "SMIT AutoBhan Hyderabad Sindh.";
// var str = strings.split(" ");

// document.write("Declare and initialize a strings array using Split Method : " + str);


// // 4. Declare and initialize a numbers array.

// var num = [10, 20, 30, 40];
// var numJoin = num.join(" ");

// document.write("Declare and initialize a numbers array using Join Method" + numJoin)



// 5. Declare and initialize a boolean array.

// var bleanArray = [true, false, true];
// document.write("Declare and initialize a boolean array : " + bleanArray)


// // 6. Declare and initialize a mixed array.

// var mixed = ["You", "are", 21, "years young", true];
// var join=mixed.join(" ")
// document.write("<h3>Declare and initialize a mixed array using join method</h3>" + join);


// 7. Declare and Initialize an array and store available education qualifications in Pakistan (e.g. SSC, HSC, BCS, BS, BCOM, MS, M. Phil., PhD). Show the listed qualifications in your browser.

// var degree = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];

// document.write("<h1>Qualifications</h1>")
// for (var i = 0; i < degree.length; i++) {
//     document.write((i + 1) + ") " + degree[i] + "<br>");
// }



// // 8. Write a program to store 3 student names in an array.Take another array to store score of these three students. Assume that total marks are 500 for each student, display the scores & percentages of students.

// var sNames=  ["Rayyan", "Subhan", "Shozab"]
// var score =  [450, 400, 350]
// var tMarks = [500]

// document.write("<h3>Student Results:</h3>");
// for (var i = 0; i < sNames.length; i++) {
//     var percentage = (score[i] / tMarks) * 100;
//     document.write("Score of "+ sNames[i] + " is " + score[i] + " out of " + tMarks +
//     " & Percentage is (" + percentage.toFixed(2) + "%)<br>");
// }


// // 9. Initialize an array with color names. Display the array elements in your browser.

// var colors = ["Red", "Green", "Blue"];
// document.write("<h3>Colors:</h3>");
// document.write("Initial: " + colors + "<br>");

// // a. Ask the user what color he/she wants to add to the beginning & add that color to the beginning of the array. Display the updated array in your browser.

// var addStart = prompt("Add color to beginning:");
// colors.unshift(addStart);
// document.write("After add start: " + colors + "<br>");

// // b. Ask the user what color he/she wants to add to the end & add that color to the end of the array. Display the updated array in your browser.

// var addEnd = prompt("Add color to end:");
// colors.push(addEnd);
// document.write("After add end: " + colors + "<br>");

// // c. Add two more color to the beginning of the array. Display the updated array in your browser.

// colors.unshift("Yellow", "Pink");
// document.write("Add two at start: " + colors + "<br>");

// // d. Delete the first color in the array. Display the updated array in your browser.

// colors.shift();
// document.write("Delete first: " + colors + "<br>");

// // e. Delete the last color in the array. Display the updated array in your browser.

// colors.pop();
// document.write("Delete last: " + colors + "<br>");

// // f. Ask the user at which index he/she wants to add a color & color name. Then add the color to desired position/index. . Display the updated array in your browser.

// var indexAdd = +prompt("Index to add color:");
// var colorName = prompt("Color name:");
// colors.splice(indexAdd, 0, colorName);
// document.write("After adding: " + colors + "<br>");

// // g. Ask the user at which index he/she wants to delete color(s) & how many colors he/she wants to delete. Then remove the same number of color(s) from user-defined position/index. . Display the updated array in your browser.

// var indexDel = +prompt("Index to delete:");
// var count = +prompt("How many to delete:");
// colors.splice(indexDel, count);
// document.write("After deleting: " + colors + "<br>");


// // 10. Write a program to store student scores in an array & sort the array in ascending order using Array’s sort method.

var scoreArray = [1012, 1045, 2000, 216, 183];

document.write("<h3>Sorting Scores:</h3>");
document.write("Original: " + scoreArray + "<br>");

scoreArray.sort(function(a, b) {
    return a - b;
});

document.write("Sorted array in ascending order: " + scoreArray)