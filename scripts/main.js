const pixelPerMinute = 0.6
const zeroPointLocation = {
    x: 658, y: 238
}

function drawPoint(ctx, x, y) {
    ctx.fillStyle = '#0000FF';
    const r = 6;          // circle radius
    const triHeight = 10; // triangle height in px
    const triHalfBase = 7;

    // Draw circle
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Triangle tip at top of circle
    const tipX = x;
    const tipY = y - r-2;

    // Base is above the tip (smaller y)
    const baseY = tipY - triHeight;
    const leftX = x - triHalfBase;
    const rightX = x + triHalfBase;

    ctx.beginPath();
    ctx.moveTo(tipX, tipY);      // tip (points at circle)
    ctx.lineTo(leftX, baseY);    // left corner
    ctx.lineTo(rightX, baseY);   // right corner
    ctx.closePath();
    ctx.fill();
}

function coordinatesToMinutes(coordinatesString) {
    // Example input: "W 1 20"
    const [dir, degStr, minStr] = coordinatesString.split(".");
    const degrees = parseInt(degStr, 10);
    const minutes = parseInt(minStr, 10);

    let result = degrees * 60 + minutes;

    // Apply direction rules
    if (dir === "W" || dir === "N") result = -result;

    return result;
}

function coordinatesToImage(longitude, latitude) {
    let x = Math.round(zeroPointLocation.x + (longitude * pixelPerMinute));
    let y = Math.round(zeroPointLocation.y + (latitude * pixelPerMinute));

    return {x: x, y: y}
}

const canvas = document.getElementById('mapCanvas');
const ctx = canvas.getContext('2d');
const img = new Image();
img.src = 'img/map-bg-1024x1120.png';
img.onload = () => {
    const params = new URLSearchParams(window.location.search);
    let longitudeString = params.get("lon");
    let latitudeString = params.get("lat");

    if (!longitudeString) longitudeString = "W.0.0";
    if (!latitudeString) latitudeString = "S.0.0";

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    let pointToDraw = coordinatesToImage(
        coordinatesToMinutes(longitudeString),
        coordinatesToMinutes(latitudeString)
    )
    console.log(pointToDraw)
    drawPoint(ctx, pointToDraw.x, pointToDraw.y)
};

document.getElementById("convertBtn").onclick = () => {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    let longitudeString = document.getElementById("lonInput").value;
    let latitudeString = document.getElementById("latInput").value;

    if (!longitudeString) longitudeString = "W.0.0";
    if (!latitudeString) latitudeString = "S.0.0";

    let pointToDraw = coordinatesToImage(
        coordinatesToMinutes(longitudeString),
        coordinatesToMinutes(latitudeString)
    )

    drawPoint(ctx, pointToDraw.x, pointToDraw.y);
};
