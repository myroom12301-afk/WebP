let a = 0;

function p() {
    a = a + 1;
    sh();
}

function m() {
    a = a - 1;
    sh();
}

function r() {
    a = 0;
    sh();
}

function sh() {
    document.getElementById("chislo").innerHTML = a;

    if (a > 0) {
        document.getElementById("chislo").style.color = "green";
    }

    if (a == 0) {
        document.getElementById("chislo").style.color = "gray";
    }

    if (a < 0) {
        document.getElementById("chislo").style.color = "red";
    }
}
