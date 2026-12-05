function getRange(a, b, c) {
    let m = [];

    if (c == null) {
        c = 1;
    }

    for (let i = a; i <= b; i = i + c) {
        m.push(i);
    }

    return m;
}


console.log(get(1, 10));
console.log(get(10, 30, 5));
