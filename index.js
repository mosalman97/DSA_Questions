// Array

// 1) find the biggest number in this array ?
let ary1 = [3, 7, 2, 9, 4]; // solution
let largest = ary1[0];
for (let i = 1; i < ary1.length; i++) {
	if (ary1[i] > largest) {
		largest = ary1[i];
	}
}
console.log(largest, "this number is largest");

// 2) find the smallest number in this array?
let ary2 = [6, 1, 8, 3]; // solution
let small = ary2[0];
for (let i = 1; i < ary2.length; i++) {
	if (ary2[i] < small) {
		small = ary2[i];
	}
}
console.log(small, "this number is smallest");
