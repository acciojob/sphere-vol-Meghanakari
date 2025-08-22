function volume_sphere() {
    //Write your code here
  const radius = document.getElementById("radius").value;
    const volume = document.getElementById("volume");

    const radiusValue = parseFloat(radius);

    if (isNaN(radiusValue) || radiusValue < 0) {
        volume.value = "NaN";
    } else {
        const sphereVolume = (4/3) * Math.PI * Math.pow(radiusValue, 3);
        volume.value = sphereVolume.toFixed(4);
    }
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
