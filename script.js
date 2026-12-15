alert("hello,world");
console.log("This is a simple javascript alert and console");

let studentName = "Menuka Shrestha";
console.log("studentName:" + studentName)

studentName ="Anusha Adhikari";
console.log(studentName);

function showsstudent() {
    
    console.log("student portal");
}

function showPortalMessage() {
    console.log("student portal ready");
}
showPortalMessage();

function showStudentCourse(name, course){
    console.log( name +" - "+course);
}
showStudentCourse("Menuka", "web programming")
showStudentCourse( "web programming", "Menuka")

function getStudentLabel(name, course) {
    return name + " - " + course;
}


function welcome(name) {
    return "Welcome to my portfolio, " + name + "!";
}


function checkAge(age) {
    if (age >= 18) {
        return "You are an adult.";
    } else {
        return "You are young.";
    }
}


function myHobby(hobby) {
    switch (hobby) {
        case "travel":
            return "I like travelling.";
        case "music":
            return "I like listening to music.";
        default:
            return "I like other hobbies.";
    }
}


console.log(welcome("Menuka"));
console.log(checkAge(23));
console.log(myHobby("travel"));

// 1. Create an array with my hobbies
let hobbies = ["Traveling", "Listening to Music", "Watching Drama"];

// 2. Access items using indexes
console.log("My first hobby is: " + hobbies[0]);
console.log("My second hobby is: " + hobbies[1]);

// 3. Display array length
console.log("Total number of hobbies: " + hobbies.length);

// 4. Add a new hobby
hobbies.push("Cooking");
console.log("After adding Cooking: ", hobbies);

// 5. Remove the last hobby
hobbies.pop();
console.log("After removing the last hobby: ", hobbies);

// 6. Use for loop to display all hobbies
console.log("My hobbies are:");

for (let i = 0; i < hobbies.length; i++) {
    console.log((i + 1) + ". " + hobbies[i]);
}

// 7. Use while loop
let count = 0;

while (count < hobbies.length) {
    console.log("Hobby number: " + (count + 1));
    count++;
}

// 8. Explain the results
console.log("The array stores my hobbies.");
console.log("push() adds a new hobby.");
console.log("pop() removes the last hobby.");
console.log("The for loop displays all hobbies.");
console.log("The while loop counts each hobby.");