// Use this for writing the current date , time and year
// It is not a live clock 
// shows the device's local time, so different users can see different times


const now = new Date();
console.log(now);


// This will display the date inside the parenthesis but the time will be of midnight UTC
// so for india it will be (5:30am)
// iso represents the international time standard 


const isoDate = new Date("2022-03-25");
console.log(isoDate);


// You can use this when the date and time are fixed 


const longDate = new Date("October 13, 2014 11:13:00");
console.log(longDate);


// Inside the parenthesis there are 7 values 
// These are the maximum number of values that can be stored
// year, month, day, hour, minutes, seconds, and milliseconds


const numDate = new Date(2018, 11, 24, 10, 33, 30, 0);
console.log(numDate);


// Here 90 seconds will split into 60 and 30 
// 60 seconds will be added to 33 minutes which makes it 34 minutes 
// This doesn't show an error but silently fix the error


const overflow = new Date(2018, 11, 24, 10, 33, 90);
console.log(overflow);


// Here 0 is January and so on that's how it works when you write it in this from
// This is a mistake which cannot be fixed as a lot of websites are using this format
// missing values auto-fill: day becomes 1, time becomes 0


const shortForm = new Date(2026, 0);
console.log(shortForm);


// When we use only two digits in the first slot it uses the format 19xx 
// xx is the first value so here 1999 .
// 11 is December and 24 is the day


const oldYear = new Date(99, 11, 24);
console.log(oldYear);


// Only one value inside the () will be treated as milliseconds
// so here 86400000 is 1 day so the date will be 2 January 1970
// counting always starts from 1 Jan 1970 (the epoch), this number = distance from that point


const fromMs = new Date(86400000);
console.log(fromMs);


// To find how much time it takes to run the code we use this method
// we subtract the end time with the starting time and we get the time needed to run the looop


let start = Date.now();
for (let i = 0; i < 1000000; i++) {}
let end = Date.now();
console.log(end - start);


// toString converts the full day, date, time-zone  into text and then displays it.
// toDateString converts only the date into text (no time, no timezone)


console.log(now.toString());
console.log(now.toDateString());
