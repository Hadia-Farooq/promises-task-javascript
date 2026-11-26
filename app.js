

// // TASK 1: Simple Callback


// function greet(name, callback) {
//     console.log("Hello " + name);
//     callback();
// }

// function welcome() {
//     console.log("Welcome to JavaScript!");
// }

// greet("Hadia", welcome);


// // TASK 2: Callback with Addition


// function calculate(num1, num2, callback) {
//     callback(num1 + num2);
// }

// function showResult(result) {
//     console.log("Sum:", result);
// }

// calculate(10, 20, showResult);



// // TASK 3: Login Callback


// function login(name1, callback) {
//     console.log(name1 + " logged in successfully");
//     callback();
// }

// function showDashboard() {
//     console.log("Welcome to Dashboard");
// }

// login("Hadia", showDashboard);

// // TASK 4: Callback Hell - Login System


// function loginUser(callback) {
//     setTimeout(() => {
//         console.log("User Logged In");
//         callback();
//     }, 1000);
// }

// function getProfile(callback) {
//     setTimeout(() => {
//         console.log("Profile Loaded");
//         callback();
//     }, 1000);
// }

// function showDashboard() {
//     setTimeout(() => {
//         console.log("Dashboard Displayed");
//     }, 1000);
// }

// loginUser(() => {
//     getProfile(() => {
//         showDashboard();
//     });
// });

// // TASK 5: Callback Hell - Shopping System


// function selectProduct(callback) {
//     setTimeout(() => {
//         console.log("Product Selected");
//         callback();
//     }, 1000);
// }

// function addToCart(callback) {
//     setTimeout(() => {
//         console.log("Product Added to Cart");
//         callback();
//     }, 1000);
// }

// function makePayment(callback) {
//     setTimeout(() => {
//         console.log("Payment Completed");
//         callback();
//     }, 1000);
// }

// function confirmOrder() {
//     setTimeout(() => {
//         console.log("Order Confirmed");
//     }, 1000);
// }

// selectProduct(() => {
//     addToCart(() => {
//         makePayment(() => {
//             confirmOrder();
//         });
//     });
// });



// // TASK 6: Promise - Check Age


// let age = 20;

// let agePromise = new Promise((resolve, reject) => {
//     if (age >= 18) {
//         resolve("Age Accepted");
//     } else {
//         reject("Age Not Accepted");
//     }
// });

// agePromise
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });


// // TASK 7: Promise with setTimeout


// let dataPromise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Data Loaded");
//     }, 2000);
// });

// dataPromise
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// // TASK 8: Promise - Check Payment


// let paymentDone = true;

// let paymentPromise = new Promise((resolve, reject) => {
//     if (paymentDone) {
//         resolve("Payment Successful");
//     } else {
//         reject("Payment Failed");
//     }
// });

// paymentPromise
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });



// // TASK 9: Promise Chaining - Calculation


// Promise.resolve(10)
//     .then((num) => {
//         return num + 5;
//     })
//     .then((num) => {
//         return num * 2;
//     })
//     .then((num) => {
//         return num - 4;
//     })
//     .then((result) => {
//         console.log("Final Result:", result);
//     });


// // ==========================================
// // TASK 10: Promise Chaining - Student Marks
// // ==========================================

// Promise.resolve(50)
//     .then((marks) => {
//         return marks + 10;
//     })
//     .then((marks) => {
//         return marks * 2;
//     })
//     .then((marks) => {
//         return marks - 20;
//     })
//     .then((finalMarks) => {
//         console.log("Final Marks:", finalMarks);
//     });

// // ====================


// function startquiz(name, callback) {
//     console.log(name);
//     callback();
// }

// function showMessage() {
//     console.log("Quiz Started");
// }

// startquiz("Hadia", showMessage);


// // CALLBACK HELL

// function loadQuestions(callback) {
//     setTimeout(() => {
//         console.log("Loading Questions");
//         callback();
//     }, 1000);
// }

// function checkAnswers(callback) {
//     setTimeout(() => {
//         console.log("Checking Answers");
//         callback();
//     }, 1000);
// }

// function calculateMarks(callback) {
//     setTimeout(() => {
//         console.log("Calculating Marks");
//         callback();
//     }, 1000);
// }

// function showResult() {
//     setTimeout(() => {
//         console.log("Showing Result");
//     }, 1000);
// }

// loadQuestions(() => {
//     checkAnswers(() => {
//         calculateMarks(() => {
//             showResult();
//         });
//     });
// });


// // PROMISE

// let answersSubmitted = true;

// let obj = new Promise((resolve, reject) => {
//     if (answersSubmitted) {
//         resolve("Quiz Submitted Successfully");
//     } else {
//         reject("Please Complete Your Quiz");
//     }
// });

// obj.then((result) => {
//     console.log(result);
// }).catch((error) => {
//     console.log(error);
// });


// ===========================

function registerstudents(username,callback) {
    console.log(username +" " +"Welcome to the portal");
    callback();
}
function display(){
    console.log("Student register succesfully");
    
}

registerstudents("hadia",display);

function collectMarks(callback) {
    setTimeout(()=>
    {
        console.log("Marks Collected");
        callback();
    },1000)
}

function calculateTotal(callback){
    setTimeout(()=>{
        console.log("Total Calculated");
        callback();
    },1000)
}

function calculatePercentage(callback){
    setTimeout(()=>{
        console.log("Percentage Calculated");
        callback();
        
    },1000)
}

function showGrade() {
    setTimeout(() => {
        console.log("Grade Displayed");

        checkResult
            .then((result) => {
                console.log(result);
            })
            .catch((error) => {
                console.log(error);
            });

    }, 1000);
}
collectMarks(() => {
   calculateTotal(()=>{
calculatePercentage(()=>{
showGrade();

  });
     });
         });



 let percentage=65;
let checkResult = new Promise((resolve, reject) => {
        if (percentage >= 50) {
        resolve("Student Passed");
    } 
    else {
        reject("Student Failed");
    }

});




Promise.resolve(40)
    .then((result) => {
        return result + 10;
    })
    .then((result) => {
        return result * 2;
    })
    .then((result) => {
        return result - 20;
    })
    .then((finalMarks) => {
        console.log("Final Marks:", finalMarks);
    });
