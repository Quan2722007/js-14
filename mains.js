window.onload = function () {
    minSlider();
    maxSlider();
};
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const minTool = document.getElementById("min__tool");
const maxTool = document.getElementById("max__tool");
const minInput = document.getElementById("min_input");
const maxInput = document.getElementById("max_input");
const slideTrack = document.getElementById("slide-track");
const minGap = 0;
const sliderMin = parseInt(minPrice.min);
const sliderMax = parseInt(maxPrice.max);

function minSlider() {
    let gap = parseInt(maxPrice.value) - parseInt(minPrice.value);
    if (gap <= minGap) {
        minPrice.value = parseInt(maxPrice.value) - minGap;
    }
    minTool.innerHTML = "$" + minPrice.value;
    minInput.value = minPrice.value;
    setArea();
}

function maxSlider() {
    let gap = parseInt(maxPrice.value) - parseInt(minPrice.value);
    if (gap <= minGap) {
        maxPrice.value = parseInt(minPrice.value) + minGap;
    }
    maxTool.innerHTML = "$" + maxPrice.value;
    maxInput.value = maxPrice.value;
    setArea();
}

function setArea() {
    slideTrack.style.left = (minPrice.value / sliderMax) * 100 + "%";
    minTool.style.left = (minPrice.value / sliderMax) * 100 + "%";
    slideTrack.style.right = 100 - (maxPrice.value / sliderMax) * 100 + "%";
    maxTool.style.right = 100 - (maxPrice.value / sliderMax) * 100 + "%";
}

function setMinInput() {
    let setMin = parseInt(minInput.value);
    if (setMin <= sliderMin) {
        minInput.value = sliderMin;
    }
    minPrice.value = minInput.value;
    minSlider();
}
function setMaxInput() {
    let setMax = parseInt(maxInput.value);
    if (setMax >= sliderMax) {
        maxInput.value = sliderMax;
    }
    maxPrice.value = maxInput.value;
    maxSlider();
}
