let liczba = 15;

if(liczba > 0) {
    if (liczba % 2 === 0) {
        console.log("dodatnia i parzysta")
    } else {
        console.log("dodatnia i nieparzysta")
    }
} else if (liczba < 0) {
    if (liczba % 2 === 0) {
        console.log("ujemna i parzysta")
    } else {
        console.log("ujemna i nieparzysta")
    }
} else if (liczba === 0) {
    console.log("ZERO!!!!!")
}