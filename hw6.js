function m(a, b) {
    let c = "";

    if (b == null) {
        b = "X";
    }

    for (let i = 0; i < a.length; i++) {
        if (i < 6 || i >= a.length - 4) {
            c = c + a[i];
        } else {
            c = c + b;
        }
    }

    return c;
}

console.log(m("4815154823541789"));
console.log(m("4815154823541789", "*"));
