console.log("I am a talented developer");
console.log("Understanding Scope in JS")

function test() {

    if (true) {
        var x = 1;
        let y = 2;
        const z = 3;
    }

    console.log(x);
   // console.log(y,z); let const is block scope
}

test();