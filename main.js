let rectangle = {
    x1: 0,
    y1: 10,
    x2: 20,
    y2: 0
};

function printRectangle(r) {
    console.log("Ліва верхня: (" + r.x1 + ", " + r.y1 + ")");
    console.log("Права нижня: (" + r.x2 + ", " + r.y2 + ")");
}

function getWidth(r) {
    return r.x2 - r.x1;
}

function getHeight(r) {
    return r.y1 - r.y2;
}

function getArea(r) {
    return getWidth(r) * getHeight(r);
}

function getPerimeter(r) {
    return 2 * (getWidth(r) + getHeight(r));
}

function changeWidth(r, value) {
    r.x2 = r.x2 + value;
}

function changeHeight(r, value) {
    r.y2 = r.y2 - value;
}

function changeSize(r, w, h) {
    r.x2 = r.x2 + w;
    r.y2 = r.y2 - h;
}

function moveX(r, value) {
    r.x1 = r.x1 + value;
    r.x2 = r.x2 + value;
}

function moveY(r, value) {
    r.y1 = r.y1 + value;
    r.y2 = r.y2 + value;
}

function moveXY(r, x, y) {
    r.x1 = r.x1 + x;
    r.x2 = r.x2 + x;
    r.y1 = r.y1 + y;
    r.y2 = r.y2 + y;
}

function isPointInside(r, px, py) {
    if (px >= r.x1 && px <= r.x2 && py <= r.y1 && py >= r.y2) {
        return true;
    } else {
        return false;
    }
}
