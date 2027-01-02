<<<<<<< HEAD
/**** 
console.log("Hi Smila,Welcome to the worls of JavaScript");

var name="Smila";//String
console.log(name);
console.log("typeof",name,"=",typeof name);

var age=38;
console.log(age);//number
console.log("typeof",age,"=",typeof age);

var password=true;
console.log(password);//boolean
console.log("typeof",password,"=",typeof password);

var address;
console.log(address);//undefined
console.log("typeof",address,"=",typeof address);

var value=null;
console.log(value);//null
console.log("typeof",value,"=",typeof value);
*/

/*Array
1. Array is a collection of similar or different types of data.
2. Array is a non-primitive data type.
3. Array is a reference type.
4. Array is an object.
5. Array is a dynamic data structure.
6. Array is a zero-based index data structure.
7. Array is a mutable data structure.
8. Array is a heterogeneous data structure.
9. Array is a linear data structure.
10.
*/
var arr=[10,20,true,"Hello",null];

console.log(arr);
console.log("Length of arr : ",arr.length);
console.log("Type of arr   : ",typeof(arr));//object

//accessing array elements
console.log("First element  : ",arr[0]);
console.log("Second element : ",arr[1]);
console.log("Third element  : ",arr[2]);
console.log("Fourth element : ",arr[3]);
console.log("Fifth element  : ",arr[4]);

//push-adds an elment to the end
arr.push(100);
console.log("After pushing 100 : ",arr);

//pop-removes an element from the end
arr.pop();
console.log("After popping an element : ",arr);

//unshift-adds an element to the beginning
arr.unshift(5);
console.log("After unshifting 5 : ",arr);

//shift-removes an element from the beginning
arr.shift();
console.log("After shifting an element : ",arr);

//indexOf-returns the index of the first occurrence of an element
var index=arr.indexOf(true);
console.log("Index of true in [{arr}]: ",index);

//includes-checks if an element is present in the array or not
var isPresent=arr.includes("He");
=======
/**** 
console.log("Hi Smila,Welcome to the worls of JavaScript");

var name="Smila";//String
console.log(name);
console.log("typeof",name,"=",typeof name);

var age=38;
console.log(age);//number
console.log("typeof",age,"=",typeof age);

var password=true;
console.log(password);//boolean
console.log("typeof",password,"=",typeof password);

var address;
console.log(address);//undefined
console.log("typeof",address,"=",typeof address);

var value=null;
console.log(value);//null
console.log("typeof",value,"=",typeof value);
*/

/*Array
1. Array is a collection of similar or different types of data.
2. Array is a non-primitive data type.
3. Array is a reference type.
4. Array is an object.
5. Array is a dynamic data structure.
6. Array is a zero-based index data structure.
7. Array is a mutable data structure.
8. Array is a heterogeneous data structure.
9. Array is a linear data structure.
10.
*/
var arr=[10,20,true,"Hello",null];

console.log(arr);
console.log("Length of arr : ",arr.length);
console.log("Type of arr   : ",typeof(arr));//object

//accessing array elements
console.log("First element  : ",arr[0]);
console.log("Second element : ",arr[1]);
console.log("Third element  : ",arr[2]);
console.log("Fourth element : ",arr[3]);
console.log("Fifth element  : ",arr[4]);

//push-adds an elment to the end
arr.push(100);
console.log("After pushing 100 : ",arr);

//pop-removes an element from the end
arr.pop();
console.log("After popping an element : ",arr);

//unshift-adds an element to the beginning
arr.unshift(5);
console.log("After unshifting 5 : ",arr);

//shift-removes an element from the beginning
arr.shift();
console.log("After shifting an element : ",arr);

//indexOf-returns the index of the first occurrence of an element
var index=arr.indexOf(true);
console.log("Index of true in [{arr}]: ",index);

//includes-checks if an element is present in the array or not
var isPresent=arr.includes("He");
>>>>>>> 6dfad176d5f354f9e7284531d8b6231b200455e5
console.log("Is 'Hello' present in [{arr}] : ",isPresent);