function temperatureConverter(temperature, unit) {
    // Return the converted temperature or null for an unsupported unit.
    let actualTemp;

    if (typeof temperature !== "number") {
        return null;
    }

    if (((unit === "C" || unit === "c") && temperature < -273.15) || ((unit === "F" || unit === "f") && temperature < -459.67)) {
        return null;
    }

    if (unit === "C" || unit === "c") {
        actualTemp = (temperature * 9 / 5) + 32;
    } else if (unit === "F" || unit === "f") {
        actualTemp = (temperature - 32) * 5 / 9;
    } else {
        return null;
    }

    // Math.round rounds up the number while toFixed gives it 2 decimal places since JS drops 00
    // Ignore the toFixed, it converts number into string (It's for my own knowledge)
    return ((Math.round(actualTemp * 100) / 100).toFixed(2));
}

console.log(temperatureConverter(30, "C")); // Expected: 86
console.log(temperatureConverter(90, "F")); // Expected: approximately 32.2222
console.log(temperatureConverter(0, "C")); // Expected: 32
console.log(temperatureConverter(10, "K")); // Expected: null

console.log(temperatureConverter(100, "c"));
console.log(temperatureConverter(-40, "f"));
console.log(temperatureConverter(-273.15, "C"));
console.log(temperatureConverter(-273.16, "C"));
console.log(temperatureConverter(-460, "F"));
console.log(temperatureConverter("30", "C"));

