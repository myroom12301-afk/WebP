function r(a) {
    let b = "";

    for (let i = a.length - 1; i >= 0; i--) {
        b = b + a[i];
    }

    return b;
}

console.log(r("123456789"));
