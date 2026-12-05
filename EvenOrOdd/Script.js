function evenorodd() {
    let num = Number(document.getElementById("num").value);
    let result = document.getElementById("result");

    if (num % 2 === 0) {
        result.innerHTML = num + " is even.";
    } else {
        result.innerHTML = num + " is odd.";
    }
}