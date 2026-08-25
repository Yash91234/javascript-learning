
 
const d1 = new Date("2015");          // this will give jan 1 2015 5:30 (+5:30) indian timezone 
const d2 = new Date("2015-03");       // this causes error if UTC midnight is seen from a negative offset eg(-5:30 UTC)
const d3 = new Date("2015-03-25");    // perfect way of writing iso time



 
const d4 = new Date("2015-03-25T12:00:00Z");        // T is time where as Z means the time will be converted into UTC
const d5 = new Date("2015-03-25T12:00:00-06:30");   // here the time is 6:30 hours behind UTC so in indian time 12+6:30= 18:30 and then +5:30 so the day will change to 26
const d6 = new Date("2015-03-25T12:00:00");         // 12:00 local time
 
// not a good way of writing date this is the slash order.
  
const short1 = new Date("03/25/2015");



const long1 = new Date("Mar 25 2015");        // short month name works
const long2 = new Date("25 Mar 2015");        // day first is also fine, order doesn't matter
const long3 = new Date("January 25 2015");    // full month name works too
const long4 = new Date("JANUARY, 25, 2015");  // caps and commas are ignored



const bad1 = new Date("2015/03/25");  // slashes with year first — not defined, browser guesses
const bad2 = new Date("25-03-2015");  // dashes with day first — not defined, may give NaN
const bad3 = new Date("2015-3-25");   // no leading zero, so not valid ISO


// converting a date string into milliseconds, and back into a Date object

const msec = Date.parse("March 21, 2012");  // gives a number — msc since 1 Jan 1970
const fromMsec = new Date(msec);            // turns that number back into a Date object



const invalid = Date.parse("hello");        // NaN
const invalidDate = new Date("hello");      // Invalid Date
